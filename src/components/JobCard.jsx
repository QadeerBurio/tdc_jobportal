import { Link } from "react-router-dom";
import { ago, cityLabel } from "../lib/format";

export function CompanyMark({ company, size = 44 }) {
  return company?.logo ? (
    <img className="co-mark" src={company.logo} alt="" width={size} height={size} loading="lazy" />
  ) : (
    <span className="co-mark co-letter" style={{ width: size, height: size }} aria-hidden="true">{(company?.name || "?").slice(0, 1).toUpperCase()}</span>
  );
}

export function Tags({ job }) {
  return (
    <ul className="tags" aria-label="details">
      <li>{job.kind === "internship" ? "Internship" : job.type || "Job"}</li>
      {job.remote ? <li>remote</li> : job.city && <li>{cityLabel(job.city)}</li>}
      {job.paid === "paid" && <li className="tag-yellow">paid</li>}
      {job.paid === "unpaid" && <li>unpaid</li>}
      {job.external && <li className="tag-line">on company site</li>}
    </ul>
  );
}

export default function JobCard({ job }) {
  return (
    <article className="card job-card">
      <CompanyMark company={job.company} size={38} />
      <div className="job-card-body">
        <h3><Link to={`/jobs/${job.id}`}>{job.title}</Link></h3>
        <p className="muted">{job.company?.name || "Company"}{job.location && <> &middot; {job.location}</>}</p>
        <Tags job={job} />
        <div className="job-card-meta">
          {job.salary && job.paid !== "unpaid" && <span className="salary">{job.salary}</span>}
          <span className="when muted">{ago(job.postedAt)}</span>
        </div>
      </div>
    </article>
  );
}
