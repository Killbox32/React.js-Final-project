import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faFacebookF, faTwitter, faInstagram } from "@fortawesome/free-brands-svg-icons";
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="bg-black text-white mt-12">
      <div className="max-w-7xl mx-auto px-6 py-10 grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Brand */}
        <div className="flex flex-col gap-4">
          <h1 className="text-2xl font-bold">🛒 FakeStore</h1>
          <p className="text-gray-400 text-sm">Your one-stop shop for awesome products online.</p>
          <div className="flex gap-4 mt-2">
            <a href="#" className="hover:text-gray-300"><FontAwesomeIcon icon={faFacebookF} /></a>
            <a href="#" className="hover:text-gray-300"><FontAwesomeIcon icon={faTwitter} /></a>
            <a href="#" className="hover:text-gray-300"><FontAwesomeIcon icon={faInstagram} /></a>
          </div>
        </div>

        {/* Navigation Links */}
        <div className="flex flex-col gap-2">
          <h2 className="font-semibold mb-2">Navigate</h2>
          <Link to="/" className="hover:text-gray-300">Home</Link>
          <Link to="/products" className="hover:text-gray-300">Products</Link>
          <Link to="/contact" className="hover:text-gray-300">Contact</Link>
          <Link to="/location" className="hover:text-gray-300">Location</Link>
        </div>

        {/* Contact Info */}
        <div className="flex flex-col gap-2">
          <h2 className="font-semibold mb-2">Contact</h2>
          <p className="text-gray-400 text-sm">Email: support@fakestore.com</p>
          <p className="text-gray-400 text-sm">Phone: +1 234 567 890</p>
          <p className="text-gray-400 text-sm">Address: 123 Fake St, ShopCity</p>
        </div>
      </div>

      <div className="border-t border-gray-800 mt-6">
        <p className="text-center text-gray-500 text-sm py-4">
          © {new Date().getFullYear()} FakeStore. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
