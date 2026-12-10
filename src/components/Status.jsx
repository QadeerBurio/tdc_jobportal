export function Loading({ label = "loading…" }) {
  return <p className="muted loading" role="status">{label}</p>;
}
export function ErrorNote({ error, children }) {
  if (!error && !children) return null;
  return <p className="note note-error" role="alert">{children || error?.message || "something went wrong"}</p>;
}
