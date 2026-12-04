import type { ReactNode } from "react";

export function Notice({
  title,
  children,
  kind = "info",
}: {
  title: string;
  children: ReactNode;
  kind?: "info" | "warning";
}) {
  return (
    <aside className="callout" role="note" aria-label={title} style={kind === "warning" ? { borderColor: "var(--warning)" } : undefined}>
      <strong>{title}.</strong> {children}
    </aside>
  );
}
