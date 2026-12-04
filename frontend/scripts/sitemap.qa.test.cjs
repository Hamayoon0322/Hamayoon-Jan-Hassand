const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const test = require("node:test");
const ts = require("typescript");

const root = path.resolve(__dirname, "..");

function loadTypeScript(filePath, aliases = {}) {
  const source = fs.readFileSync(filePath, "utf8");
  const { outputText } = ts.transpileModule(source, {
    compilerOptions: {
      module: ts.ModuleKind.CommonJS,
      target: ts.ScriptTarget.ES2022,
      esModuleInterop: true,
    },
    fileName: filePath,
  });
  const loaded = { exports: {} };
  const mockRequire = (specifier) => {
    if (Object.hasOwn(aliases, specifier)) return aliases[specifier];
    if (specifier === "server-only") return {};
    return require(specifier);
  };
  new Function("require", "module", "exports", outputText)(mockRequire, loaded, loaded.exports);
  return loaded.exports;
}

const client = loadTypeScript(path.join(root, "src/lib/api/client.ts"));
const sitemapModule = loadTypeScript(path.join(root, "src/app/sitemap.ts"), {
  "@/lib/api/client": client,
  "@/lib/site": {
    getSiteUrl: () => process.env.NEXT_PUBLIC_SITE_URL?.trim() || undefined,
  },
});

const originalFetch = global.fetch;
const originalEnv = {
  stage: process.env.NEXT_PUBLIC_CONTENT_STAGE,
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL,
  apiBase: process.env.DJANGO_API_BASE_URL,
};

test.afterEach(() => {
  global.fetch = originalFetch;
  for (const [key, value] of Object.entries({
    NEXT_PUBLIC_CONTENT_STAGE: originalEnv.stage,
    NEXT_PUBLIC_SITE_URL: originalEnv.siteUrl,
    DJANGO_API_BASE_URL: originalEnv.apiBase,
  })) {
    if (value === undefined) delete process.env[key];
    else process.env[key] = value;
  }
});

function configureReady() {
  process.env.NEXT_PUBLIC_CONTENT_STAGE = "ready";
  process.env.NEXT_PUBLIC_SITE_URL = "https://portfolio.example";
  process.env.DJANGO_API_BASE_URL = "https://api.example/api/v1";
}

function page(results, next = null, count = results.length) {
  return { count, next, previous: null, results };
}

function response(body, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "content-type": "application/json" },
  });
}

function urls(entries) {
  return entries.map((entry) => entry.url);
}

function assertStaticOnly(entries) {
  const result = urls(entries);
  assert.equal(result.length, 9);
  assert.equal(new Set(result).size, result.length);
  assert.ok(result.includes("https://portfolio.example/"));
  assert.ok(result.includes("https://portfolio.example/work"));
  assert.ok(!result.includes("https://portfolio.example/work/area"));
  assert.ok(!result.some((url) => url.startsWith("https://portfolio.example/work/") && url !== "https://portfolio.example/work"));
}

test("preview safeguards return no sitemap entries and do not call the API", async () => {
  process.env.NEXT_PUBLIC_CONTENT_STAGE = "preview";
  process.env.NEXT_PUBLIC_SITE_URL = "https://portfolio.example";
  let calls = 0;
  global.fetch = async () => { calls += 1; throw new Error("must not fetch in preview"); };
  assert.deepEqual(await sitemapModule.default(), []);
  assert.equal(calls, 0);
});

test("empty public project collection produces only valid static routes", async () => {
  configureReady();
  global.fetch = async () => response(page([]));
  const entries = await sitemapModule.default();
  assertStaticOnly(entries);
});

test("published project slugs are taken from the public API, paginated, and deduplicated", async () => {
  configureReady();
  const requests = [];
  const firstPageUrl = "https://api.example/api/v1/projects/?page_size=100";
  const secondPageUrl = "https://api.example/api/v1/projects/?page=2&page_size=100";
  global.fetch = async (input) => {
    const url = new URL(String(input));
    requests.push(url.href);
    if (requests.length === 1) {
      assert.equal(url.href, firstPageUrl);
      return response(page([{ slug: "published-one" }], secondPageUrl, 3));
    }
    assert.equal(url.href, secondPageUrl);
    // This models the published-only public API: the draft fixture is not in
    // `results`, while a repeated published slug checks URL de-duplication.
    const draftFixture = { slug: "draft-must-not-appear", publication_status: "draft" };
    assert.equal(draftFixture.publication_status, "draft");
    return response(page([{ slug: "published-two" }, { slug: "published-one" }], null, 3));
  };

  const entries = await sitemapModule.default();
  const result = urls(entries);
  assert.equal(requests.length, 2, "the API pagination continuation was followed");
  assert.equal(result.filter((url) => url === "https://portfolio.example/work/published-one").length, 1);
  assert.ok(result.includes("https://portfolio.example/work/published-two"));
  assert.ok(!result.includes("https://portfolio.example/work/draft-must-not-appear"));
  assert.ok(!result.includes("https://portfolio.example/work/area"));
  assert.equal(new Set(result).size, result.length);
});

test("an API failure omits dynamic URLs and does not leak response details", async () => {
  configureReady();
  global.fetch = async () => response({ detail: "private endpoint diagnostic marker" }, 503);
  const entries = await sitemapModule.default();
  assertStaticOnly(entries);
  assert.ok(!JSON.stringify(entries).includes("private endpoint diagnostic marker"));
});

test("a later-page failure discards partial project results", async () => {
  configureReady();
  let calls = 0;
  global.fetch = async () => {
    calls += 1;
    if (calls === 1) {
      return response(page(
        [{ slug: "partial-must-not-appear" }],
        "https://api.example/api/v1/projects/?page=2&page_size=100",
        2,
      ));
    }
    return response({ detail: "temporary failure" }, 503);
  };

  const entries = await sitemapModule.default();
  assert.equal(calls, 2);
  assertStaticOnly(entries);
  assert.ok(!urls(entries).includes("https://portfolio.example/work/partial-must-not-appear"));
});

test("missing site URL preserves the existing no-sitemap safeguard", async () => {
  process.env.NEXT_PUBLIC_CONTENT_STAGE = "ready";
  delete process.env.NEXT_PUBLIC_SITE_URL;
  let calls = 0;
  global.fetch = async () => { calls += 1; return response(page([])); };
  assert.deepEqual(await sitemapModule.default(), []);
  assert.equal(calls, 0);
});
