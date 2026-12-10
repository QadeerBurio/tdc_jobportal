import { useState } from "react";
import { Link, Navigate, useNavigate, useSearchParams } from "react-router-dom";
import { PARTNER_PORTAL } from "../api";
import { useAuth } from "../auth";
import { ErrorNote } from "../components/Status";
import useTitle from "../lib/useTitle";

// only paths on this site after logging in (never an outside address)
export const safeNext = (n) => (typeof n === "string" && /^\/(?!\/)[^\s]*$/.test(n) ? n : "/jobs");

export default function Login() {
  useTitle("log in");
  const { user, login } = useAuth();
  const [params] = useSearchParams();
  const next = safeNext(params.get("next"));
  const nav = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState(null);
  if (user) return <Navigate to={next} replace />;
  const submit = async (e) => {
    e.preventDefault();
    setBusy(true);
    setError(null);
    try { await login(email.trim(), password); nav(next, { replace: true }); } catch (err) { setError(err); setBusy(false); }
  };
  return (
    <div className="narrow">
      <h1>log in</h1>
      <p className="muted">use the email and password of your tdc student account.</p>
      <form className="card form" onSubmit={submit}>
        <label>email<input type="email" autoComplete="email" required value={email} onChange={(e) => setEmail(e.target.value)} /></label>
        <label>password<input type="password" autoComplete="current-password" required value={password} onChange={(e) => setPassword(e.target.value)} /></label>
        {error?.code === "PARTNER_ACCOUNT" ? (
          <p className="note note-error" role="alert">Please use the partner portal: <a href={error.data?.url || PARTNER_PORTAL}>{(error.data?.url || PARTNER_PORTAL).replace(/^https:\/\//, "")}</a></p>
        ) : error?.code === "VERIFY_IN_APP" ? (
          <p className="note note-error" role="alert">confirm your email in the tdc app first, then log in here.</p>
        ) : <ErrorNote error={error} />}
        <button className="btn btn-dark btn-block" disabled={busy}>{busy ? "logging in…" : "log in"}</button>
        <div className="row-between small"><Link to="/forgot-password">forgot password?</Link><Link to="/signup">sign up</Link></div>
      </form>
    </div>
  );
}
