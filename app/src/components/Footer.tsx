import { Link } from "react-router-dom";
import { useLanguage } from "@/contexts/LanguageContext";
import { LanguageToggle } from "./LanguageToggle";

export function Footer() {
  const { t } = useLanguage();
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden bg-volcanic-900 text-cream-50">
      <div className="pointer-events-none absolute -left-40 -top-40 h-[50vh] w-[50vh] rounded-full blur-3xl"
        style={{
          background:
            "radial-gradient(circle at center, rgba(200,138,43,0.2), rgba(15,26,11,0) 65%)",
        }}
      />

      <div className="relative mx-auto max-w-[1600px] px-6 py-20 md:px-10 md:py-28">
        <div className="grid grid-cols-12 gap-10">
          <div className="col-span-12 md:col-span-7">
            <div className="text-[0.7rem] uppercase tracking-[0.2em] text-cream-50/50">
              {t.brand.mark}
            </div>
            <h2 className="mt-8 font-display text-[clamp(2.5rem,6vw,6rem)] font-black leading-[0.9] tracking-tightest text-cream-50">
              Sumbawa
              <br />
              <span className="font-serif-italic text-ochre-300">Agri</span> Capital
              <span className="text-ochre-500">.</span>
            </h2>
            <p className="mt-8 max-w-md text-sm leading-relaxed text-cream-50/65">
              {t.brand.tagline}
            </p>
          </div>

          <div className="col-span-6 md:col-span-2 md:col-start-9">
            <div className="mb-4 text-[0.65rem] uppercase tracking-[0.2em] text-cream-50/40">
              Navigate
            </div>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/" className="text-cream-50/80 transition-colors hover:text-ochre-300">
                  {t.nav.home}
                </Link>
              </li>
              <li>
                <Link to="/strategy" className="text-cream-50/80 transition-colors hover:text-ochre-300">
                  {t.nav.strategy}
                </Link>
              </li>
              <li>
                <Link to="/opportunity" className="text-cream-50/80 transition-colors hover:text-ochre-300">
                  {t.nav.opportunity}
                </Link>
              </li>
              <li>
                <Link to="/financials" className="text-cream-50/80 transition-colors hover:text-ochre-300">
                  {t.nav.financials}
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-cream-50/80 transition-colors hover:text-ochre-300">
                  {t.nav.contact}
                </Link>
              </li>
            </ul>
          </div>

          <div className="col-span-6 md:col-span-2">
            <div className="mb-4 text-[0.65rem] uppercase tracking-[0.2em] text-cream-50/40">
              Located
            </div>
            <p className="text-sm leading-relaxed text-cream-50/80">
              {t.footer.address}
            </p>
            <div className="mt-4 text-[0.65rem] uppercase tracking-[0.2em] text-cream-50/40">
              Coordinates
            </div>
            <p className="mt-1 font-mono text-xs text-cream-50/80">
              08°30'S . 117°25'E
            </p>
          </div>
        </div>

        <div className="mt-20 flex flex-col gap-6 border-t border-cream-50/15 pt-8 md:flex-row md:items-center md:justify-between">
          <p className="max-w-xl text-xs leading-relaxed text-cream-50/45">
            {t.footer.legal}
          </p>
          <div className="flex items-center gap-6">
            <LanguageToggle className="text-cream-50 [&_button]:text-cream-50/45 [&_.text-volcanic-900]:!text-cream-50" />
            <span className="text-xs text-cream-50/45">
              © {year}. {t.footer.rights}
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
