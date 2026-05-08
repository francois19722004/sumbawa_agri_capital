import { useState, type FormEvent } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Mail, Check, AlertCircle } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import { useLanguage } from "@/contexts/LanguageContext";

const EASE = [0.22, 1, 0.36, 1] as const;

export function AuthModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const { signInWithEmail, signInWithGoogle, configured } = useAuth();
  const { t } = useLanguage();
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "sent" | "error">(
    "idle",
  );
  const [errorMsg, setErrorMsg] = useState("");

  const reset = () => {
    setStatus("idle");
    setErrorMsg("");
    setEmail("");
  };

  const handleClose = () => {
    onClose();
    setTimeout(reset, 400);
  };

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setStatus("loading");
    setErrorMsg("");
    const res = await signInWithEmail(email);
    if (res.ok) setStatus("sent");
    else {
      setStatus("error");
      setErrorMsg(res.error ?? "Unknown error");
    }
  };

  const onGoogle = async () => {
    setStatus("loading");
    const res = await signInWithGoogle();
    if (!res.ok) {
      setStatus("error");
      setErrorMsg(res.error ?? "Unknown error");
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[150]">
          <motion.button
            type="button"
            aria-label="Close"
            className="absolute inset-0 bg-volcanic-900/60 backdrop-blur-md"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            onClick={handleClose}
          />

          <motion.div
            className="relative flex h-full items-center justify-center px-6"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 30 }}
            transition={{ duration: 0.55, ease: EASE }}
          >
            <div
              className="relative w-full max-w-md overflow-hidden bg-cream-50 p-8 shadow-[0_50px_100px_-20px_rgba(15,26,11,0.45)] md:p-10"
              onClick={(e) => e.stopPropagation()}
            >
              <motion.div
                className="pointer-events-none absolute -right-20 -top-20 h-60 w-60 rounded-full blur-3xl"
                style={{
                  background:
                    "radial-gradient(circle at center, rgba(200,138,43,0.35), rgba(251,248,241,0) 65%)",
                }}
                animate={{ scale: [1, 1.06, 1] }}
                transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
              />

              <button
                onClick={handleClose}
                className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full text-volcanic-900/60 transition-colors hover:bg-volcanic-900/5 hover:text-volcanic-900"
                aria-label="Close"
              >
                <X size={16} />
              </button>

              <div className="relative">
                <span className="font-mono text-[0.65rem] uppercase tracking-[0.22em] text-volcanic-900/55">
                  [ {t.auth.portal} ]
                </span>

                <h2 className="mt-3 font-display text-3xl font-black tracking-tight text-volcanic-900">
                  {t.auth.signIn}
                  <span className="font-serif-italic text-ochre-500">.</span>
                </h2>

                <p className="mt-2 max-w-sm text-sm text-volcanic-900/65">
                  {t.auth.subtitle}
                </p>

                {!configured && (
                  <div className="mt-6 flex items-start gap-3 border border-ochre-500/40 bg-ochre-500/10 p-4 text-xs text-volcanic-900/80">
                    <AlertCircle size={14} className="mt-0.5 shrink-0 text-ochre-700" />
                    <span>{t.auth.notConfigured}</span>
                  </div>
                )}

                <AnimatePresence mode="wait">
                  {status === "sent" ? (
                    <motion.div
                      key="sent"
                      initial={{ opacity: 0, y: 16 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.6, ease: EASE }}
                      className="mt-10 flex flex-col items-center gap-4 py-6 text-center"
                    >
                      <div className="flex h-14 w-14 items-center justify-center rounded-full bg-volcanic-900 text-ochre-300">
                        <Check size={20} />
                      </div>
                      <p className="font-display text-xl font-bold tracking-tight text-volcanic-900">
                        {t.auth.checkInbox}
                      </p>
                      <p className="max-w-[28ch] text-xs text-volcanic-900/55">
                        {t.auth.linkSentTo}{" "}
                        <span className="text-volcanic-900">{email}</span>
                      </p>
                    </motion.div>
                  ) : (
                    <motion.div
                      key="form"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.4 }}
                    >
                      <form onSubmit={onSubmit} className="mt-8 flex flex-col gap-3">
                        <label className="flex flex-col gap-2">
                          <span className="text-[0.65rem] uppercase tracking-[0.2em] text-volcanic-900/55">
                            {t.auth.email}
                          </span>
                          <input
                            type="email"
                            required
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="you@firm.com"
                            className="border-b border-volcanic-900/20 bg-transparent py-2 text-sm text-volcanic-900 placeholder:text-volcanic-900/30 focus:border-volcanic-900 focus:outline-none"
                          />
                        </label>
                        <button
                          type="submit"
                          disabled={status === "loading" || !email}
                          className="group mt-3 inline-flex items-center justify-center gap-2 rounded-full bg-volcanic-900 px-6 py-3 text-[0.7rem] uppercase tracking-[0.18em] text-cream-50 transition-all hover:bg-ochre-500 hover:text-volcanic-900 disabled:opacity-50"
                        >
                          <Mail size={14} />
                          {status === "loading" ? t.auth.sending : t.auth.sendLink}
                        </button>
                      </form>

                      <div className="my-6 flex items-center gap-3 text-[0.6rem] uppercase tracking-[0.22em] text-volcanic-900/40">
                        <span className="h-px flex-1 bg-volcanic-900/15" />
                        {t.auth.or}
                        <span className="h-px flex-1 bg-volcanic-900/15" />
                      </div>

                      <button
                        onClick={onGoogle}
                        disabled={status === "loading"}
                        className="inline-flex w-full items-center justify-center gap-3 rounded-full border border-volcanic-900/20 bg-cream-50 px-6 py-3 text-sm text-volcanic-900 transition-all hover:bg-cream-100 disabled:opacity-50"
                      >
                        <GoogleMark />
                        {t.auth.continueGoogle}
                      </button>

                      {status === "error" && errorMsg && (
                        <p className="mt-4 text-xs text-terracotta-500">{errorMsg}</p>
                      )}
                    </motion.div>
                  )}
                </AnimatePresence>

                <p className="mt-8 text-[0.6rem] uppercase tracking-[0.18em] text-volcanic-900/40">
                  {t.auth.legal}
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

function GoogleMark() {
  return (
    <svg width="16" height="16" viewBox="0 0 18 18" aria-hidden>
      <path
        d="M17.64 9.205c0-.639-.057-1.252-.164-1.841H9v3.481h4.844a4.14 4.14 0 0 1-1.796 2.717v2.258h2.908c1.702-1.567 2.684-3.875 2.684-6.615z"
        fill="#4285F4"
      />
      <path
        d="M9 18c2.43 0 4.467-.806 5.956-2.18l-2.908-2.259c-.806.54-1.837.86-3.048.86-2.344 0-4.328-1.584-5.036-3.711H.957v2.332A8.997 8.997 0 0 0 9 18z"
        fill="#34A853"
      />
      <path
        d="M3.964 10.71A5.41 5.41 0 0 1 3.682 9c0-.593.102-1.17.282-1.71V4.958H.957A8.996 8.996 0 0 0 0 9c0 1.452.348 2.827.957 4.042l3.007-2.332z"
        fill="#FBBC05"
      />
      <path
        d="M9 3.58c1.321 0 2.508.454 3.44 1.345l2.582-2.58C13.463.891 11.426 0 9 0A8.997 8.997 0 0 0 .957 4.958L3.964 7.29C4.672 5.163 6.656 3.58 9 3.58z"
        fill="#EA4335"
      />
    </svg>
  );
}
