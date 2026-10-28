import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Search,
  Menu,
  X,
  User,
  LogOut,
  LayoutDashboard,
  GraduationCap,
  Scale,
  AlertTriangle,
  BookOpen,
  Info
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { GlobalSearchModal } from './GlobalSearchModal';

export const Navbar: React.FC = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  const handleLogout = async () => {
    await logout();
    navigate('/');
    setMobileMenuOpen(false);
  };

  return (
    <>
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 sm:h-20">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-3 group">
              <div className="w-10 h-10 rounded-xl bg-navy-900 flex items-center justify-center text-teal-400 shadow-md group-hover:scale-105 transition-transform">
                <svg className="w-6 h-6 fill-current" viewBox="0 0 24 24">
                  {/* Bridge Icon */}
                  <path d="M2 19h20v2H2v-2zm1-8c0-3.31 2.69-6 6-6s6 2.69 6 6h2c0-3.31 2.69-6 6-6s6 2.69 6 6h-2c0-2.21-1.79-4-4-4s-4 1.79-4 4h-2c0-2.21-1.79-4-4-4s-4 1.79-4 4H3zm1 2h16v4H4v-4z" />
                </svg>
              </div>
              <div className="flex flex-col">
                <span className="text-xl font-bold tracking-tight text-navy-900 leading-none">
                  Life<span className="text-teal-600">Bridge</span>
                </span>
                <span className="text-[10px] text-slate-500 font-medium tracking-wide">
                  One Platform. Three Solutions.
                </span>
              </div>
            </Link>

            {/* Desktop Navigation Links */}
            <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
              <Link
                to="/student-support"
                className="px-3 py-2 rounded-lg text-sm font-medium text-slate-700 hover:text-navy-900 hover:bg-slate-100 transition-colors flex items-center gap-1.5"
              >
                <GraduationCap className="w-4 h-4 text-teal-600" />
                Student Support
              </Link>
              <Link
                to="/legal-help"
                className="px-3 py-2 rounded-lg text-sm font-medium text-slate-700 hover:text-navy-900 hover:bg-slate-100 transition-colors flex items-center gap-1.5"
              >
                <Scale className="w-4 h-4 text-teal-600" />
                Legal Help
              </Link>
              <Link
                to="/public-problems"
                className="px-3 py-2 rounded-lg text-sm font-medium text-slate-700 hover:text-navy-900 hover:bg-slate-100 transition-colors flex items-center gap-1.5"
              >
                <AlertTriangle className="w-4 h-4 text-teal-600" />
                Public Problems
              </Link>
              <Link
                to="/resources"
                className="px-3 py-2 rounded-lg text-sm font-medium text-slate-700 hover:text-navy-900 hover:bg-slate-100 transition-colors flex items-center gap-1.5"
              >
                <BookOpen className="w-4 h-4 text-teal-600" />
                Resources
              </Link>
              <Link
                to="/about"
                className="px-3 py-2 rounded-lg text-sm font-medium text-slate-700 hover:text-navy-900 hover:bg-slate-100 transition-colors flex items-center gap-1.5"
              >
                <Info className="w-4 h-4 text-teal-600" />
                About
              </Link>
            </nav>

            {/* Desktop Right Actions */}
            <div className="hidden lg:flex items-center gap-3">
              <button
                onClick={() => setSearchOpen(true)}
                className="p-2.5 rounded-xl text-slate-500 hover:text-navy-900 hover:bg-slate-100 border border-slate-200 transition-colors flex items-center gap-2"
                title="Search LifeBridge"
              >
                <Search className="w-4 h-4" />
                <span className="text-xs text-slate-400 font-mono pr-1">Search</span>
              </button>

              {user ? (
                <div className="flex items-center gap-2">
                  <Link
                    to="/dashboard"
                    className="px-3.5 py-2 rounded-xl text-sm font-semibold bg-navy-900 text-white hover:bg-navy-800 transition-colors shadow-sm flex items-center gap-1.5"
                  >
                    <LayoutDashboard className="w-4 h-4" />
                    Dashboard
                  </Link>
                  <Link
                    to="/profile"
                    className="p-2 rounded-xl text-slate-600 hover:text-navy-900 hover:bg-slate-100 border border-slate-200 transition-colors"
                    title="User Profile"
                  >
                    <User className="w-4 h-4" />
                  </Link>
                  <button
                    onClick={handleLogout}
                    className="p-2 rounded-xl text-red-500 hover:text-red-700 hover:bg-red-50 border border-red-100 transition-colors"
                    title="Logout"
                  >
                    <LogOut className="w-4 h-4" />
                  </button>
                </div>
              ) : (
                <div className="flex items-center gap-2">
                  <Link
                    to="/login"
                    className="px-4 py-2 rounded-xl text-sm font-semibold text-slate-700 hover:text-navy-900 hover:bg-slate-100 transition-colors"
                  >
                    Log In
                  </Link>
                  <Link
                    to="/register"
                    className="px-4 py-2 rounded-xl text-sm font-semibold bg-teal-600 text-white hover:bg-teal-700 transition-colors shadow-sm"
                  >
                    Register
                  </Link>
                </div>
              )}
            </div>

            {/* Mobile menu and search toggle */}
            <div className="flex items-center gap-2 lg:hidden">
              <button
                onClick={() => setSearchOpen(true)}
                className="p-2 rounded-lg text-slate-600 hover:bg-slate-100"
              >
                <Search className="w-5 h-5" />
              </button>
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2 rounded-lg text-slate-600 hover:bg-slate-100"
                aria-label="Toggle menu"
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-slate-200 bg-white px-4 pt-3 pb-6 space-y-3 animate-in slide-in-from-top-4 duration-200">
            <Link
              to="/student-support"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-slate-700 font-medium hover:bg-slate-100"
            >
              <GraduationCap className="w-5 h-5 text-teal-600" />
              Student Support
            </Link>
            <Link
              to="/legal-help"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-slate-700 font-medium hover:bg-slate-100"
            >
              <Scale className="w-5 h-5 text-teal-600" />
              Legal Help & Guidance
            </Link>
            <Link
              to="/public-problems"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-slate-700 font-medium hover:bg-slate-100"
            >
              <AlertTriangle className="w-5 h-5 text-teal-600" />
              Public Problem Reporter
            </Link>
            <Link
              to="/resources"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-slate-700 font-medium hover:bg-slate-100"
            >
              <BookOpen className="w-5 h-5 text-teal-600" />
              Resources & Helplines
            </Link>
            <Link
              to="/about"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-slate-700 font-medium hover:bg-slate-100"
            >
              <Info className="w-5 h-5 text-teal-600" />
              About LifeBridge
            </Link>

            <div className="pt-3 border-t border-slate-100 space-y-2">
              {user ? (
                <>
                  <Link
                    to="/dashboard"
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center justify-center gap-2 w-full py-2.5 rounded-xl bg-navy-900 text-white font-semibold text-sm"
                  >
                    <LayoutDashboard className="w-4 h-4" /> My Dashboard
                  </Link>
                  <Link
                    to="/profile"
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center justify-center gap-2 w-full py-2.5 rounded-xl border border-slate-200 text-slate-700 font-semibold text-sm"
                  >
                    <User className="w-4 h-4" /> Profile ({user.name})
                  </Link>
                  <button
                    onClick={handleLogout}
                    className="flex items-center justify-center gap-2 w-full py-2.5 rounded-xl bg-red-50 text-red-600 font-semibold text-sm"
                  >
                    <LogOut className="w-4 h-4" /> Log Out
                  </button>
                </>
              ) : (
                <div className="grid grid-cols-2 gap-2">
                  <Link
                    to="/login"
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center justify-center py-2.5 rounded-xl border border-slate-200 text-slate-700 font-semibold text-sm hover:bg-slate-50"
                  >
                    Log In
                  </Link>
                  <Link
                    to="/register"
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center justify-center py-2.5 rounded-xl bg-teal-600 text-white font-semibold text-sm hover:bg-teal-700 shadow-sm"
                  >
                    Register
                  </Link>
                </div>
              )}
            </div>
          </div>
        )}
      </header>

      <GlobalSearchModal isOpen={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
};
