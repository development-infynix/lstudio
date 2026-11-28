import './SiteUnavailable.css';

function SiteUnavailable() {
  return (
    <main className="site-unavailable" aria-labelledby="site-unavailable-title">
      <div className="site-unavailable__content">
        <p className="site-unavailable__code">404</p>
        <h1 id="site-unavailable-title">This page is not reachable</h1>
        <p className="site-unavailable__message">
          The page you’re looking for is currently unavailable.
        </p>
      </div>
    </main>
  );
}

export default SiteUnavailable;
