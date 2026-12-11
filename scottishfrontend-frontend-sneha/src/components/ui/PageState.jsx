import Loader from "./Loader";
import Error404 from "../../pages/System/NotFound";

const PageState = ({
  loading,
  error,
  onRetry,
  children,
}) => {
  if (loading) {
    return <Loader />;
  }

  if (error) {
    // Check if the error is a 404 Not Found
    const is404 = error.response?.status === 404 || error.status === 404 || error.message?.includes('404');
    
    if (is404) {
      return <Error404 />;
    }

    return (
      <div className="page-error">
        <div className="error-card">
          <h2>Oops!</h2>
          <p>Something went wrong while loading the page.</p>

          <button className="theme-btn" onClick={onRetry}>
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return children;
};

export default PageState;
