import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import SEO from '../../utils/seo';

export const NotFoundPage = () => {
  return (
    <>
      <SEO title="Page Not Found" />
      <section className="min-h-[70vh] flex items-center justify-center px-4">
        <div className="text-center space-y-5 max-w-lg">
          <span className="font-display text-7xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-[#9B72FF] to-[#6C3BFF]">
            404
          </span>
          <h1 className="font-display text-3xl font-bold text-white">Page Not Found</h1>
          <p className="text-sm sm:text-base text-[#9292A3]">
            The page you are looking for doesn’t exist or has been moved.
          </p>
          <Link
            to="/"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-white bg-gradient-to-r from-[#6C3BFF] to-[#9B72FF]"
          >
            <ArrowLeft className="w-4 h-4" />
            Return Home
          </Link>
        </div>
      </section>
    </>
  );
};

export default NotFoundPage;
