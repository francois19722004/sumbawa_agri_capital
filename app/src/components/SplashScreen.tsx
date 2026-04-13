import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
import { useLanguage } from "@/contexts/LanguageContext";

const EASE = [0.22, 1, 0.36, 1] as const;

export function SplashScreen({ onDone }: { onDone: () => void }) {
  const { t } = useLanguage();
  const [show, setShow] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const start = performance.now();
    const duration = 2600;
    let raf = 0;
    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / duration);
      setProgress(p);
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  useEffect(() => {
    const to = window.setTimeout(() => setShow(false), 3100);
    return () => window.clearTimeout(to);
  }, []);

  return (
    <AnimatePresence onExitComplete={onDone}>
      {show && (
        <motion.div
          key="splash"
          className="fixed inset-0 z-[200] flex flex-col bg-volcanic-900 text-cream-50"
          initial={{ opacity: 1 }}
          exit={{
            y: "-100%",
            transition: { duration: 1.1, ease: EASE },
          }}
        >
          {/* background orb */}
          <motion.div
            className="pointer-events-none absolute -right-40 top-1/3 h-[70vh] w-[70vh] rounded-full blur-3xl"
            style={{
              background:
                "radial-gradient(circle at center, rgba(200,138,43,0.35), rgba(15,26,11,0) 65%)",
            }}
            initial={{ scale: 0.7, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 2.2, ease: EASE }}
          />

          {/* top bar */}
          <div className="relative flex items-center justify-between px-8 pt-8 text-[0.7rem] uppercase tracking-[0.24em] md:px-14">
            <motion.span
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 0.7, y: 0 }}
              transition={{ delay: 0.2, duration: 0.8, ease: EASE }}
            >
              {t.brand.mark}
            </motion.span>
            <motion.span
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 0.7, y: 0 }}
              transition={{ delay: 0.3, duration: 0.8, ease: EASE }}
            >
              08°30'S . 117°25'E
            </motion.span>
            <motion.span
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 0.7, y: 0 }}
              transition={{ delay: 0.4, duration: 0.8, ease: EASE }}
            >
              2026
            </motion.span>
          </div>

          {/* main */}
          <div className="relative flex flex-1 flex-col justify-end px-8 pb-10 md:px-14 md:pb-16">
            <div className="mb-10 grid grid-cols-12 gap-6">
              <div className="col-span-12 md:col-span-9">
                <div className="overflow-hidden">
                  <motion.h1
                    className="font-display text-[clamp(3rem,10vw,10rem)] font-black leading-[0.85] tracking-tightest"
                    initial={{ y: "110%" }}
                    animate={{ y: "0%" }}
                    transition={{ delay: 0.35, duration: 1.1, ease: EASE }}
                  >
                    Sumbawa
                  </motion.h1>
                </div>
                <div className="mt-2 overflow-hidden md:mt-0">
                  <motion.h1
                    className="font-display text-[clamp(3rem,10vw,10rem)] font-black leading-[0.85] tracking-tightest text-ochre-300"
                    initial={{ y: "110%" }}
                    animate={{ y: "0%" }}
                    transition={{ delay: 0.55, duration: 1.1, ease: EASE }}
                  >
                    <span className="font-serif-italic">Agri</span> Capital<span className="text-ochre-500">.</span>
                  </motion.h1>
                </div>
              </div>

              <motion.div
                className="col-span-12 flex items-end justify-start md:col-span-3 md:justify-end"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 0.8, y: 0 }}
                transition={{ delay: 1.4, duration: 0.9, ease: EASE }}
              >
                <p className="max-w-[18ch] text-sm leading-snug text-cream-50/75">
                  {t.splash.line1}
                  <br />
                  {t.splash.line2}
                </p>
              </motion.div>
            </div>

            {/* progress bar */}
            <motion.div
              className="relative h-px w-full bg-cream-50/20"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.9, duration: 0.6 }}
            >
              <div
                className="absolute left-0 top-0 h-full bg-ochre-300"
                style={{ width: `${progress * 100}%` }}
              />
            </motion.div>

            <div className="mt-5 flex items-center justify-between text-[0.65rem] uppercase tracking-[0.24em] text-cream-50/60">
              <motion.span
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.6 }}
                transition={{ delay: 1.1, duration: 0.8 }}
              >
                {t.splash.line3}
              </motion.span>
              <motion.span
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.6 }}
                transition={{ delay: 1.1, duration: 0.8 }}
              >
                {Math.round(progress * 100).toString().padStart(3, "0")}
              </motion.span>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
