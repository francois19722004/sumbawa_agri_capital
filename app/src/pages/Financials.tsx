import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { useLanguage } from "@/contexts/LanguageContext";
import { PageShell } from "@/components/PageShell";
import { Reveal, RevealText } from "@/components/Reveal";
import { ArrowUpRight } from "lucide-react";
import { MaskedImage, ParallaxImage, FloatingImage } from "@/components/FarmImage";
import { ImageMarquee } from "@/components/ImageMarquee";
import { farm } from "@/lib/farmImages";

const EASE = [0.22, 1, 0.36, 1] as const;

export default function Financials() {
  const { t } = useLanguage();

  return (
    <PageShell>
      <section className="relative overflow-hidden pt-36 md:pt-48">
        <div className="pointer-events-none absolute inset-0 radial-cream" />
        <div className="relative mx-auto max-w-[1600px] px-6 md:px-10">
          <div className="hairline-b mb-12 flex items-baseline justify-between pb-4">
            <span className="eyebrow text-volcanic-900/55">[ {t.financials.eyebrow} ]</span>
            <span className="eyebrow text-volcanic-900/55">04 / 05</span>
          </div>

          <h1 className="display-xl text-volcanic-900">
            <span className="block text-ochre-500">
              <RevealText text={t.financials.title1} />
            </span>
            <span className="block pl-[4%]">
              <RevealText text={t.financials.title2} delay={0.25} />
            </span>
          </h1>

          <div className="mt-16 grid grid-cols-12 gap-8 pb-20">
            <div className="col-span-12 md:col-span-6 md:col-start-6">
              <Reveal delay={0.4}>
                <p className="text-lg leading-relaxed text-volcanic-900/75">
                  {t.financials.intro}
                </p>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* PARALLAX BANNER */}
      <section className="relative">
        <ParallaxImage
          src={farm(15)}
          alt="Active fields"
          className="h-[45vh] w-full md:h-[60vh]"
          amount={100}
        />
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "linear-gradient(to top, rgba(15,26,11,0.6), rgba(15,26,11,0) 55%)",
          }}
        />
        <div className="absolute inset-x-0 bottom-0 mx-auto flex max-w-[1600px] items-end justify-between gap-6 px-6 pb-8 text-cream-50 md:px-10 md:pb-14">
          <div className="flex flex-col gap-2">
            <span className="font-mono text-[0.65rem] uppercase tracking-[0.22em] text-cream-50/70">
              N° 03 / Operating land
            </span>
            <span className="font-serif-italic text-2xl md:text-4xl">
              The numbers come from this soil.
            </span>
          </div>
        </div>
      </section>

      {/* CASE STUDY */}
      <section className="relative bg-volcanic-900 py-24 text-cream-50 md:py-36">
        <div className="pointer-events-none absolute -right-32 -top-16 h-[50vh] w-[50vh] rounded-full blur-3xl"
          style={{
            background:
              "radial-gradient(circle at center, rgba(200,138,43,0.24), rgba(15,26,11,0) 65%)",
          }}
        />
        <div className="relative mx-auto max-w-[1600px] px-6 md:px-10">
          <div className="grid grid-cols-12 gap-8">
            <div className="col-span-12 md:col-span-5">
              <Reveal>
                <span className="eyebrow text-ochre-300">[ Case study ]</span>
                <h2 className="display-lg mt-8 text-cream-50">
                  700
                  <span className="font-serif-italic text-ochre-300"> HA</span>
                </h2>
                <p className="mt-6 font-serif-italic text-xl text-cream-50/75">
                  {t.financials.case.subtitle}
                </p>
                <p className="mt-10 max-w-md text-sm leading-relaxed text-cream-50/65">
                  A real, running footprint. Not a hypothetical. We blend owned land for stability
                  with rented land for scale, and operate both under one management team.
                </p>
              </Reveal>

              <div className="mt-12">
                <MaskedImage
                  src={farm(2)}
                  alt="700 hectare footprint"
                  className="aspect-[4/3] max-w-[420px]"
                  caption="500 owned, 200 rented"
                />
              </div>
            </div>

            <div className="col-span-12 md:col-span-6 md:col-start-7">
              <div className="divide-y divide-cream-50/15 border-y border-cream-50/15">
                {t.financials.case.lines.map((l, i) => (
                  <Reveal key={i} delay={i * 0.08}>
                    <div className="flex items-baseline justify-between py-7">
                      <span className="text-[0.72rem] uppercase tracking-[0.16em] text-cream-50/60">
                        {l.k}
                      </span>
                      <motion.span
                        className="font-display text-2xl font-black tracking-tight text-ochre-300 md:text-3xl"
                        initial={{ opacity: 0, y: 14 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: i * 0.08 + 0.2, duration: 0.8, ease: EASE }}
                      >
                        {l.v}
                      </motion.span>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* REVENUE STREAMS */}
      <section className="relative py-24 md:py-40">
        <div className="mx-auto max-w-[1600px] px-6 md:px-10">
          <div className="grid grid-cols-12 gap-8">
            <div className="col-span-12 md:col-span-5">
              <Reveal>
                <span className="eyebrow text-ochre-700">[ Revenue ]</span>
                <h2 className="display-md mt-6 text-volcanic-900">
                  {t.financials.streams.title}
                </h2>
                <p className="mt-6 font-serif-italic text-xl text-volcanic-900/70">
                  {t.financials.streams.subtitle}
                </p>
              </Reveal>
            </div>

            <div className="col-span-12 md:col-span-7">
              <div className="space-y-0 border-t border-volcanic-900/15">
                {t.financials.streams.items.map((s, i) => (
                  <Reveal key={i} delay={i * 0.08}>
                    <div className="group grid grid-cols-12 items-start gap-4 border-b border-volcanic-900/15 py-10 transition-colors hover:bg-cream-100">
                      <div className="col-span-2 font-mono text-xs text-volcanic-900/40">
                        {s.n}
                      </div>
                      <div className="col-span-10">
                        <h3 className="font-display text-2xl font-bold tracking-tight text-volcanic-900 md:text-3xl">
                          {s.title}
                        </h3>
                        <p className="mt-4 max-w-xl text-sm leading-relaxed text-volcanic-900/70 md:text-base">
                          {s.body}
                        </p>
                      </div>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* IMAGE MARQUEE */}
      <section className="relative bg-cream-100 py-10">
        <ImageMarquee
          images={[farm(3), farm(7), farm(9), farm(11), farm(14), farm(16), farm(5)]}
          duration={80}
          height="h-40 md:h-52"
        />
      </section>

      {/* DISTRIBUTION */}
      <section className="relative overflow-hidden border-y border-volcanic-900/15 bg-cream-100 py-24 md:py-32">
        <div className="mx-auto max-w-[1600px] px-6 md:px-10">
          <div className="grid grid-cols-12 gap-8">
            <div className="col-span-12 md:col-span-7">
              <Reveal>
                <span className="eyebrow text-ochre-700">[ Cadence ]</span>
                <h2 className="display-md mt-6 text-volcanic-900">
                  {t.financials.distribution.title}
                </h2>
              </Reveal>
              <Reveal delay={0.15}>
                <p className="mt-10 max-w-xl text-lg leading-relaxed text-volcanic-900/70">
                  {t.financials.distribution.body}
                </p>
              </Reveal>
            </div>

            <div className="col-span-12 md:col-span-5">
              <div className="grid grid-cols-2 gap-px bg-volcanic-900/15">
                {["Q1", "Q2", "Q3", "Q4"].map((q, i) => (
                  <Reveal key={q} delay={i * 0.08}>
                    <div className="flex aspect-square flex-col justify-between bg-cream-50 p-6 transition-colors hover:bg-volcanic-900 hover:text-cream-50">
                      <span className="font-mono text-xs text-current opacity-50">{q}</span>
                      <div>
                        <div className="font-display text-3xl font-bold tracking-tight text-current md:text-4xl">
                          {i === 1 || i === 3 ? "✦" : "·"}
                        </div>
                        <div className="mt-1 text-[0.65rem] uppercase tracking-[0.16em] opacity-60">
                          {i === 1 || i === 3 ? "Distribution" : "Harvest window"}
                        </div>
                      </div>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>

          <Reveal delay={0.4}>
            <div className="mt-16 flex flex-wrap items-center gap-6">
              <Link
                to="/contact"
                className="group inline-flex items-center gap-3 rounded-full bg-volcanic-900 px-7 py-4 text-[0.72rem] uppercase tracking-[0.16em] text-cream-50 transition-all hover:bg-ochre-500 hover:text-volcanic-900"
              >
                {t.nav.invest}
                <ArrowUpRight size={14} />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </PageShell>
  );
}
