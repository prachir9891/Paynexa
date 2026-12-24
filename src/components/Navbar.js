import React, { useState, useEffect } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { Menu, X, ArrowUpRight, ShieldCheck } from 'lucide-react';
import BrandLogo from './BrandLogo';

const NAV_LINKS = [
  { to: '/', label: 'Home', end: true },
  { to: '/about', label: 'About' },
  { to: '/services', label: 'Services' },
  { to: '/blog', label: 'Blog' },
  { to: '/contact', label: 'Contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white/90 backdrop-blur-xl shadow-[0_12px_35px_-12px_rgba(77,6,166,0.12)] border-b border-[#4D06A6]/10'
          : 'bg-[#FAF8FF]/80 backdrop-blur-md border-b border-transparent'
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-20 items-center justify-between gap-4">
          <BrandLogo size="md" showTagline />

          {/* Desktop Nav */}
          <nav aria-label="Primary Navigation" className="hidden md:flex items-center gap-1.5 rounded-2xl bg-white/80 p-1.5 border border-[#4D06A6]/10 shadow-sm">
            {NAV_LINKS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  `px-4 py-2 rounded-xl text-sm font-semibold transition-all duration-200 ${
                    isActive
                      ? 'bg-gradient-to-r from-[#4D06A6] to-[#6E27D9] text-white shadow-md'
                      : 'text-[#4A4366] hover:text-[#4D06A6] hover:bg-[#F3ECFF]/70'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          {/* Desktop Actions */}
          <div className="hidden md:flex items-center gap-2.5 lg:gap-3">
            <Link
              to="/services"
              className="hidden xl:inline-flex items-center gap-1.5 rounded-xl px-4 py-2.5 text-sm font-bold text-[#4D06A6] bg-[#F3ECFF] hover:bg-[#E7DAFF] transition-colors whitespace-nowrap"
            >
              <ShieldCheck className="w-4 h-4" />
              Platform Tour
            </Link>
            <Link
              to="/contact"
              className="btn-paynexa-coral inline-flex items-center gap-1.5 rounded-xl px-4 lg:px-5 py-2.5 text-xs lg:text-sm font-bold whitespace-nowrap"
            >
              Partner With Us
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Mobile Hamburger */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-xl bg-white border border-[#4D06A6]/15 text-[#4D06A6] shadow-sm"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="md:hidden bg-white/95 backdrop-blur-xl border-t border-[#4D06A6]/10 px-4 pt-3 pb-6 shadow-xl">
          <nav className="flex flex-col gap-1.5">
            {NAV_LINKS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  `px-4 py-3 rounded-xl text-sm font-bold transition-colors ${
                    isActive
                      ? 'bg-gradient-to-r from-[#4D06A6] to-[#6E27D9] text-white'
                      : 'text-[#140E29] hover:bg-[#F3ECFF]'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
          <div className="mt-4 pt-4 border-t border-[#4D06A6]/10 flex flex-col gap-2.5">
            <Link
              to="/services"
              className="w-full text-center rounded-xl px-4 py-3 text-sm font-bold text-[#4D06A6] bg-[#F3ECFF]"
            >
              Explore Services
            </Link>
            <Link
              to="/contact"
              className="btn-paynexa-coral w-full text-center rounded-xl px-4 py-3 text-sm font-bold"
            >
              Request Partner Onboarding
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
