import { motion, useScroll, useTransform } from "framer-motion";
import { Link } from "react-router-dom";
import { useRef } from "react";
import { useLanguage } from "@/contexts/LanguageContext";
import { PageShell } from "@/components/PageShell";
import { Reveal, RevealText } from "@/components/Reveal";
import { Marquee } from "@/components/Marquee";
import { ImageMarquee } from "@/components/ImageMarquee";
import {
  MaskedImage,
  ParallaxImage,
  StackedImageCard,
  FloatingImage,
} from "@/components/FarmImage";
import { farm, farmImages } from "@/lib/farmImages";
import { ArrowUpRight, ArrowRight } from "lucide-react";

const EASE = [0.22, 1, 0.36, 1] as const;

export default function Home() {
  const { t } = useLanguage();
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const heroY = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  const stats = [
    { k: t.home.stats.yield, v: t.home.stats.yieldValue, n: t.home.stats.yieldNote },
    { k: t.home.stats.harvests, v: t.home.stats.harvestsValue, n: t.home.stats.harvestsNote },
    { k: t.home.stats.distribution, v: t.home.stats.distributionValue, n: t.home.stats.distributionNote },
    { k: t.home.stats.case, v: t.home.stats.caseValue, n: t.home.stats.caseNote },
  ];

  return (
    <PageShell>
      {/* HERO */}
      <section
        ref={heroRef}
        className="relative min-h-[100svh] overflow-hidden pt-28 md:pt-40"
      >
        <div className="pointer-events-none absolute inset-0 radial-cream" />
        <motion.div
          className="pointer-events-none absolute -right-32 top-40 h-[60vh] w-[60vh] rounded-full blur-3xl"
          style={{
            background:
              "radial-gradient(circle at center, rgba(200,138,43,0.28), rgba(251,248,241,0) 65%)",
          }}
          animate={{ scale: [1, 1.08, 1] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="pointer-events-none absolute -left-20 bottom-20 h-[45vh] w-[45vh] rounded-full blur-3xl"
          style={{
            background:
              "radial-gradient(circle at center, rgba(35,48,25,0.18), rgba(251,248,241,0) 70%)",
          }}
        />

        <div className="pointer-events-none absolute inset-0">
          <div className="mx-auto grid h-full max-w-[1600px] grid-cols-12 gap-0 px-6 md:px-10">
            {Array.from({ length: 12 }).map((_, i) => (
              <div key={i} className="border-l border-volcanic-900/[0.04]" />
            ))}
          </div>
        </div>

        {/* Floating image cards in hero corners */}
        <motion.div
          className="pointer-events-none absolute right-[4%] top-[18%] hidden w-[18vw] max-w-[260px] lg:block"
          initial={{ opacity: 0, y: 60, rotate: 8 }}
          animate={{ opacity: 1, y: 0, rotate: 6 }}
          transition={{ delay: 1.1, duration: 1.4, ease: EASE }}
        >
          <StackedImageCard
            src={farm(3)}
            alt="Farmland in Sumbawa"
            rotate={6}
            delay={1.2}
            index="01 / SBW"
          />
        </motion.div>

        <motion.div
          className="pointer-events-none absolute left-[3%] bottom-[8%] hidden w-[14vw] max-w-[200px] lg:block"
          initial={{ opacity: 0, y: 80, rotate: -10 }}
          animate={{ opacity: 1, y: 0, rotate: -7 }}
          transition={{ delay: 1.4, duration: 1.4, ease: EASE }}
        >
          <StackedImageCard
            src={farm(7)}
            alt="Rice harvest"
            rotate={-7}
            delay={1.5}
            index="02 / SBW"
          />
        </motion.div>

        <motion.div
          style={{ y: heroY, opacity: heroOpacity }}
          className="relative mx-auto max-w-[1600px] px-6 md:px-10"
        >
          {/* top row */}
          <div className="hairline-b mb-12 flex flex-wrap items-baseline justify-between gap-4 pb-4">
            <motion.span
              className="eyebrow text-volcanic-900/60"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1, duration: 0.8, ease: EASE }}
            >
              [{t.home.eyebrow}]
            </motion.span>
            <motion.span
              className="eyebrow text-volcanic-900/60"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.8, ease: EASE }}
            >
              Sumbawa / Indonesia
            </motion.span>
            <motion.span
              className="eyebrow text-volcanic-900/60"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.8, ease: EASE }}
            >
              No. 01 / 04
            </motion.span>
          </div>

          {/* headline */}
          <h1 className="display-xl text-volcanic-900">
            <span className="block">
              <RevealText text={t.home.headline1} delay={0.15} />
            </span>
            <span className="block pl-[8%] text-ochre-500">
              <RevealText text={t.home.headline2} delay={0.35} />
            </span>
            <span className="block">
              <RevealText text={t.home.headline3} delay={0.55} />
              <span className="font-serif-italic ml-6 text-volcanic-900/50 text-[0.45em]">
                <RevealText text={`/ ${t.home.italic}`} delay={0.9} />
              </span>
            </span>
          </h1>

          {/* below headline row */}
          <div className="mt-16 grid grid-cols-12 gap-8">
            <div className="col-span-12 md:col-span-5 md:col-start-1">
              <Reveal delay={0.9}>
                <p className="max-w-md text-base leading-relaxed text-volcanic-900/75">
                  {t.home.intro}
                </p>
              </Reveal>
            </div>

            <div className="col-span-12 flex items-end md:col-span-5 md:col-start-8">
              <Reveal delay={1.05}>
                <div className="flex flex-wrap items-center gap-4">
                  <Link
                    to="/contact"
                    className="group inline-flex items-center gap-3 rounded-full bg-volcanic-900 px-7 py-4 text-[0.72rem] uppercase tracking-[0.16em] text-cream-50 transition-all hover:bg-ochre-500 hover:text-volcanic-900"
                  >
                    {t.home.ctaPrimary}
                    <ArrowUpRight size={14} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </Link>
                  <Link
                    to="/strategy"
                    className="group inline-flex items-center gap-3 px-2 py-4 text-[0.72rem] uppercase tracking-[0.16em] text-volcanic-900"
                  >
                    <span className="link-underline">{t.home.ctaSecondary}</span>
                    <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
                  </Link>
                </div>
              </Reveal>
            </div>
          </div>

          {/* scroll hint */}
          <motion.div
            className="mt-20 flex items-center gap-3 text-[0.68rem] uppercase tracking-[0.22em] text-volcanic-900/50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.4, duration: 1 }}
          >
            <motion.span
              animate={{ y: [0, 6, 0] }}
              transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
            >
              ↓
            </motion.span>
            {t.common.scrollHint}
          </motion.div>
        </motion.div>
      </section>

      {/* FULL-BLEED PARALLAX BANNER */}
      <section className="relative">
        <ParallaxImage
          src={farm(1)}
          alt="Sumbawa farmland"
          className="h-[55vh] w-full md:h-[80vh]"
          amount={120}
        />
        <motion.div
          className="pointer-events-none absolute inset-0 flex items-end"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: "-15% 0px" }}
          transition={{ duration: 1.4, ease: EASE }}
        >
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(to top, rgba(15,26,11,0.55), rgba(15,26,11,0) 55%)",
            }}
          />
          <div className="relative z-10 mx-auto w-full max-w-[1600px] px-6 pb-10 md:px-10 md:pb-16">
            <div className="flex flex-wrap items-end justify-between gap-6 text-cream-50">
              <div className="flex flex-col gap-2">
                <span className="font-mono text-[0.65rem] uppercase tracking-[0.22em] text-cream-50/70">
                  N° 01 / Sumbawa
                </span>
                <span className="font-serif-italic text-2xl md:text-4xl">
                  Where the harvests already happen.
                </span>
              </div>
              <span className="font-mono text-[0.65rem] uppercase tracking-[0.22em] text-cream-50/60">
                08°30'S . 117°25'E
              </span>
            </div>
          </div>
        </motion.div>
      </section>

      {/* STATS STRIP */}
      <section className="relative border-y border-volcanic-900/12 bg-cream-100">
        <div className="mx-auto max-w-[1600px] px-6 md:px-10">
          <div className="grid grid-cols-1 md:grid-cols-4">
            {stats.map((s, i) => (
              <Reveal
                key={i}
                delay={i * 0.08}
                className={`flex flex-col gap-3 py-12 md:py-16 ${
                  i > 0 ? "md:border-l border-volcanic-900/12" : ""
                } ${i > 0 ? "border-t md:border-t-0" : ""} px-0 md:px-8`}
              >
                <span className="eyebrow text-volcanic-900/50">{s.k}</span>
                <span className="font-display text-5xl font-black leading-none tracking-tighter text-volcanic-900 md:text-6xl">
                  {s.v}
                </span>
                <span className="text-xs text-volcanic-900/55">{s.n}</span>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* PILLARS WITH IMAGE */}
      <section className="relative py-24 md:py-40">
        <div className="mx-auto max-w-[1600px] px-6 md:px-10">
          <div className="grid grid-cols-12 gap-8">
            <div className="col-span-12 md:col-span-5">
              <Reveal>
                <span className="eyebrow text-ochre-700">[ 01. Why farmland ]</span>
                <h2 className="display-md mt-6 text-volcanic-900">
                  {t.home.pillars.title}
                </h2>
                <p className="mt-8 max-w-md text-base leading-relaxed text-volcanic-900/70">
                  {t.home.pillars.subtitle}
                </p>
              </Reveal>

              <div className="mt-12 hidden md:block">
                <MaskedImage
                  src={farm(5)}
                  alt="Rice paddy in Sumbawa"
                  className="aspect-[4/5] max-w-[420px]"
                  caption="Owned land, NTB"
                />
              </div>
            </div>

            <div className="col-span-12 md:col-span-6 md:col-start-7">
              <div className="divide-y divide-volcanic-900/15 border-y border-volcanic-900/15">
                {t.home.pillars.items.map((p, i) => (
                  <Reveal key={i} delay={i * 0.08}>
                    <div className="group flex items-start gap-6 py-8 transition-colors hover:bg-cream-100">
                      <span className="font-mono text-xs text-volcanic-900/40">
                        {p.n}
                      </span>
                      <div className="flex-1">
                        <h3 className="font-display text-xl font-bold tracking-tight text-volcanic-900">
                          {p.title}
                        </h3>
                        <p className="mt-3 text-sm leading-relaxed text-volcanic-900/65">
                          {p.body}
                        </p>
                      </div>
                      <motion.span
                        className="mt-1 text-ochre-500 opacity-0 transition-opacity group-hover:opacity-100"
                        aria-hidden
                      >
                        →
                      </motion.span>
                    </div>
                  </Reveal>
                ))}
              </div>

              <div className="mt-10 grid grid-cols-2 gap-4">
                <FloatingImage
                  src={farm(9)}
                  alt="Crop close-up"
                  className="aspect-[4/5]"
                  delay={0.2}
                />
                <FloatingImage
                  src={farm(12)}
                  alt="Field at golden hour"
                  className="mt-12 aspect-[4/5]"
                  delay={0.4}
                  amplitude={12}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* IMAGE MARQUEE */}
      <section className="relative bg-cream-100 py-12">
        <ImageMarquee
          images={[farm(2), farm(4), farm(6), farm(8), farm(10), farm(13), farm(15)]}
          duration={70}
          height="h-48 md:h-64"
        />
      </section>

      {/* TEXT MARQUEE */}
      <Marquee items={t.home.marquee} />

      {/* PROOF */}
      <section className="relative overflow-hidden bg-volcanic-900 py-24 text-cream-50 md:py-40">
        <div className="pointer-events-none absolute -right-40 top-0 h-[60vh] w-[60vh] rounded-full blur-3xl"
          style={{
            background:
              "radial-gradient(circle at center, rgba(200,138,43,0.25), rgba(15,26,11,0) 60%)",
          }}
        />
        <div className="relative mx-auto max-w-[1600px] px-6 md:px-10">
          <div className="grid grid-cols-12 gap-8">
            <div className="col-span-12 md:col-span-4">
              <span className="eyebrow text-ochre-300">[ 02. Proof ]</span>
            </div>
            <div className="col-span-12 md:col-span-8">
              <Reveal>
                <h2 className="display-lg text-cream-50">
                  {t.home.proof.title.split(" ").slice(0, -1).join(" ")}{" "}
                  <span className="font-serif-italic text-ochre-300">
                    {t.home.proof.title.split(" ").slice(-1)}
                  </span>
                </h2>
              </Reveal>
              <Reveal delay={0.15}>
                <p className="mt-10 max-w-2xl text-lg leading-relaxed text-cream-50/75">
                  {t.home.proof.body}
                </p>
              </Reveal>
              <Reveal delay={0.3}>
                <div className="mt-12 flex flex-wrap items-center gap-6">
                  <Link
                    to="/financials"
                    className="group inline-flex items-center gap-3 rounded-full bg-ochre-500 px-7 py-4 text-[0.72rem] uppercase tracking-[0.16em] text-volcanic-900 transition-all hover:bg-cream-50"
                  >
                    {t.nav.financials}
                    <ArrowUpRight size={14} />
                  </Link>
                  <Link
                    to="/strategy"
                    className="group inline-flex items-center gap-3 border border-cream-50/25 px-7 py-4 text-[0.72rem] uppercase tracking-[0.16em] text-cream-50 transition-all hover:border-cream-50 hover:bg-cream-50 hover:text-volcanic-900"
                  >
                    {t.nav.strategy}
                    <ArrowRight size={14} />
                  </Link>
                </div>
              </Reveal>
            </div>
          </div>

          {/* Photo collage */}
          <div className="mt-24 grid grid-cols-12 gap-4 md:gap-6">
            <MaskedImage
              src={farmImages[0]}
              alt="Farm view"
              className="col-span-12 aspect-[16/10] md:col-span-7"
            />
            <MaskedImage
              src={farmImages[10]}
              alt="Crops"
              className="col-span-6 aspect-[3/4] md:col-span-5"
              delay={0.15}
            />
            <MaskedImage
              src={farmImages[13]}
              alt="Workers"
              className="col-span-6 aspect-[4/5] md:col-span-3"
              delay={0.3}
            />
            <MaskedImage
              src={farmImages[14]}
              alt="Land"
              className="col-span-6 aspect-[4/5] md:col-span-4"
              delay={0.45}
            />
            <MaskedImage
              src={farmImages[15]}
              alt="Equipment"
              className="col-span-12 aspect-[16/9] md:col-span-5"
              delay={0.6}
            />
          </div>
        </div>
      </section>
    </PageShell>
  );
}
