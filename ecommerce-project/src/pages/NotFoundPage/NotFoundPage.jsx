import { Link } from "react-router";
import "./NotFoundPage.css";

export function NotFoundPage() {
  return (
    <>
      <title>Page Not Found</title>

      <div className="not-found-page">
        <div className="not-found-title">Page Not Found</div>
        <div className="not-found-message">
          Sorry, we couldn't find the page you're looking for.
        </div>
        <Link to="/" className="home-link">
          Go to Homepage
        </Link>
      </div>
    </>
  );
}
