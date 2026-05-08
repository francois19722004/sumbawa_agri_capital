import { NavLink, Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
import { useLanguage } from "@/contexts/LanguageContext";
import { useAuth } from "@/contexts/AuthContext";
import { LanguageToggle } from "./LanguageToggle";
import { AccountBadge } from "./AccountBadge";
import { AuthModal } from "./AuthModal";
import { cn } from "@/lib/utils";
import { Menu, X } from "lucide-react";

const EASE = [0.22, 1, 0.36, 1] as const;

export function Navigation() {
  const { t } = useLanguage();
  const { user } = useAuth();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [authOpen, setAuthOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  const links = [
    { to: "/", label: t.nav.home },
    { to: "/strategy", label: t.nav.strategy },
    { to: "/opportunity", label: t.nav.opportunity },
    { to: "/financials", label: t.nav.financials },
    { to: "/contact", label: t.nav.contact },
  ];

  return (
    <>
      <motion.header
        className={cn(
          "fixed left-0 right-0 top-0 z-50 transition-all duration-500",
          scrolled
            ? "border-b border-volcanic-900/10 bg-cream-50/85 backdrop-blur-lg"
            : "border-b border-transparent",
        )}
        initial={{ y: -24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.2, duration: 0.9, ease: EASE }}
      >
        <div className="mx-auto flex max-w-[1600px] items-center justify-between px-6 py-5 md:px-10">
          <Link to="/" className="group flex items-center gap-3">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-volcanic-900 text-[0.65rem] font-bold text-cream-50">
              S
            </span>
            <span className="font-display text-sm font-bold tracking-tight text-volcanic-900">
              {t.brand.name}
              <span className="text-ochre-500">.</span>
            </span>
          </Link>

          <nav className="hidden items-center gap-10 lg:flex">
            {links.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                end={l.to === "/"}
                className={({ isActive }) =>
                  cn(
                    "relative text-[0.78rem] font-medium tracking-wide transition-colors",
                    isActive ? "text-volcanic-900" : "text-volcanic-900/55 hover:text-volcanic-900",
                  )
                }
              >
                {({ isActive }) => (
                  <span className="relative inline-block">
                    {l.label}
                    {isActive && (
                      <motion.span
                        layoutId="nav-dot"
                        className="absolute -right-2.5 top-1/2 h-1 w-1 -translate-y-1/2 rounded-full bg-ochre-500"
                      />
                    )}
                  </span>
                )}
              </NavLink>
            ))}
          </nav>

          <div className="hidden items-center gap-6 lg:flex">
            <LanguageToggle />
            <span className="h-4 w-px bg-volcanic-900/15" aria-hidden />
            <AccountBadge onSignInClick={() => setAuthOpen(true)} />
            <Link
              to="/contact"
              className="group inline-flex items-center gap-2 rounded-full bg-volcanic-900 px-5 py-2.5 text-[0.72rem] font-medium uppercase tracking-[0.16em] text-cream-50 transition-all hover:bg-ochre-500 hover:text-volcanic-900"
            >
              {t.nav.invest}
              <span className="transition-transform group-hover:translate-x-0.5">→</span>
            </Link>
          </div>

          <button
            onClick={() => setOpen((o) => !o)}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-volcanic-900/20 text-volcanic-900 lg:hidden"
            aria-label="Menu"
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-40 flex flex-col bg-cream-50 px-6 pb-12 pt-24 lg:hidden"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5, ease: EASE }}
          >
            <nav className="flex flex-col gap-1">
              {links.map((l, i) => (
                <motion.div
                  key={l.to}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.05 * i + 0.1, duration: 0.6, ease: EASE }}
                  className="hairline-b py-4"
                >
                  <NavLink
                    to={l.to}
                    end={l.to === "/"}
                    className="flex items-baseline justify-between font-display text-3xl font-bold tracking-tight text-volcanic-900"
                  >
                    <span>{l.label}</span>
                    <span className="text-xs text-volcanic-900/40">
                      0{i + 1}
                    </span>
                  </NavLink>
                </motion.div>
              ))}
            </nav>
            <div className="mt-auto flex flex-col gap-6 pt-10">
              <div className="hairline-t pt-6">
                <AccountBadge
                  onSignInClick={() => {
                    setOpen(false);
                    setAuthOpen(true);
                  }}
                />
              </div>
              <div className="flex items-center justify-between">
                <LanguageToggle />
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 rounded-full bg-volcanic-900 px-5 py-3 text-xs uppercase tracking-[0.16em] text-cream-50"
                >
                  {t.nav.invest} →
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <AuthModal open={authOpen} onClose={() => setAuthOpen(false)} />

      {user && (
        <motion.div
          className="pointer-events-none fixed bottom-6 left-6 z-30 hidden items-center gap-2 rounded-full border border-volcanic-900/15 bg-cream-50/85 px-3 py-1.5 text-[0.62rem] uppercase tracking-[0.18em] text-volcanic-900/70 backdrop-blur md:inline-flex"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.6, ease: EASE }}
        >
          <span className="h-1.5 w-1.5 rounded-full bg-ochre-500" />
          {t.auth.signedInAs} {user.email}
        </motion.div>
      )}
    </>
  );
}
