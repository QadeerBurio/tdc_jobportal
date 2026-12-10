import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { jobsApi } from "../api";
import JobCard from "../components/JobCard";
import { Loading } from "../components/Status";
import useTitle from "../lib/useTitle";

export default function Home() {
  useTitle("");
  const nav = useNavigate();
  const [q, setQ] = useState("");
  const [city, setCity] = useState("");
  const [facets, setFacets] = useState(null);
  const [latest, setLatest] = useState(null);
  useEffect(() => {
    jobsApi.facets().then(setFacets).catch(() => setFacets(null));
    jobsApi.list({ limit: 6 }).then((r) => setLatest(r.jobs)).catch(() => setLatest([]));
  }, []);
  const search = (e) => {
    e.preventDefault();
    const p = new URLSearchParams();
    if (q.trim()) p.set("q", q.trim());
    if (city) p.set("city", city);
    nav(`/jobs${p.toString() ? `?${p}` : ""}`);
  };
  return (
    <>
      <section className="hero">
        <h1>jobs and internships <span className="hl">for students</span> in Pakistan</h1>
        <p className="lead">apply with your tdc resume in a minute. {facets ? `${facets.total} open roles right now.` : ""}</p>
        <form className="search" onSubmit={search} role="search">
          <label className="sr" htmlFor="q">what</label>
          <input id="q" value={q} onChange={(e) => setQ(e.target.value)} placeholder="job title, skill or company" />
          <label className="sr" htmlFor="city">where</label>
          <select id="city" value={city} onChange={(e) => setCity(e.target.value)}>
            <option value="">any city</option>
            {(facets?.cities || []).map((c) => <option key={c.value} value={c.value}>{c.label}</option>)}
          </select>
          <button className="btn btn-dark" type="submit">search</button>
        </form>
        <div className="chips">
          <Link className="chip" to="/jobs?kind=internship">internships{facets ? ` · ${facets.internships}` : ""}</Link>
          <Link className="chip" to="/jobs?remote=1">remote{facets ? ` · ${facets.remote}` : ""}</Link>
          <Link className="chip" to="/jobs?paid=1">paid</Link>
          {(facets?.cities || []).slice(0, 4).map((c) => <Link key={c.value} className="chip" to={`/jobs?city=${c.value}`}>{c.label} · {c.count}</Link>)}
        </div>
      </section>
      <section aria-labelledby="latest">
        <div className="row-between"><h2 id="latest">latest</h2><Link to="/jobs">see all</Link></div>
        {latest === null ? <Loading /> : latest.length ? <div className="list">{latest.map((j) => <JobCard key={j.id} job={j} />)}</div> : <p className="muted">no open jobs right now. check back soon.</p>}
      </section>
    </>
  );
}
