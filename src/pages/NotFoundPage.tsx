import { Link } from "react-router-dom";

export default function NotFoundPage() {
  return (
    <div className="not-found-page">
      <div className="not-found-card">
        <span className="not-found-icon">✿</span>

        <h1>404</h1>

        <h2>Oops! Page not found.</h2>

        <p>
          Looks like this page has wandered off.
          Don't worry, let's get you back on track!
        </p>

        <Link to="/tasks" className="not-found-button">
          Back to Dashboard
        </Link>
      </div>
    </div>
  );
}
