import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Heart,
  Menu,
  X,
  Phone,
  Ambulance,
  LogOut,
  ChevronRight,
  Calendar,
  MessageSquare,
} from 'lucide-react';

const navItems = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/services', label: 'Services' },
  { to: '/doctors', label: 'Doctors' },
  { to: '/contact', label: 'Contact' },
  { to: '/portal', label: 'Patient Portal' },
];

const Logo = () => (
  <Link to="/" className="flex shrink-0 items-center gap-2.5" aria-label="HealthCare home">
    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-indigo-700 shadow-card transition-transform duration-300 hover:scale-105 lg:h-11 lg:w-11">
      <Heart className="h-5 w-5 text-white lg:h-6 lg:w-6" />
    </span>
    <span className="block">
      <span className="block text-lg font-extrabold leading-none text-slate-900 lg:text-xl">
        Health<span className="text-blue-600">Care</span>
      </span>
      <span className="mt-1 hidden text-[0.6rem] font-semibold uppercase tracking-[0.18em] text-slate-400 sm:block">
        Your Trusted Partner
      </span>
    </span>
  </Link>
);

export const MainNav = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const isAuth = localStorage.getItem('isAuthenticated') === 'true';

  useEffect(() => {
    setIsMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!isMenuOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previous;
    };
  }, [isMenuOpen]);

  const handleLogout = () => {
    localStorage.removeItem('isAuthenticated');
    localStorage.removeItem('currentUser');
    setIsMenuOpen(false);
    navigate('/auth');
  };

  const desktopLink = ({ isActive }: { isActive: boolean }) =>
    `rounded-full px-3.5 py-2 text-sm font-semibold transition-all duration-200 ${
      isActive
        ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-sm shadow-blue-600/30'
        : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
    }`;

  return (
    <>
      <nav aria-label="Primary">
        <div className="relative flex h-16 items-center justify-between gap-3 px-3 sm:px-5 lg:h-[4.5rem] lg:px-6">
          <span
            aria-hidden
            className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-blue-500/50 to-transparent"
          />
          <Logo />

          {/* Desktop navigation */}
          <div className="hidden items-center gap-1 xl:flex">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={desktopLink}
              >
                {item.label}
              </NavLink>
            ))}
          </div>

          {/* Desktop actions */}
          <div className="hidden items-center gap-2.5 xl:flex">
            <Link
              to="/emergency"
              className="inline-flex items-center gap-2 rounded-full border border-red-200 bg-red-50 px-4 py-2.5 text-sm font-bold text-red-600 transition-colors hover:border-red-300 hover:bg-red-100"
            >
              <Ambulance className="h-4 w-4" />
              Emergency
            </Link>
            <Link
              to="/doctors"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-blue-600 to-indigo-600 px-5 py-2.5 text-sm font-bold text-white shadow-lg shadow-blue-600/25 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-blue-600/40"
            >
              <Calendar className="h-4 w-4" />
              Book Appointment
            </Link>
            {isAuth && (
              <button
                onClick={handleLogout}
                aria-label="Logout"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 text-slate-500 transition-colors hover:border-red-200 hover:bg-red-50 hover:text-red-600"
              >
                <LogOut className="h-4 w-4" />
              </button>
            )}
          </div>

          {/* Mobile actions */}
          <div className="flex items-center gap-2 xl:hidden">
            <a
              href="tel:911"
              aria-label="Call emergency line"
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-red-50 text-red-600 transition-colors hover:bg-red-100"
            >
              <Phone className="h-5 w-5" />
            </a>
            <button
              onClick={() => setIsMenuOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={isMenuOpen}
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 text-slate-700 transition-colors hover:bg-slate-100"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile drawer */}
      <AnimatePresence>
        {isMenuOpen && (
          <>
            <motion.div
              key="nav-overlay"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setIsMenuOpen(false)}
              className="fixed inset-0 z-[60] bg-slate-900/50 backdrop-blur-sm xl:hidden"
            />
            <motion.aside
              key="nav-drawer"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 320, damping: 34 }}
              className="fixed inset-y-0 right-0 z-[70] flex w-[88%] max-w-sm flex-col bg-white shadow-2xl ring-1 ring-slate-900/5 xl:hidden"
              role="dialog"
              aria-modal="true"
              aria-label="Navigation menu"
            >
              <div className="flex h-16 items-center justify-between border-b border-slate-100 px-5">
                <Logo />
                <button
                  onClick={() => setIsMenuOpen(false)}
                  aria-label="Close navigation menu"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-slate-100 text-slate-600 transition-colors hover:bg-slate-200"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto px-4 py-5">
                <nav className="flex flex-col gap-1">
                  {navItems.map((item) => (
                    <NavLink
                      key={item.to}
                      to={item.to}
                      end={item.to === '/'}
                      onClick={() => setIsMenuOpen(false)}
                      className={({ isActive }) =>
                        `flex items-center justify-between rounded-xl px-4 py-3 text-[0.95rem] font-semibold transition-colors ${
                          isActive
                            ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white'
                            : 'text-slate-700 hover:bg-slate-50'
                        }`
                      }
                    >
                      {item.label}
                      <ChevronRight className="h-4 w-4 opacity-40" />
                    </NavLink>
                  ))}
                </nav>

                <div className="mt-5 space-y-3 border-t border-slate-100 pt-5">
                  <Link
                    to="/doctors"
                    onClick={() => setIsMenuOpen(false)}
                    className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-4 py-3 text-sm font-bold text-white shadow-lg shadow-blue-600/25 transition-colors hover:from-blue-700 hover:to-indigo-700"
                  >
                    <Calendar className="h-4 w-4" />
                    Book Appointment
                  </Link>

                  <div className="rounded-2xl border border-red-100 bg-red-50 p-4">
                    <div className="flex items-center justify-between gap-3">
                      <div>
                        <p className="text-[0.7rem] font-semibold uppercase tracking-wider text-red-500">
                          Medical Emergency
                        </p>
                        <a
                          href="tel:911"
                          className="mt-0.5 inline-flex items-center gap-1.5 text-xl font-extrabold text-red-600"
                        >
                          <Phone className="h-4 w-4" />
                          911
                        </a>
                      </div>
                      <Link
                        to="/emergency"
                        onClick={() => setIsMenuOpen(false)}
                        className="inline-flex items-center gap-1.5 rounded-full bg-red-600 px-4 py-2 text-xs font-bold text-white transition-colors hover:bg-red-700"
                      >
                        <Ambulance className="h-4 w-4" />
                        ER Page
                      </Link>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <Link
                      to="/video-consultation"
                      onClick={() => setIsMenuOpen(false)}
                      className="flex items-center gap-2 rounded-xl bg-slate-50 px-3 py-3 text-xs font-semibold text-slate-600 transition-colors hover:bg-slate-100"
                    >
                      <Heart className="h-4 w-4 text-blue-600" />
                      Video Consult
                    </Link>
                    <Link
                      to="/home-collection"
                      onClick={() => setIsMenuOpen(false)}
                      className="flex items-center gap-2 rounded-xl bg-slate-50 px-3 py-3 text-xs font-semibold text-slate-600 transition-colors hover:bg-slate-100"
                    >
                      <MessageSquare className="h-4 w-4 text-blue-600" />
                      Home Collection
                    </Link>
                  </div>

                  {isAuth && (
                    <button
                      onClick={handleLogout}
                      className="flex w-full items-center justify-center gap-2 rounded-xl border border-slate-200 px-4 py-3 text-sm font-bold text-slate-700 transition-colors hover:bg-slate-50"
                    >
                      <LogOut className="h-4 w-4" />
                      Logout
                    </button>
                  )}
                </div>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
};
