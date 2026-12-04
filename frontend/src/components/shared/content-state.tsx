import type { ReactNode } from "react";

/** A successful response with no published records. Keep this distinct from request failure. */
export function EmptyContentState({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <section className="empty-state" aria-live="polite">
      <div className="eyebrow">CONTENT / EMPTY</div>
      <h2>{title}</h2>
      <p>{children}</p>
    </section>
  );
}

/** A request/configuration/response failure; callers must not render this as a 404 or empty list. */
export function UnavailableContentState({
  title = "Content unavailable",
  children,
}: {
  title?: string;
  children: ReactNode;
}) {
  return (
    <aside className="callout" role="alert" aria-label={title}>
      <span className="eyebrow">CONTENT / UNAVAILABLE</span> <strong>{title}.</strong> {children}
    </aside>
  );
}
