
import React, { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { useAuthStore } from "../../store/authStore";
import { Zap, ArrowRight, Menu, X } from "lucide-react";

export const PublicNavbar = () => {
  const { user } = useAuthStore();
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const closeMenu = () => setMenuOpen(false);

  const scrollToSection = (event, id) => {
    event.preventDefault();
    closeMenu();

    const scrollNow = () => {
      const section = document.getElementById(id);
      if (section) {
        section.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    };

    if (location.pathname !== "/") {
      navigate("/");
      setTimeout(scrollNow, 150);
    } else {
      scrollNow();
    }
  };

  const navigation = [
    ["Home", "home"],
    ["Features", "features"],
    ["How It Works", "workflow"],
    ["Pricing", "pricing"],
    ["FAQ", "faq"],
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-blue-100/70 bg-white/80 shadow-[0_4px_30px_rgba(37,99,235,0.06)] backdrop-blur-2xl">
      <div className="mx-auto flex h-[82px] max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-10">
        {/* Logo */}
        <Link
          to="/"
          onClick={closeMenu}
          className="group relative flex shrink-0 items-center gap-3"
        >
          <div className="relative flex h-12 w-12 items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-br from-blue-500 via-blue-600 to-violet-600 text-white shadow-lg shadow-blue-500/25 transition-all duration-500 group-hover:-rotate-6 group-hover:scale-110">
            <Zap size={25} fill="white" strokeWidth={2.5} />
          </div>
          <div className="relative">
            <span className="block text-[22px] font-black leading-none tracking-tight text-slate-900">
              Lead
              <span className="bg-gradient-to-r from-blue-600 to-violet-600 bg-clip-text text-transparent">
                Spark
              </span>
            </span>
            <span className="mt-1.5 block text-[9px] font-bold uppercase tracking-[3.2px] text-slate-400">
              Lead Intelligence
            </span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-1 rounded-full border border-slate-100 bg-slate-50/80 p-1.5 md:flex">
          {navigation.map(([name, id]) => (
            <a
              key={id}
              href={`#${id}`}
              onClick={(e) => scrollToSection(e, id)}
              className="rounded-full px-4 py-2.5 text-[12px] font-bold text-slate-600 transition-all duration-300 hover:bg-white hover:text-blue-600 hover:shadow-sm"
            >
              {name}
            </a>
          ))}
        </nav>

        {/* Desktop Actions */}
        <div className="hidden items-center gap-3 md:flex">
          {user ? (
            <Link
              to="/dashboard"
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 px-5 py-3.5 text-[12px] font-extrabold text-white shadow-lg shadow-blue-500/20 transition-all hover:-translate-y-0.5"
            >
              <span>Go to Dashboard</span>
              <ArrowRight size={15} />
            </Link>
          ) : (
            <>
              <Link
                to="/login"
                className="rounded-xl px-4 py-3 text-[12px] font-bold text-slate-600 transition-all hover:bg-blue-50 hover:text-blue-600"
              >
                Sign In
              </Link>
              <Link
                to="/register"
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 px-5 py-3.5 text-[12px] font-extrabold text-white shadow-lg shadow-blue-500/20 transition-all hover:-translate-y-0.5"
              >
                <span>Get Started</span>
                <ArrowRight size={15} />
              </Link>
            </>
          )}
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="flex h-11 w-11 items-center justify-center rounded-xl border border-blue-100 bg-white text-slate-700 md:hidden"
          aria-label="Toggle navigation"
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile Navigation */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden border-t border-blue-100/70 bg-white/95 md:hidden"
          >
            <nav className="mx-auto flex max-w-7xl flex-col gap-1 px-5 py-5">
              {navigation.map(([name, id]) => (
                <a
                  key={id}
                  href={`#${id}`}
                  onClick={(e) => scrollToSection(e, id)}
                  className="rounded-xl px-4 py-3 text-sm font-bold text-slate-600 hover:bg-blue-50 hover:text-blue-600"
                >
                  {name}
                </a>
              ))}
              <div className="my-2 border-t border-slate-100" />
              {user ? (
                <Link
                  to="/dashboard"
                  onClick={closeMenu}
                  className="mt-2 flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 px-4 py-3.5 text-sm font-extrabold text-white"
                >
                  Go to Dashboard <ArrowRight size={16} />
                </Link>
              ) : (
                <>
                  <Link
                    to="/login"
                    onClick={closeMenu}
                    className="rounded-xl px-4 py-3 text-sm font-bold text-slate-600 hover:bg-blue-50 hover:text-blue-600"
                  >
                    Sign In
                  </Link>
                  <Link
                    to="/register"
                    onClick={closeMenu}
                    className="mt-2 flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 px-4 py-3.5 text-sm font-extrabold text-white"
                  >
                    Get Started <ArrowRight size={16} />
                  </Link>
                </>
              )}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
