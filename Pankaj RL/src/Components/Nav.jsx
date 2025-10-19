
import React, { useState } from "react";
import { FiSearch } from "react-icons/fi";
import { HiMenu, HiX } from "react-icons/hi";
import { Link } from "react-router-dom";

export default function Nav() {

    const [menuOpen, setMenuOpen] = useState(false);

    const toggleMenu = () => setMenuOpen(!menuOpen);
    return (
        <nav className="bg-blue-600  px-6 py-3 flex items-center justify-between sticky top-0 z-50">
            {/* Left: Logo */}
            <div className="flex items-center space-x-2">
                <img
                    src="https://cdn-icons-png.flaticon.com/512/5968/5968292.png"
                    alt="logo"
                    className="w-8 h-8"
                />
            </div>

            {/* Center: Nav Links (Desktop) */}
            <div className="hidden md:flex space-x-8 text-white font-medium">
                <Link to="/" className="hover:text-black transition">Home</Link>
                <Link to="/" className="hover:text-black transition">About</Link>
                <Link to="/" className="hover:text-black transition">Market</Link>
                <Link to="/" className="hover:text-black transition">Services</Link>
                <Link to="/" className="hover:text-black transition">Blog</Link>
            </div>

            {/* Right: Search + Button (Desktop) */}
            <div className="hidden md:flex items-center space-x-4">
                <div className="relative">
                    <FiSearch className="absolute left-2 top-2.5 text-gray-400" />
                    <input
                        type="text"
                        placeholder="Search"
                        className="pl-8 pr-4 py-2 rounded-full border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                    />
                </div>
                <Link to='/login' className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-full text-sm font-medium transition-all">
                    Register / Login
                </Link>
            </div>

            {/* Mobile Menu Button */}
            <button
                onClick={toggleMenu}
                className="md:hidden text-gray-700 focus:outline-none"
            >
                {menuOpen ? <HiX className="w-6 h-6" /> : <HiMenu className="w-6 h-6" />}
            </button>

            {/* Mobile Dropdown */}
            {menuOpen && (
                <div className="absolute top-16 left-0 w-full bg-white shadow-md md:hidden">
                    <div className="flex flex-col items-center py-3 space-y-3">
                        <Link to="/" className="hover:text-blue-600">Home</Link>
                        <Link to="/" className="hover:text-blue-600">About</Link>
                        <Link to="/" className="hover:text-blue-600">Market</Link>
                        <Link to="/" className="hover:text-blue-600">Services</Link>
                        <Link to="/" className="hover:text-blue-600">Blog</Link>
                        <Link to='/login' className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-full text-sm font-medium transition-all">
                            Register / Login
                        </Link>
                    </div>
                </div>
            )}
        </nav>
    )
}
