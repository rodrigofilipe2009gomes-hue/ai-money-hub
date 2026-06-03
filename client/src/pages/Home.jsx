import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center text-center min-h-[80vh] px-6">
      
      <h1 className="text-6xl font-bold mb-6">
        AI Money Hub
      </h1>

      <p className="text-gray-400 text-lg mb-10 max-w-xl">
        A smart platform to track, learn and grow your money using AI tools.
      </p>

      <div className="flex gap-4">
        <Link
          to="/dashboard"
          className="px-6 py-3 bg-white text-black rounded-xl font-semibold"
        >
          Get Started
        </Link>

        <Link
          to="/login"
          className="px-6 py-3 border border-gray-600 rounded-xl"
        >
          Login
        </Link>
      </div>

    </div>
  );
}