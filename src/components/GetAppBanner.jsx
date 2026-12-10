// "Get the app": a small banner on job pages; closed for good once dismissed (this browser)
import { useState } from "react";
import { Link } from "react-router-dom";

const KEY = "tdc_jobs_app_banner_closed";
const closedBefore = () => { try { return localStorage.getItem(KEY) === "1"; } catch { return false; } };

export default function GetAppBanner() {
  const [open, setOpen] = useState(() => !closedBefore());
  if (!open) return null;
  const close = () => { try { localStorage.setItem(KEY, "1"); } catch { /* private mode */ } setOpen(false); };
  return (
    <aside className="app-banner" aria-label="get the tdc app">
      <span><b>get the tdc app</b> · job alerts, your resume and every application in your pocket</span>
      <Link to="/signup" className="btn btn-yellow btn-sm">get the app</Link>
      <button type="button" className="close" onClick={close} aria-label="close">×</button>
    </aside>
  );
}
