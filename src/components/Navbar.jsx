import { Link } from "react-router-dom";
import { useContext } from "react";

import { AuthContext } from "../context/AuthContext";

export default function Navbar() {
  const { user } = useContext(AuthContext);

  return (
    <nav className="bg-orange-500 text-white px-4 py-4 flex flex-col md:flex-row md:justify-between md:items-center gap-3">
      {/* Logo */}
      <h2 className="text-2xl font-bold">
        SMP
      </h2>

      {/* Navigation */}
      <div className="flex flex-wrap gap-4 items-center">
        <Link to="/" className="hover:underline">
          Home
        </Link>

        {!user ? (
          <>
            <Link
              to="/login"
              className="hover:underline"
            >
              Login
            </Link>

            <Link
              to="/signup"
              className="hover:underline"
            >
              Signup
            </Link>
          </>
        ) : (
          <>
            <p className="text-sm break-all">
              {user.email}
            </p>

            <Link
              to="/create-community"
              className="hover:underline"
            >
              Create Community
            </Link>

            <Link
              to="/communities"
              className="hover:underline"
            >
              Communities
            </Link>

            <Link
              to="/create-post"
              className="hover:underline"
            >
              Create Post
            </Link>

            <Link
              to="/posts"
              className="hover:underline"
            >
              Posts
            </Link>
          </>
        )}
      </div>
    </nav>
  );
}