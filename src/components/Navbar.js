import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { logout } from "../features/authSlice";

const Navbar = () => {
  const { token, user } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = () => {
    dispatch(logout());
    navigate("/login");
  };

  return (
    <nav className="bg-indigo-600 text-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          {/* Left Section - Brand */}
          <Link to="/" className="text-2xl font-bold tracking-wide">
            ShopSmart
          </Link>

          {/* Center Section - Nav Links */}
          <div className="hidden sm:flex space-x-6 text-sm font-medium">
            <Link to="/" className="hover:text-gray-200 transition">
              Home
            </Link>
            <Link to="/cart" className="hover:text-gray-200 transition">
              Cart
            </Link>
            {user?.isAdmin && (
              <Link to="/admin" className="hover:text-gray-200 transition">
                Admin
              </Link>
            )}
          </div>

          {/* Right Section - Auth Buttons */}
          <div className="flex space-x-4">
            {token ? (
              <>
                <span className="hidden sm:block text-sm">
                  Hello, {user?.name || "User"}
                </span>
                <button
                  onClick={handleLogout}
                  className="bg-white text-indigo-600 font-semibold px-3 py-1 rounded-lg hover:bg-gray-100 transition"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link
                  to="/login"
                  className="bg-white text-indigo-600 font-semibold px-3 py-1 rounded-lg hover:bg-gray-100 transition"
                >
                  Login
                </Link>
                <Link
                  to="/register"
                  className="bg-indigo-500 border border-white px-3 py-1 rounded-lg hover:bg-indigo-700 transition"
                >
                  Register
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
