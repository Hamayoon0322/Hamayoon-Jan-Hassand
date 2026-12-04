import { NextResponse, type NextRequest } from "next/server";
import { DjangoApiError, fetchProject } from "@/lib/api/client";

/**
 * Preflight only one-segment Work detail URLs before app/loading.tsx can stream.
 * The page still fetches/adapts the project itself for rendering and metadata.
 */
export async function proxy(request: NextRequest) {
  const encodedSlug = request.nextUrl.pathname.slice("/work/".length);
  let slug: string;

  try {
    slug = decodeURIComponent(encodedSlug);
  } catch {
    // Malformed paths are not evidence of a missing published project.
    return NextResponse.next();
  }

  try {
    await fetchProject(slug);
    return NextResponse.next();
  } catch (error) {
    if (error instanceof DjangoApiError && error.kind === "not-found") {
      // Rewriting before route rendering to a synchronous notFound() gateway
      // preserves app/not-found.tsx while allowing Next to send HTTP 404.
      return NextResponse.rewrite(new URL("/__project-not-found", request.url));
    }

    if (error instanceof DjangoApiError) {
      // Preserve the existing page/metadata error handling; never turn a
      // non-404 API failure into an HTTP not-found response here.
      return NextResponse.next();
    }

    throw error;
  }
}

export const config = {
  matcher: "/work/:slug",
};
