import { Link, NavLink, Outlet, useNavigate } from "react-router-dom";
import { useAuth } from "../auth";
import { PARTNER_PORTAL } from "../api";

export function Logo() {
  return (
    <Link to="/" className="logo" aria-label="tdc jobs home">
      <img src="/tdc.png" alt="tdc" width="56" height="56" />
      <span className="logo-word">jobs</span>
    </Link>
  );
}

export default function Layout() {
  const { user, logout } = useAuth();
  const nav = useNavigate();
  return (
    <div className="app">
      <a className="skip" href="#main">skip to content</a>
      <header className="top">
        <div className="wrap top-row">
          <Logo />
          <nav className="top-nav" aria-label="main">
            <NavLink to="/jobs">jobs</NavLink>
            <NavLink to="/about">about</NavLink>
            {user && <NavLink to="/applications">my applications</NavLink>}
            {user ? (
              <button type="button" className="linkish" onClick={async () => { await logout(); nav("/"); }}>log out</button>
            ) : (
              <NavLink to="/login" className="btn btn-dark btn-sm">log in</NavLink>
            )}
          </nav>
        </div>
      </header>
      <main id="main" className="wrap main">
        <Outlet />
      </main>
      <footer className="foot">
        <div className="wrap foot-row">
          <span>tdc · jobs and internships for students in Pakistan</span>
          <Link to="/about">about tdc jobs</Link>
          <a href={PARTNER_PORTAL}>post a job (employers)</a>
          <a href="https://gettdc.pk">gettdc.pk</a>
        </div>
      </footer>
    </div>
  );
}
