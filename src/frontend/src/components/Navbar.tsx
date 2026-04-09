import { Image, Menu, X } from "lucide-react";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useInternetIdentity } from "../hooks/useInternetIdentity";
import { Button } from "./ui/button";

export default function Navbar() {
  const { identity, login, clear } = useInternetIdentity();
  const isLoggedIn = !!identity && !identity.getPrincipal().isAnonymous();
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();

  return (
    <nav className="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center gap-2">
            <img
              src="/assets/cd-019d5e30-ec31-76ac-a315-093618a05e52.png"
              alt="Consulting and Designs Logo"
              className="h-10 w-auto object-contain"
            />
            <div className="leading-tight hidden sm:block">
              <div className="text-xs font-bold text-[#1E5AA8] tracking-wider">
                CONSULTING &amp; DESIGNS
              </div>
              <div className="text-xs font-bold text-[#C49A2C] tracking-wider">
                GLOBAL BUSINESS PORTAL
              </div>
            </div>
          </Link>

          <div className="hidden md:flex items-center gap-6 text-sm font-medium text-gray-600">
            <Link to="/" className="hover:text-[#1E5AA8] transition-colors">
              Home
            </Link>
            <Link
              to="/opportunities"
              className="hover:text-[#1E5AA8] transition-colors"
            >
              Opportunities
            </Link>
            <Link
              to="/gallery"
              className="hover:text-[#1E5AA8] transition-colors flex items-center gap-1"
            >
              <Image className="w-3.5 h-3.5" />
              Gallery
            </Link>
            {isLoggedIn && (
              <>
                <Link
                  to="/dashboard/provider"
                  className="hover:text-[#1E5AA8] transition-colors"
                >
                  Provider
                </Link>
                <Link
                  to="/dashboard/seeker"
                  className="hover:text-[#1E5AA8] transition-colors"
                >
                  Seeker
                </Link>
              </>
            )}
            <Link
              to="/contact"
              className="hover:text-[#1E5AA8] transition-colors"
            >
              Contact
            </Link>
            <Link
              to="/admin/login"
              className="hover:text-[#C49A2C] transition-colors text-xs font-semibold uppercase tracking-wide border border-[#C49A2C]/40 px-2 py-1 rounded"
            >
              Admin
            </Link>
          </div>

          <div className="hidden md:flex items-center gap-3">
            {isLoggedIn ? (
              <Button
                variant="outline"
                size="sm"
                onClick={() => {
                  clear();
                  navigate("/");
                }}
                className="border-[#1E5AA8] text-[#1E5AA8] hover:bg-[#1E5AA8] hover:text-white"
              >
                Logout
              </Button>
            ) : (
              <>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={login}
                  className="border-[#1E5AA8] text-[#1E5AA8] hover:bg-[#1E5AA8] hover:text-white"
                >
                  Login
                </Button>
                <Button
                  size="sm"
                  onClick={() => navigate("/register")}
                  className="bg-[#C49A2C] hover:bg-[#B88A2A] text-white"
                >
                  Sign Up
                </Button>
              </>
            )}
          </div>

          <button
            type="button"
            className="md:hidden"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            {menuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="md:hidden border-t border-gray-100 bg-white px-4 py-4 space-y-3">
          <Link
            to="/"
            className="block text-sm text-gray-700"
            onClick={() => setMenuOpen(false)}
          >
            Home
          </Link>
          <Link
            to="/opportunities"
            className="block text-sm text-gray-700"
            onClick={() => setMenuOpen(false)}
          >
            Opportunities
          </Link>
          <Link
            to="/gallery"
            className="flex text-sm text-gray-700 items-center gap-1.5"
            onClick={() => setMenuOpen(false)}
          >
            <Image className="w-3.5 h-3.5" />
            Gallery
          </Link>
          <Link
            to="/contact"
            className="block text-sm text-gray-700"
            onClick={() => setMenuOpen(false)}
          >
            Contact
          </Link>
          <Link
            to="/admin/login"
            className="block text-sm text-[#C49A2C] font-semibold"
            onClick={() => setMenuOpen(false)}
          >
            Admin Panel
          </Link>
          {isLoggedIn ? (
            <>
              <Link
                to="/dashboard/provider"
                className="block text-sm text-gray-700"
                onClick={() => setMenuOpen(false)}
              >
                Provider Dashboard
              </Link>
              <Link
                to="/dashboard/seeker"
                className="block text-sm text-gray-700"
                onClick={() => setMenuOpen(false)}
              >
                Seeker Dashboard
              </Link>
              <button
                type="button"
                className="text-sm text-red-600"
                onClick={() => {
                  clear();
                  setMenuOpen(false);
                }}
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <button
                type="button"
                className="block text-sm text-[#1E5AA8]"
                onClick={() => {
                  login();
                  setMenuOpen(false);
                }}
              >
                Login
              </button>
              <Link
                to="/register"
                className="block text-sm text-[#C49A2C] font-semibold"
                onClick={() => setMenuOpen(false)}
              >
                Sign Up
              </Link>
            </>
          )}
        </div>
      )}
    </nav>
  );
}
