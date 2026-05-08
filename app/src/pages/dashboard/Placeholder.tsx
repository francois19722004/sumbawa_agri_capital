import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowUpRight, Sparkles } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ParallaxImage } from "@/components/FarmImage";
import { farm } from "@/lib/farmImages";

const EASE = [0.22, 1, 0.36, 1] as const;

type PlaceholderProps = {
  /** A short paragraph describing what this page will contain. */
  body: string;
  /** Optional bullet list of features that will live here. */
  features?: string[];
  /** Image index to use for the banner (defaults rotate). */
  imageIndex?: number;
  /** Optional KPI tiles. */
  tiles?: { label: string; value: string; note?: string }[];
};

export function Placeholder({ body, features, imageIndex = 1, tiles }: PlaceholderProps) {
  return (
    <div className="flex flex-col gap-8">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: EASE }}
        className="relative h-48 overflow-hidden border border-volcanic-900/12 md:h-64"
      >
        <ParallaxImage src={farm(imageIndex)} alt="" className="absolute inset-0 h-full w-full" amount={50} />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(110deg, rgba(15,26,11,0.55), rgba(15,26,11,0.1) 60%, rgba(15,26,11,0))",
          }}
        />
        <div className="absolute inset-0 flex items-end p-6 md:p-8">
          <p className="font-serif-italic text-xl text-cream-50 md:text-2xl">
            From the soil up.
          </p>
        </div>
      </motion.div>

      {tiles && tiles.length > 0 && (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {tiles.map((t, i) => (
            <motion.div
              key={t.label}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.05 * i + 0.1, ease: EASE }}
            >
              <Card className="h-full">
                <CardContent className="flex flex-col gap-2 p-5">
                  <span className="text-[0.6rem] uppercase tracking-[0.2em] text-volcanic-900/50">
                    {t.label}
                  </span>
                  <span className="font-display text-2xl font-black tracking-tight text-volcanic-900">
                    {t.value}
                  </span>
                  {t.note && (
                    <span className="text-[0.65rem] text-volcanic-900/55">{t.note}</span>
                  )}
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      )}

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.2, ease: EASE }}
      >
        <Card>
          <CardHeader>
            <span className="text-[0.6rem] uppercase tracking-[0.2em] text-ochre-700">
              [ In progress ]
            </span>
            <CardTitle className="mt-2 flex items-center gap-2">
              <Sparkles size={16} className="text-ochre-500" />
              We are wiring this up next
            </CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col gap-6">
            <p className="max-w-2xl text-sm leading-relaxed text-volcanic-900/70">
              {body}
            </p>

            {features && features.length > 0 && (
              <ul className="grid grid-cols-1 gap-3 md:grid-cols-2">
                {features.map((f, i) => (
                  <motion.li
                    key={f}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: 0.3 + i * 0.05, ease: EASE }}
                    className="flex items-start gap-3 border border-volcanic-900/10 bg-cream-50 px-4 py-3 text-sm"
                  >
                    <span className="mt-1 h-1.5 w-1.5 shrink-0 bg-ochre-500" />
                    <span className="text-volcanic-900/80">{f}</span>
                  </motion.li>
                ))}
              </ul>
            )}

            <div className="flex flex-wrap gap-3 border-t border-volcanic-900/10 pt-6">
              <Link
                to="/dashboard"
                className="inline-flex items-center gap-2 rounded-full bg-volcanic-900 px-5 py-2.5 text-[0.7rem] uppercase tracking-[0.18em] text-cream-50 transition-colors hover:bg-ochre-500 hover:text-volcanic-900"
              >
                Back to overview <ArrowUpRight size={14} />
              </Link>
              <Link
                to="/dashboard/support"
                className="inline-flex items-center gap-2 rounded-full border border-volcanic-900/20 px-5 py-2.5 text-[0.7rem] uppercase tracking-[0.18em] text-volcanic-900 transition-colors hover:bg-volcanic-900 hover:text-cream-50"
              >
                Talk to the team <ArrowUpRight size={14} />
              </Link>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}
