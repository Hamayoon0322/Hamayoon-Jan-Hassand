export default function Loading() {
  return (
    <main className="site-container main-content route-loading" id="main-content" aria-busy="true">
      <section className="section-tight" aria-live="polite">
        <div className="callout" role="status">
          <strong className="eyebrow">CONTENT / LOADING</strong> Preparing this page…
        </div>
      </section>
    </main>
  );
}
