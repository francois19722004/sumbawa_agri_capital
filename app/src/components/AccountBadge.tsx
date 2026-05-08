import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { LogOut, ChevronDown, LayoutDashboard } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import { useLanguage } from "@/contexts/LanguageContext";
import { cn } from "@/lib/utils";

const EASE = [0.22, 1, 0.36, 1] as const;

function initials(email: string): string {
  const local = email.split("@")[0] ?? email;
  const parts = local.split(/[._-]/).filter(Boolean);
  if (parts.length >= 2) return (parts[0][0] + parts[1][0]).toUpperCase();
  return local.slice(0, 2).toUpperCase();
}

export function AccountBadge({
  onSignInClick,
  variant = "light",
}: {
  onSignInClick: () => void;
  variant?: "light" | "dark";
}) {
  const { user, signOut, loading } = useAuth();
  const { t } = useLanguage();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onClick = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("mousedown", onClick);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("mousedown", onClick);
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  if (loading) {
    return (
      <span
        className={cn(
          "inline-flex h-9 w-20 animate-pulse rounded-full",
          variant === "dark" ? "bg-cream-50/15" : "bg-volcanic-900/10",
        )}
      />
    );
  }

  if (!user) {
    return (
      <button
        onClick={onSignInClick}
        className={cn(
          "inline-flex items-center gap-2 text-[0.72rem] font-medium uppercase tracking-[0.16em] transition-colors",
          variant === "dark"
            ? "text-cream-50/70 hover:text-cream-50"
            : "text-volcanic-900/55 hover:text-volcanic-900",
        )}
      >
        {t.auth.signIn}
      </button>
    );
  }

  const email = user.email ?? "";
  const tag = initials(email);

  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setOpen((o) => !o)}
        className={cn(
          "group inline-flex items-center gap-2.5 rounded-full border px-2.5 py-1.5 transition-all",
          variant === "dark"
            ? "border-cream-50/20 hover:bg-cream-50/10 text-cream-50"
            : "border-volcanic-900/20 hover:bg-volcanic-900/5 text-volcanic-900",
        )}
      >
        <span
          className={cn(
            "flex h-6 w-6 items-center justify-center rounded-full text-[0.6rem] font-bold",
            variant === "dark"
              ? "bg-ochre-500 text-volcanic-900"
              : "bg-volcanic-900 text-ochre-300",
          )}
        >
          {tag}
        </span>
        <span className="hidden max-w-[140px] truncate text-[0.72rem] font-medium md:inline">
          {email}
        </span>
        <ChevronDown
          size={12}
          className={cn(
            "opacity-50 transition-transform",
            open && "rotate-180",
          )}
        />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.25, ease: EASE }}
            className="absolute right-0 top-full z-50 mt-3 w-72 origin-top-right border border-volcanic-900/15 bg-cream-50 p-1 shadow-[0_30px_60px_-20px_rgba(15,26,11,0.35)]"
          >
            <div className="border-b border-volcanic-900/10 p-4">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-volcanic-900 text-xs font-bold text-ochre-300">
                  {tag}
                </span>
                <div className="min-w-0 flex-1">
                  <div className="text-[0.65rem] uppercase tracking-[0.18em] text-volcanic-900/45">
                    {t.auth.signedInAs}
                  </div>
                  <div className="truncate text-sm font-medium text-volcanic-900">
                    {email}
                  </div>
                </div>
              </div>
              <div className="mt-3 flex flex-wrap gap-2 text-[0.6rem] uppercase tracking-[0.16em]">
                <span className="rounded-full bg-volcanic-900/5 px-2 py-1 text-volcanic-900/55">
                  {t.auth.verified}
                </span>
                <span className="rounded-full bg-ochre-500/15 px-2 py-1 text-ochre-700">
                  {user.app_metadata?.provider ?? "email"}
                </span>
              </div>
            </div>

            <Link
              to="/dashboard"
              onClick={() => setOpen(false)}
              className="mt-1 flex w-full items-center gap-3 px-4 py-3 text-left text-sm text-volcanic-900 transition-colors hover:bg-volcanic-900 hover:text-cream-50"
            >
              <LayoutDashboard size={14} />
              {t.auth.dashboard}
              <span className="ml-auto text-[0.6rem] uppercase tracking-[0.18em] opacity-50">
                →
              </span>
            </Link>

            <button
              onClick={async () => {
                setOpen(false);
                await signOut();
              }}
              className="flex w-full items-center gap-3 px-4 py-3 text-left text-sm text-volcanic-900 transition-colors hover:bg-volcanic-900 hover:text-cream-50"
            >
              <LogOut size={14} />
              {t.auth.signOut}
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
