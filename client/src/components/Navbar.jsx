import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <div className="flex justify-between items-center px-8 py-4 border-b border-gray-800 bg-black text-white">
      
      <div className="font-bold text-xl">
        AI Money Hub
      </div>

      <div className="flex gap-8 text-gray-300">
        <Link className="hover:text-white" to="/">Home</Link>
        <Link className="hover:text-white" to="/dashboard">Dashboard</Link>
        <Link className="hover:text-white" to="/login">Login</Link>
      </div>

    </div>
  );
}