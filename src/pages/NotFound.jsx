import { useEffect } from 'react';
import { Link } from 'react-router-dom';

export function NotFound() {
  useEffect(() => {
    document.title = 'BoxHub - 404 Not Found';
  }, []);

  return (
    <main className="min-h-screen flex items-center justify-center bg-base-100">
      <div className="text-center px-4">
        <h1 className="text-9xl font-bold text-primary mb-4">404</h1>
        <h2 className="text-4xl font-bold mb-4">Page Not Found</h2>
        <p className="text-xl opacity-75 mb-8">
          Sorry, the page you're looking for doesn't exist. It might have been moved or deleted.
        </p>
        
        <div className="mb-8">
          <svg
            className="w-48 h-48 mx-auto mb-8"
            viewBox="0 0 200 200"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <circle
              cx="100"
              cy="100"
              r="90"
              stroke="currentColor"
              strokeWidth="2"
              className="text-base-300"
            />
            <text
              x="100"
              y="110"
              textAnchor="middle"
              fontSize="80"
              className="text-primary"
            >
              📦
            </text>
          </svg>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link to="/" className="btn btn-primary">
            Go to Home
          </Link>
          <button onClick={() => window.history.back()} className="btn btn-outline">
            Go Back
          </button>
        </div>
      </div>
    </main>
  );
}
