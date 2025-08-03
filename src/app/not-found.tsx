import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-100 via-pink-50 to-blue-100 flex items-center justify-center">
      <div className="text-center p-8">
        <div className="text-6xl mb-4">🌙</div>
        <h1 className="text-4xl font-bold text-purple-800 mb-4">
          Oops! Page Not Found
        </h1>
        <p className="text-xl text-purple-600 mb-8">
          This page seems to have wandered off into dreamland!
        </p>
        <Link 
          href="/" 
          className="inline-block py-3 px-6 text-lg font-semibold text-white bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl hover:from-purple-600 hover:to-pink-600 transition-all duration-200 shadow-lg hover:shadow-xl"
        >
          🏠 Back to Story Generator
        </Link>
      </div>
    </div>
  );
}