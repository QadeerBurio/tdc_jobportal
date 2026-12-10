import { Link } from "react-router-dom";
export default function NotFound() {
  return <div className="empty-page"><h1>page not found</h1><Link className="btn btn-dark" to="/jobs">see open jobs</Link></div>;
}
