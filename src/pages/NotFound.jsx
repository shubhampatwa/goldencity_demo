import { Link } from 'react-router-dom';

const NotFound = () => {
  return (
    <div className="min-h-screen bg-secondary-50 dark:bg-secondary-950 flex items-center justify-center px-4">
      <div className="text-center">
        <h1 className="text-7xl sm:text-8xl font-extrabold mb-4 bg-gradient-to-r from-primary-500 to-primary-700 dark:from-primary-300 dark:to-primary-500 bg-clip-text text-transparent">
          404
        </h1>
        <h2 className="text-2xl sm:text-3xl font-bold mb-4 text-secondary-900 dark:text-white">Page not found</h2>
        <p className="text-base sm:text-lg text-secondary-600 dark:text-secondary-300 mb-8">
          The page you're looking for does not exist.
        </p>
        <Link to="/" className="btn inline-flex">
          Back to Home
        </Link>
      </div>
    </div>
  );
};

export default NotFound;
