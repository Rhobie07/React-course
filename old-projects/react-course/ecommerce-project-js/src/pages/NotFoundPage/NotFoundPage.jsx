import { Link } from "react-router";
import "./NotFoundPage.css";
import { Header } from "../../components/Header";

export function NotFoundPage({ cart }) {
  return (
    <>
      <title>Page Not Found</title>
      <link rel="icon" type="image/svg+xml" href="home-favicon.png" />

      <Header cart={cart} />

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
