import { motion } from "framer-motion";
import { useLanguage } from "@/contexts/LanguageContext";
import { PageShell } from "@/components/PageShell";
import { Reveal, RevealText } from "@/components/Reveal";
import { ParallaxImage, MaskedImage, StackedImageCard } from "@/components/FarmImage";
import { farm } from "@/lib/farmImages";

const EASE = [0.22, 1, 0.36, 1] as const;

export default function Opportunity() {
  const { t } = useLanguage();

  return (
    <PageShell>
      <section className="relative overflow-hidden pt-36 md:pt-48">
        <div className="pointer-events-none absolute inset-0 radial-cream" />
        <div className="relative mx-auto max-w-[1600px] px-6 md:px-10">
          <div className="hairline-b mb-12 flex items-baseline justify-between pb-4">
            <span className="eyebrow text-volcanic-900/55">[ {t.opportunity.eyebrow} ]</span>
            <span className="eyebrow text-volcanic-900/55">03 / 05</span>
          </div>

          <h1 className="display-xl text-volcanic-900">
            <span className="block">
              <RevealText text={t.opportunity.title1} />
            </span>
            <span className="block pl-[6%]">
              <RevealText text={t.opportunity.title2} delay={0.25} />
              <span className="font-serif-italic text-ochre-500">.</span>
            </span>
          </h1>

          <div className="mt-16 grid grid-cols-12 gap-10 pb-20">
            <div className="col-span-12 md:col-span-7">
              <Reveal delay={0.4}>
                <p className="max-w-2xl text-lg leading-relaxed text-volcanic-900/75">
                  {t.opportunity.intro}
                </p>
              </Reveal>
            </div>
            <div className="col-span-12 md:col-span-5">
              <div className="hidden md:block">
                <StackedImageCard
                  src={farm(6)}
                  alt="Indonesian farmland"
                  rotate={3}
                  className="ml-auto max-w-[320px]"
                  index="MARKET / 01"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FULL-BLEED IMAGE */}
      <section className="relative">
        <ParallaxImage
          src={farm(4)}
          alt="Indonesian agriculture"
          className="h-[45vh] w-full md:h-[60vh]"
          amount={90}
        />
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "linear-gradient(to bottom, rgba(15,26,11,0.25), rgba(15,26,11,0) 40%, rgba(15,26,11,0.55))",
          }}
        />
        <div className="absolute inset-x-0 bottom-0 mx-auto flex max-w-[1600px] items-end justify-between px-6 pb-8 text-cream-50 md:px-10 md:pb-12">
          <span className="font-mono text-[0.65rem] uppercase tracking-[0.22em]">
            Smallholder fields, NTB
          </span>
          <span className="font-serif-italic text-xl md:text-2xl">
            A market waiting to consolidate.
          </span>
        </div>
      </section>

      {/* POINTS */}
      <section className="relative bg-cream-100 py-24 md:py-36">
        <div className="mx-auto max-w-[1600px] px-6 md:px-10">
          <div className="grid grid-cols-12 gap-8">
            <div className="col-span-12 md:col-span-3">
              <Reveal>
                <span className="eyebrow text-ochre-700">[ Market ]</span>
                <p className="mt-6 font-serif-italic text-xl leading-snug text-volcanic-900/70">
                  Four structural forces shaping Indonesian agriculture.
                </p>
              </Reveal>
            </div>
            <div className="col-span-12 md:col-span-9">
              <div className="divide-y divide-volcanic-900/15 border-y border-volcanic-900/15">
                {t.opportunity.points.map((p, i) => (
                  <Reveal key={i} delay={i * 0.08}>
                    <div className="grid grid-cols-12 gap-4 py-10">
                      <div className="col-span-12 md:col-span-4">
                        <div className="flex items-baseline gap-4">
                          <span className="font-mono text-xs text-volcanic-900/40">{p.n}</span>
                          <h3 className="font-display text-2xl font-bold leading-tight tracking-tight text-volcanic-900 md:text-3xl">
                            {p.title}
                          </h3>
                        </div>
                      </div>
                      <div className="col-span-12 md:col-span-8">
                        <p className="text-sm leading-relaxed text-volcanic-900/70 md:text-base">
                          {p.body}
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

      {/* WHY US */}
      <section className="relative overflow-hidden py-24 md:py-40">
        <div className="mx-auto max-w-[1600px] px-6 md:px-10">
          <div className="grid grid-cols-12 gap-8">
            <div className="col-span-12 md:col-span-5">
              <Reveal>
                <span className="eyebrow text-ochre-700">
                  [ {t.opportunity.whyUs.eyebrow} ]
                </span>
                <h2 className="display-md mt-6 text-volcanic-900">
                  {t.opportunity.whyUs.title}
                </h2>
                <p className="mt-8 max-w-md text-base leading-relaxed text-volcanic-900/70">
                  {t.opportunity.whyUs.body}
                </p>
              </Reveal>

              <div className="mt-12 hidden md:block">
                <MaskedImage
                  src={farm(13)}
                  alt="Field operations"
                  className="aspect-[5/6] max-w-[380px]"
                  caption="Local execution, NTB"
                />
              </div>
            </div>

            <div className="col-span-12 md:col-span-7">
              <div className="grid grid-cols-1 gap-px bg-volcanic-900/15 sm:grid-cols-2">
                {t.opportunity.whyUs.points.map((p, i) => (
                  <Reveal key={i} delay={i * 0.08}>
                    <div className="group flex h-full min-h-[220px] flex-col justify-between bg-cream-50 p-8 transition-all hover:bg-volcanic-900 hover:text-cream-50">
                      <span className="text-ochre-500 transition-colors group-hover:text-ochre-300">
                        ✦
                      </span>
                      <div>
                        <h4 className="font-display text-xl font-bold tracking-tight">
                          {p.title}
                        </h4>
                        <p className="mt-3 text-sm leading-relaxed opacity-70">
                          {p.body}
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

      {/* BIG NUMBER BREAK */}
      <section className="relative overflow-hidden border-y border-volcanic-900/15 bg-cream-100 py-20">
        <motion.div
          className="pointer-events-none absolute inset-0 flex items-center justify-center font-display text-[22vw] font-black leading-none text-volcanic-900/[0.05]"
          initial={{ x: -100 }}
          whileInView={{ x: 0 }}
          transition={{ duration: 1.6, ease: EASE }}
          viewport={{ once: true }}
        >
          INDONESIA
        </motion.div>
        <div className="relative mx-auto flex max-w-[1600px] flex-col items-center gap-6 px-6 text-center md:px-10">
          <Reveal>
            <div className="font-mono text-xs uppercase tracking-[0.22em] text-volcanic-900/50">
              4th largest population on earth
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="font-display text-5xl font-black tracking-tight text-volcanic-900 md:text-7xl">
              278 M+
              <span className="font-serif-italic text-ochre-500">.</span>
            </div>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="max-w-md text-sm text-volcanic-900/65">
              A resilient domestic market for rice and corn that does not depend on export cycles.
            </p>
          </Reveal>
        </div>
      </section>
    </PageShell>
  );
}
