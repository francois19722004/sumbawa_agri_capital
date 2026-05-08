import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { useLanguage } from "@/contexts/LanguageContext";
import { PageShell } from "@/components/PageShell";
import { Reveal, RevealText } from "@/components/Reveal";
import { ArrowUpRight } from "lucide-react";
import { MaskedImage, ParallaxImage, FloatingImage } from "@/components/FarmImage";
import { ImageMarquee } from "@/components/ImageMarquee";
import { farm } from "@/lib/farmImages";

const EASE = [0.22, 1, 0.36, 1] as const;

export default function Strategy() {
  const { t } = useLanguage();

  return (
    <PageShell>
      {/* HERO */}
      <section className="relative overflow-hidden pt-36 md:pt-48">
        <div className="pointer-events-none absolute inset-0 radial-cream" />
        <div className="relative mx-auto max-w-[1600px] px-6 md:px-10">
          <div className="hairline-b mb-12 flex items-baseline justify-between pb-4">
            <span className="eyebrow text-volcanic-900/55">[ {t.strategy.eyebrow} ]</span>
            <span className="eyebrow text-volcanic-900/55">02 / 05</span>
          </div>

          <h1 className="display-xl text-volcanic-900">
            <span className="block">
              <RevealText text={t.strategy.title1} />
            </span>
            <span className="block pl-[6%] font-serif-italic text-ochre-500">
              <RevealText text={t.strategy.title2} delay={0.25} />
            </span>
          </h1>

          <div className="mt-16 grid grid-cols-12 gap-8 pb-20">
            <div className="col-span-12 md:col-span-5 md:col-start-7">
              <Reveal delay={0.4}>
                <p className="text-lg leading-relaxed text-volcanic-900/75">
                  {t.strategy.intro}
                </p>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* FULL-BLEED INTRO IMAGE */}
      <section className="relative">
        <ParallaxImage
          src={farm(2)}
          alt="Sumbawa farmland"
          className="h-[50vh] w-full md:h-[70vh]"
          amount={100}
        />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 mx-auto flex max-w-[1600px] items-end justify-between px-6 pb-8 text-cream-50 md:px-10 md:pb-12">
          <div
            className="absolute inset-x-0 bottom-0 h-1/2"
            style={{
              background:
                "linear-gradient(to top, rgba(15,26,11,0.6), rgba(15,26,11,0))",
            }}
          />
          <span className="relative font-mono text-[0.65rem] uppercase tracking-[0.22em]">
            Owned land. NTB province.
          </span>
          <span className="relative font-serif-italic text-xl md:text-2xl">
            Four levers, one platform.
          </span>
        </div>
      </section>

      {/* FOUR PILLARS WITH IMAGES */}
      <section className="relative bg-cream-100 py-24 md:py-36">
        <div className="mx-auto max-w-[1600px] px-6 md:px-10">
          <div className="grid grid-cols-1 gap-px bg-volcanic-900/15 md:grid-cols-2">
            {t.strategy.pillars.map((p, i) => {
              const imgSrc = farm(3 + i * 2);
              return (
                <Reveal key={i} delay={i * 0.08}>
                  <div className="group relative flex h-full flex-col gap-8 overflow-hidden bg-cream-100 p-10 transition-colors hover:bg-cream-50 md:p-14">
                    <motion.div
                      className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-700 group-hover:opacity-100"
                      style={{
                        backgroundImage: `url(${imgSrc})`,
                        backgroundSize: "cover",
                        backgroundPosition: "center",
                      }}
                    />
                    <div className="pointer-events-none absolute inset-0 bg-volcanic-900/0 transition-colors duration-700 group-hover:bg-volcanic-900/75" />

                    <div className="relative z-10 flex flex-col gap-8 transition-colors duration-500 group-hover:text-cream-50">
                      <div className="flex items-baseline justify-between">
                        <span className="font-mono text-xs opacity-50">{p.n}</span>
                        <motion.span
                          className="text-ochre-500 transition-colors group-hover:text-ochre-300"
                          initial={{ opacity: 0, x: -10 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          transition={{ duration: 0.6, ease: EASE }}
                          viewport={{ once: true }}
                        >
                          ✦
                        </motion.span>
                      </div>
                      <h3 className="font-display text-2xl font-bold leading-tight tracking-tight md:text-3xl">
                        {p.name}
                      </h3>
                      <p className="text-sm leading-relaxed opacity-75 md:text-base">
                        {p.body}
                      </p>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* CROPS */}
      <section className="relative overflow-hidden py-24 md:py-40">
        <div className="mx-auto max-w-[1600px] px-6 md:px-10">
          <div className="grid grid-cols-12 gap-8">
            <div className="col-span-12 md:col-span-5">
              <Reveal>
                <span className="eyebrow text-ochre-700">[ 03. Crop calendar ]</span>
                <h2 className="display-md mt-6 text-volcanic-900">
                  {t.strategy.crops.title}
                </h2>
                <p className="mt-8 max-w-md text-base leading-relaxed text-volcanic-900/70">
                  {t.strategy.crops.body}
                </p>
              </Reveal>

              <div className="mt-12 hidden md:block">
                <FloatingImage
                  src={farm(11)}
                  alt="Crop close-up"
                  className="aspect-[5/6] max-w-[380px]"
                  amplitude={10}
                />
              </div>
            </div>

            <div className="col-span-12 md:col-span-7">
              <div className="space-y-0 border-t border-volcanic-900/15">
                {t.strategy.crops.items.map((c, i) => (
                  <Reveal key={i} delay={i * 0.1}>
                    <div className="group grid grid-cols-12 items-center gap-4 border-b border-volcanic-900/15 py-10 transition-colors hover:bg-cream-100">
                      <div className="col-span-1 font-mono text-xs text-volcanic-900/40">
                        0{i + 1}
                      </div>
                      <div className="col-span-11 md:col-span-3">
                        <h4 className="font-display text-2xl font-bold leading-none tracking-tight text-volcanic-900 md:text-3xl">
                          {c.name}
                        </h4>
                        <div className="mt-2 text-[0.7rem] uppercase tracking-[0.16em] text-ochre-700">
                          {c.role}
                        </div>
                      </div>
                      <div className="col-span-7 hidden md:block md:col-span-3">
                        <motion.div
                          className="relative aspect-[4/3] overflow-hidden"
                          initial={{ clipPath: "inset(0 100% 0 0)" }}
                          whileInView={{ clipPath: "inset(0 0% 0 0)" }}
                          viewport={{ once: true, margin: "-10% 0px" }}
                          transition={{ duration: 1.1, delay: i * 0.1 + 0.1, ease: EASE }}
                        >
                          <motion.img
                            src={farm(8 + i * 2)}
                            alt={c.name}
                            loading="lazy"
                            className="h-full w-full object-cover"
                            initial={{ scale: 1.2 }}
                            whileInView={{ scale: 1 }}
                            viewport={{ once: true, margin: "-10% 0px" }}
                            transition={{ duration: 1.6, delay: i * 0.1, ease: EASE }}
                          />
                        </motion.div>
                      </div>
                      <div className="col-span-12 md:col-span-5">
                        <p className="text-sm leading-relaxed text-volcanic-900/70">
                          {c.detail}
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
          images={[farm(14), farm(16), farm(1), farm(13), farm(7), farm(5), farm(11)]}
          duration={75}
          reverse
          height="h-44 md:h-56"
        />
      </section>

      {/* SILO */}
      <section className="relative overflow-hidden bg-volcanic-900 py-24 text-cream-50 md:py-40">
        <div className="pointer-events-none absolute -left-40 top-20 h-[50vh] w-[50vh] rounded-full blur-3xl"
          style={{
            background:
              "radial-gradient(circle at center, rgba(200,138,43,0.25), rgba(15,26,11,0) 65%)",
          }}
        />
        <motion.div
          className="pointer-events-none absolute right-10 bottom-10 font-display text-[20vw] font-black leading-none text-cream-50/[0.03]"
          initial={{ x: 100, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          transition={{ duration: 1.4, ease: EASE }}
          viewport={{ once: true }}
        >
          SILO
        </motion.div>

        <div className="relative mx-auto max-w-[1600px] px-6 md:px-10">
          <div className="grid grid-cols-12 gap-8">
            <div className="col-span-12 md:col-span-6">
              <Reveal>
                <span className="eyebrow text-ochre-300">[ 04. Silo strategy ]</span>
                <h2 className="display-lg mt-8 text-cream-50">
                  {t.strategy.silo.title}
                </h2>
                <p className="mt-10 max-w-lg text-lg leading-relaxed text-cream-50/75">
                  {t.strategy.silo.body}
                </p>
              </Reveal>

              <div className="mt-14">
                <MaskedImage
                  src={farm(17)}
                  alt="Storage and trading"
                  className="aspect-[16/10] max-w-[480px]"
                  caption="Storage. Timing. Margin."
                />
              </div>
            </div>

            <div className="col-span-12 md:col-span-5 md:col-start-8">
              <div className="mt-0 divide-y divide-cream-50/15 border-y border-cream-50/15">
                {t.strategy.silo.bullets.map((b, i) => (
                  <Reveal key={i} delay={i * 0.08}>
                    <div className="flex items-baseline justify-between py-6">
                      <span className="text-[0.72rem] uppercase tracking-[0.16em] text-cream-50/55">
                        {b.k}
                      </span>
                      <span className="font-display text-xl font-bold tracking-tight text-ochre-300 md:text-2xl">
                        {b.v}
                      </span>
                    </div>
                  </Reveal>
                ))}
              </div>

              <Reveal delay={0.5}>
                <Link
                  to="/financials"
                  className="mt-10 inline-flex items-center gap-3 rounded-full bg-ochre-500 px-7 py-4 text-[0.72rem] uppercase tracking-[0.16em] text-volcanic-900 transition-all hover:bg-cream-50"
                >
                  {t.nav.financials}
                  <ArrowUpRight size={14} />
                </Link>
              </Reveal>
            </div>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
