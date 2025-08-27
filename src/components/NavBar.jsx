import React, { useState } from "react";
import { Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faSearch, faUser, faShoppingBag, faBars, faX } from "@fortawesome/free-solid-svg-icons";

const Navbar = ({ cartCount }) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchValue, setSearchValue] = useState("");
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [showLoginForm, setShowLoginForm] = useState(false);
  const [showRegisterForm, setShowRegisterForm] = useState(false);

  const handleLogin = () => {
    setIsLoggedIn(true);
    setShowLoginForm(false);
  };
  const handleLogout = () => setIsLoggedIn(false);

  return (
    <>
      <header className="bg-white shadow-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">
        {/* Logo with image */}
        <Link to="/" className="flex items-center gap-2 hover:text-gray-700 transition">
          <img
            src="https://scontent.fpnh10-1.fna.fbcdn.net/v/t39.30808-6/481043418_122218005176207800_3513011240425564077_n.jpg?_nc_cat=105&ccb=1-7&_nc_sid=a5f93a&_nc_eui2=AeG2d-v4IXj7RGpFGTPdEAAq94jnho3tWC73iOeGje1YLlfQ9bBpmJtV4LGr2mPY5XqxXOp-biKxgm6BRtpedPj8&_nc_ohc=QjxOt22lnZ8Q7kNvwHx72ER&_nc_oc=AdnlVRjWIjx6-QOCokLl_OmUcqma53lRSh7mGe8Sv0ypnwd9NrdrORJYKbwRTBmfpYQ&_nc_zt=23&_nc_ht=scontent.fpnh10-1.fna&_nc_gid=t_YZbptspFWcLPAeoJmSeQ&oh=00_AfXjYkEGmej8ncB49hgnTessHOkIf9JOh6ZZ1rQoV2hL5g&oe=68ACBFEA" // Replace with your image path
            alt="Store Logo"
            className="w-10 h-10 rounded-full object-cover"
          />
          <span className="text-2xl font-bold text-black">🛒 HEA PHENG</span>
        </Link>


          {/* Desktop Links */}
          <nav className="hidden md:flex items-center gap-6 font-medium">
            <Link to="/" className="text-black hover:text-gray-700 transition">Home</Link>
            <Link to="/products" className="text-black hover:text-gray-700 transition">Products</Link>
            <Link to="/contact" className="text-black hover:text-gray-700 transition">Contact</Link>
            <Link to="/location" className="text-black hover:text-gray-700 transition">Location</Link>
          </nav>

          {/* Right icons */}
          <div className="hidden md:flex items-center gap-4 relative">
            {/* Animated Search */}
            <div
              className="flex items-center relative"
              onMouseEnter={() => setSearchOpen(true)}
              onMouseLeave={() => setSearchOpen(false)}
            >
              <button className="p-2 hover:bg-gray-100 rounded-full transition">
                <FontAwesomeIcon icon={faSearch} className="text-black " />
              </button>
              <input
                type="text"
                value={searchValue}
                onChange={(e) => setSearchValue(e.target.value)}
                placeholder="Search..."
                className={`absolute right-0 top-0 h-full pl-10 pr-3 py-2 rounded-lg border border-gray-300
                  bg-white outline-none transition-all duration-300 ease-in-out shadow
                  ${searchOpen ? "w-64 opacity-100 visible" : "w-0 opacity-0 invisible"}`}
              />
            </div>

            {/* User & Cart */}
            <button className="p-2 hover:bg-gray-100 rounded-full transition">
              <FontAwesomeIcon icon={faUser} className="text-black" />
            </button>
            <button className="relative p-2 hover:bg-gray-100 rounded-full transition">
              <FontAwesomeIcon icon={faShoppingBag} className="text-black" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-black text-white text-xs rounded-full px-1">
                  {cartCount}
                </span>
              )}
            </button>

            {/* Login/Register or Logout */}
            {isLoggedIn ? (
              <button
                onClick={handleLogout}
                className="ml-2 px-4 py-1 bg-black text-white rounded-lg hover:bg-gray-800 transition"
              >
                Logout
              </button>
            ) : (
              <div className="flex gap-2">
                <button
                  onClick={() => setShowLoginForm(true)}
                  className="px-4 py-1 bg-white border border-black text-black rounded-lg hover:bg-black hover:text-white transition"
                >
                  Login
                </button>
                <button
                  onClick={() => setShowRegisterForm(true)}
                  className="px-4 py-1 bg-black text-white rounded-lg hover:bg-gray-800 transition"
                >
                  Register
                </button>
              </div>
            )}
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setMenuOpen(true)}
            className="md:hidden p-2 hover:bg-gray-100 rounded-lg transition"
          >
            <FontAwesomeIcon icon={faBars} className="text-black" />
          </button>
        </div>
      </header>

      {/* Login Modal */}
      {showLoginForm && (
        <div
          className="model_login  fixed inset-0 flex items-center justify-center z-50  bg-opacity-50 animate-fadeIn"
          onClick={() => setShowLoginForm(false)}
        >
          <div
            className="bg-white rounded-xl shadow-lg p-8 w-96 relative transform transition-all duration-500 scale-95 opacity-0 animate-popupIn"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setShowLoginForm(false)}
              className="absolute top-3 right-3 p-2 hover:bg-gray-100 rounded-full transition"
            >
              <FontAwesomeIcon icon={faX} />
            </button>
            <h2 className="text-2xl font-bold mb-6 text-center">Login</h2>
            <input
              type="text"
              placeholder="Username"
              className="w-full mb-4 px-3 py-2 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-black transition"
            />
            <input
              type="password"
              placeholder="Password"
              className="w-full mb-4 px-3 py-2 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-black transition"
            />
            <button
              onClick={handleLogin}
              className="w-full py-2 bg-black text-white rounded-lg hover:bg-gray-800 transition"
            >
              Login
            </button>
          </div>
        </div>
      )}

      {/* Register Modal */}
      {showRegisterForm && (
        <div
          className="model_login  fixed inset-0 flex items-center justify-center z-50 bg-opacity-50 animate-fadeIn"
          onClick={() => setShowRegisterForm(false)}
        >
          <div
            className="bg-white rounded-xl shadow-lg p-8 w-96 relative transform transition-all duration-500 scale-95 opacity-0 animate-popupIn"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setShowRegisterForm(false)}
              className="absolute top-3 right-3 p-2 hover:bg-gray-100 rounded-full transition"
            >
              <FontAwesomeIcon icon={faX} />
            </button>
            <h2 className="text-2xl font-bold mb-6 text-center">Register</h2>
            <input
              type="text"
              placeholder="Username"
              className="w-full mb-3 px-3 py-2 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-black transition"
            />
            <input
              type="email"
              placeholder="Email"
              className="w-full mb-3 px-3 py-2 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-black transition"
            />
            <input
              type="password"
              placeholder="Password"
              className="w-full mb-4 px-3 py-2 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-black transition"
            />
            <button
              onClick={() => { setIsLoggedIn(true); setShowRegisterForm(false); }}
              className="w-full py-2 bg-black text-white rounded-lg hover:bg-gray-800 transition"
            >
              Register
            </button>
          </div>
        </div>
      )}

      {/* Tailwind Animations */}
      <style>
        {`
          @keyframes popupIn {
            0% { opacity: 0; transform: scale(0.95); }
            100% { opacity: 1; transform: scale(1); }
          }
          .animate-popupIn {
            animation: popupIn 0.3s ease-out forwards;
          }

          @keyframes fadeIn {
            0% { opacity: 0; }
            100% { opacity: 1; }
          }
          .animate-fadeIn {
            animation: fadeIn 0.3s ease-out forwards;
          }
        `}
      </style>
    </>
  );
};

export default Navbar;
