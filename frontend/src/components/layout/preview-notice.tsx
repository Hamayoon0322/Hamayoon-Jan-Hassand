export function PreviewNotice() {
  if (process.env.NEXT_PUBLIC_CONTENT_STAGE === "ready") return null;
  return (
    <aside className="preview-notice" role="note" aria-label="Preview status">
      Portfolio preview · Public indexing and deployment remain disabled; contact is via email.
    </aside>
  );
}
