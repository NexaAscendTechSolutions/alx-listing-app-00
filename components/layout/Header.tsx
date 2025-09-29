// components/layout/Header.tsx
import React from "react";

const Header: React.FC = () => {
  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
        {/* Logo */}
        <div className="text-2xl font-bold text-indigo-600 cursor-pointer">
          StayFinder
        </div>

        {/* Search bar */}
        <div className="flex-1 mx-6">
          <input
            type="text"
            placeholder="Search destinations, properties..."
            className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring focus:ring-indigo-300"
          />
        </div>

        {/* Auth buttons */}
        <div className="space-x-3">
          <button className="px-4 py-2 border border-indigo-600 text-indigo-600 rounded-lg hover:bg-indigo-50">
            Sign In
          </button>
          <button className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700">
            Sign Up
          </button>
        </div>
      </div>

      {/* Accommodation Types */}
      <nav className="bg-gray-50 border-t border-gray-200">
        <ul className="flex justify-center space-x-6 py-3 text-gray-700 text-sm font-medium">
          <li className="cursor-pointer hover:text-indigo-600">Rooms</li>
          <li className="cursor-pointer hover:text-indigo-600">Mansions</li>
          <li className="cursor-pointer hover:text-indigo-600">Countryside</li>
          <li className="cursor-pointer hover:text-indigo-600">Villas</li>
          <li className="cursor-pointer hover:text-indigo-600">Chalets</li>
        </ul>
      </nav>
    </header>
  );
};

export default Header;
