import { Link } from 'react-router-dom';
import { PageMeta } from '../components/PageMeta';

export function NotFoundPage() {
  return (
    <main className="not-found page-content">
      <PageMeta title="Not found — Fariski" description="This page could not be found." path="/404" robots="noindex, nofollow" />
      <p className="eyebrow">404 / NOT FOUND</p>
      <h1>This page<br />isn't here.</h1>
      <Link className="text-link" to="/">Return to the project index <span aria-hidden="true">↗</span></Link>
    </main>
  );
}
