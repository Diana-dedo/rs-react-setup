import { Link } from 'react-router';

export function NotFoundPage() {
  return (
    <div>
      <h1>404 — Page Not Found</h1>
      <p>404 — Page Not Found</p>
      <Link to="/characters?page=1">Back to Characters</Link>
    </div>
  );
}
