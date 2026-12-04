"use client";

import { UnavailableContentState } from "@/components/shared/content-state";

export default function RouteError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  // Deliberately do not expose server error details to visitors.
  void error;

  return (
    <main className="site-container main-content" id="main-content">
      <section className="section-tight">
        <UnavailableContentState title="This page could not be loaded">
          The service may be temporarily unavailable. Please try again.
        </UnavailableContentState>
        <div className="btn-row">
          <button className="button secondary" type="button" onClick={() => reset()}>TRY AGAIN</button>
        </div>
      </section>
    </main>
  );
}
