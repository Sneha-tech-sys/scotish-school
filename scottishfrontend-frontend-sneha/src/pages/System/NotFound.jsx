import React from "react";
import { Link } from "react-router-dom";
import { ROUTES } from "../../constants/routes";
import Seo from "../../components/ui/Seo";

const Error404 = () => {
  return (
    <>
    <Seo
      title="Page Not Found | The Scottish High School"
      description="The page you are looking for might have been removed, renamed, or is temporarily unavailable."
      keywords=""
      image=""
      url={window.location.href}
      type="website"
    />
    <section className="error404-page">
      <div className="container">
        <div className="error404-content text-center">
          <span className="error-code">404</span>

          <h1>Oops! Page Not Found</h1>

          <p>
            The page you are looking for might have been removed,
            renamed, or is temporarily unavailable.
          </p>

          <Link
            to={ROUTES.HOME}
            className="back-home-btn"
          >
            Back to Homepage
          </Link>
        </div>
      </div>
    </section>
    </>
  );
};

export default Error404;
