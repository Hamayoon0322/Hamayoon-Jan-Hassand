import { notFound } from "next/navigation";

/** Internal Proxy rewrite target; use the existing root not-found boundary/UI. */
export default function ProjectNotFoundGateway(): never {
  notFound();
}
