import { useLanguage } from "@/contexts/LanguageContext";
import { cn } from "@/lib/utils";

export function LanguageToggle({ className }: { className?: string }) {
  const { locale, setLocale } = useLanguage();
  return (
    <div
      className={cn(
        "inline-flex items-center gap-0 text-[0.68rem] font-medium uppercase tracking-[0.2em]",
        className,
      )}
    >
      <button
        onClick={() => setLocale("en")}
        className={cn(
          "px-2 py-1 transition-colors",
          locale === "en" ? "text-volcanic-900" : "text-volcanic-900/35 hover:text-volcanic-900/70",
        )}
        aria-label="English"
      >
        EN
      </button>
      <span className="text-volcanic-900/25">/</span>
      <button
        onClick={() => setLocale("id")}
        className={cn(
          "px-2 py-1 transition-colors",
          locale === "id" ? "text-volcanic-900" : "text-volcanic-900/35 hover:text-volcanic-900/70",
        )}
        aria-label="Bahasa Indonesia"
      >
        ID
      </button>
    </div>
  );
}
