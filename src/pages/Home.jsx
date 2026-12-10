import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { jobsApi, PARTNER_PORTAL } from "../api";
import JobCard from "../components/JobCard";
import { ErrorNote, Loading } from "../components/Status";
import useTitle from "../lib/useTitle";

export default function Home() {
  useTitle("");
  const nav = useNavigate();
  const [q, setQ] = useState("");
  const [city, setCity] = useState("");
  const [facets, setFacets] = useState(null);
  const [latest, setLatest] = useState(null);
  const [latestError, setLatestError] = useState(null);
  useEffect(() => {
    let active = true;
    const ctl = new AbortController();
    jobsApi.facets().then((data) => { if (active) setFacets(data); }).catch(() => {});
    jobsApi.list({ limit: 6 }, ctl.signal)
      .then(({ jobs }) => { if (active) setLatest(jobs); })
      .catch((error) => { if (active) setLatestError(error); });
    return () => {
      active = false;
      ctl.abort();
    };
  }, []);

  function search(event) {
    event.preventDefault();
    const params = new URLSearchParams();
    if (q.trim()) params.set("q", q.trim());
    if (city) params.set("city", city);
    nav({ pathname: "/jobs", search: params.toString() });
  }

  const quickLinks = [
    { label: "Internships", to: "/jobs?kind=internship", detail: "Get hands-on experience", count: facets?.internships },
    { label: "Remote roles", to: "/jobs?remote=1", detail: "Find work you can do remotely", count: facets?.remote },
    { label: "Paid roles", to: "/jobs?paid=1", detail: "Browse listings marked as paid" },
  ];

  return (
    <div className="jobs-home">
      <section className="home-hero" aria-labelledby="home-heading">
        <div className="home-intro">
          <h1 id="home-heading">Find your next<br /><span>job or internship.</span></h1>
          <p className="lead">Explore opportunities for students and fresh graduates across Pakistan.</p>
          <form className="home-search" onSubmit={search} role="search" aria-label="Search jobs">
            <label htmlFor="q">Role or company
              <input id="q" type="search" value={q} onChange={(event) => setQ(event.target.value)} placeholder="Title, skill or company" />
            </label>
            <label htmlFor="city">City
              <select id="city" value={city} onChange={(event) => setCity(event.target.value)}>
                <option value="">Any city</option>
                {(facets?.cities || []).map((item) => <option key={item.value} value={item.value}>{item.label}</option>)}
              </select>
            </label>
            <button className="btn btn-yellow" type="submit">Search <span aria-hidden="true">&rarr;</span></button>
          </form>
          {facets?.cities?.length > 0 && (
            <nav className="home-cities" aria-label="Browse by city">
              {facets.cities.slice(0, 4).map(({ value, label }) => (
                <Link key={value} to={`/jobs?city=${encodeURIComponent(value)}`}>{label}</Link>
              ))}
            </nav>
          )}
        </div>
        <aside className="home-explore" aria-labelledby="explore-heading">
          <h2 id="explore-heading">Explore roles</h2>
          {Number.isFinite(facets?.total) && <p className="home-count">{facets.total.toLocaleString("en-PK")} {facets.total === 1 ? "open role" : "open roles"}</p>}
          <ul>
            {quickLinks.map(({ label, to, detail, count }) => (
              <li key={to}>
                <Link to={to}>
                  <span><strong>{label}</strong><small>{detail}</small></span>
                  <span className="home-link-end">
                    {Number.isFinite(count) && <span className="home-link-count">{count.toLocaleString("en-PK")}</span>}
                    <span aria-hidden="true">&rarr;</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </aside>
      </section>

      <section className="home-latest" aria-labelledby="latest">
        <div className="row-between home-section-head">
          <h2 id="latest">Latest opportunities</h2>
          <Link className="btn btn-line btn-sm" to="/jobs">Browse all <span aria-hidden="true">&rarr;</span></Link>
        </div>
        {latestError ? <ErrorNote>We couldn’t load the latest listings. Open Jobs to try again.</ErrorNote>
          : latest === null ? <Loading label="Loading opportunities…" />
          : latest.length ? <div className="home-list">{latest.map((job) => <JobCard key={job.id} job={job} />)}</div>
          : <p className="card muted">No open listings right now. Check back soon.</p>}
      </section>

      <div className="home-next">
        <section className="card">
          <h2>Applying through tdc?</h2>
          <p>Learn how to send your resume and follow your application.</p>
          <Link to="/about">How tdc jobs works</Link>
        </section>
        <section className="card">
          <h2>Hiring students or graduates?</h2>
          <p>Post a role and manage applications through the partner portal.</p>
          <a href={PARTNER_PORTAL}>Post a job</a>
        </section>
      </div>
    </div>
  );
}
