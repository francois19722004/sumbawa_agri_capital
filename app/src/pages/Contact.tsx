import { useState, type FormEvent } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useLanguage } from "@/contexts/LanguageContext";
import { PageShell } from "@/components/PageShell";
import { Reveal, RevealText } from "@/components/Reveal";
import { StackedImageCard, ParallaxImage } from "@/components/FarmImage";
import { farm } from "@/lib/farmImages";
import { Check } from "lucide-react";

const EASE = [0.22, 1, 0.36, 1] as const;

export default function Contact() {
  const { t } = useLanguage();
  const [sent, setSent] = useState(false);

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <PageShell>
      <section className="relative overflow-hidden pt-36 md:pt-48">
        <div className="pointer-events-none absolute inset-0 radial-cream" />
        <motion.div
          className="pointer-events-none absolute -right-40 top-40 h-[60vh] w-[60vh] rounded-full blur-3xl"
          style={{
            background:
              "radial-gradient(circle at center, rgba(200,138,43,0.22), rgba(251,248,241,0) 65%)",
          }}
          animate={{ scale: [1, 1.08, 1] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        />

        <div className="relative mx-auto max-w-[1600px] px-6 md:px-10">
          <div className="hairline-b mb-12 flex items-baseline justify-between pb-4">
            <span className="eyebrow text-volcanic-900/55">[ {t.contact.eyebrow} ]</span>
            <span className="eyebrow text-volcanic-900/55">05 / 05</span>
          </div>

          <div className="grid grid-cols-12 gap-8 pb-24">
            <div className="col-span-12 md:col-span-6">
              <h1 className="display-xl text-volcanic-900">
                <span className="block">
                  <RevealText text={t.contact.title1} />
                </span>
                <span className="block font-serif-italic text-ochre-500">
                  <RevealText text={t.contact.title2} delay={0.25} />
                </span>
              </h1>

              <Reveal delay={0.4}>
                <p className="mt-10 max-w-md text-lg leading-relaxed text-volcanic-900/75">
                  {t.contact.intro}
                </p>
              </Reveal>

              <Reveal delay={0.55}>
                <div className="mt-16 flex flex-col gap-2">
                  <div className="eyebrow text-volcanic-900/50">Located</div>
                  <p className="text-sm text-volcanic-900/80">
                    Sumbawa, Nusa Tenggara Barat, Indonesia
                  </p>
                  <p className="mt-1 font-mono text-xs text-volcanic-900/50">
                    08°30'S . 117°25'E
                  </p>
                </div>
              </Reveal>

              <Reveal delay={0.7}>
                <div className="mt-10 flex flex-col gap-2">
                  <div className="eyebrow text-volcanic-900/50">Direct</div>
                  <a
                    href="mailto:invest@sumbawaagri.capital"
                    className="link-underline font-display text-xl font-bold tracking-tight text-volcanic-900"
                  >
                    invest@sumbawaagri.capital
                  </a>
                </div>
              </Reveal>

              <div className="mt-14 hidden md:block">
                <StackedImageCard
                  src={farm(10)}
                  alt="Sumbawa farmland"
                  rotate={-3}
                  className="max-w-[280px]"
                  index="03 / SBW"
                />
              </div>
            </div>

            <div className="col-span-12 md:col-span-5 md:col-start-8">
              <Reveal delay={0.4}>
                <div className="relative rounded-sm border border-volcanic-900/15 bg-cream-50/80 p-8 backdrop-blur-sm md:p-10">
                  <AnimatePresence mode="wait">
                    {!sent ? (
                      <motion.form
                        key="form"
                        onSubmit={onSubmit}
                        className="flex flex-col gap-6"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0, y: -12 }}
                        transition={{ duration: 0.5, ease: EASE }}
                      >
                        <Field label={t.contact.name} id="name" required />
                        <Field label={t.contact.email} id="email" type="email" required />
                        <Field label={t.contact.entity} id="entity" />
                        <SelectField
                          label={t.contact.ticket}
                          id="ticket"
                          options={[
                            "< 100k EUR",
                            "100k to 500k EUR",
                            "500k to 2M EUR",
                            "2M+ EUR",
                          ]}
                        />
                        <Field label={t.contact.message} id="message" textarea />

                        <button
                          type="submit"
                          className="group mt-4 inline-flex items-center justify-center gap-3 rounded-full bg-volcanic-900 px-7 py-4 text-[0.72rem] uppercase tracking-[0.18em] text-cream-50 transition-all hover:bg-ochre-500 hover:text-volcanic-900"
                        >
                          {t.contact.send}
                          <span className="transition-transform group-hover:translate-x-1">→</span>
                        </button>
                        <p className="mt-2 text-center text-xs text-volcanic-900/50">
                          {t.contact.assurance}
                        </p>
                      </motion.form>
                    ) : (
                      <motion.div
                        key="success"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.6, ease: EASE }}
                        className="flex min-h-[420px] flex-col items-center justify-center gap-5 text-center"
                      >
                        <div className="flex h-14 w-14 items-center justify-center rounded-full bg-volcanic-900 text-ochre-300">
                          <Check size={22} />
                        </div>
                        <h3 className="font-display text-2xl font-bold tracking-tight text-volcanic-900">
                          {t.contact.success}
                        </h3>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* CLOSING IMAGE */}
      <section className="relative">
        <ParallaxImage
          src={farm(12)}
          alt="Sumbawa horizon"
          className="h-[40vh] w-full md:h-[55vh]"
          amount={80}
        />
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "linear-gradient(to bottom, rgba(15,26,11,0.4), rgba(15,26,11,0.1) 40%, rgba(15,26,11,0.5))",
          }}
        />
        <div className="absolute inset-0 mx-auto flex max-w-[1600px] items-center justify-center px-6 text-center md:px-10">
          <motion.span
            className="font-serif-italic text-3xl text-cream-50 md:text-5xl"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          >
            Soil that already pays.
          </motion.span>
        </div>
      </section>
    </PageShell>
  );
}

function Field({
  label,
  id,
  type = "text",
  textarea = false,
  required = false,
}: {
  label: string;
  id: string;
  type?: string;
  textarea?: boolean;
  required?: boolean;
}) {
  return (
    <label htmlFor={id} className="flex flex-col gap-2">
      <span className="text-[0.65rem] uppercase tracking-[0.2em] text-volcanic-900/55">
        {label}
      </span>
      {textarea ? (
        <textarea
          id={id}
          name={id}
          rows={3}
          className="border-b border-volcanic-900/20 bg-transparent py-2 text-sm text-volcanic-900 placeholder:text-volcanic-900/30 focus:border-volcanic-900 focus:outline-none"
        />
      ) : (
        <input
          id={id}
          name={id}
          type={type}
          required={required}
          className="border-b border-volcanic-900/20 bg-transparent py-2 text-sm text-volcanic-900 placeholder:text-volcanic-900/30 focus:border-volcanic-900 focus:outline-none"
        />
      )}
    </label>
  );
}

function SelectField({
  label,
  id,
  options,
}: {
  label: string;
  id: string;
  options: string[];
}) {
  return (
    <label htmlFor={id} className="flex flex-col gap-2">
      <span className="text-[0.65rem] uppercase tracking-[0.2em] text-volcanic-900/55">
        {label}
      </span>
      <select
        id={id}
        name={id}
        className="border-b border-volcanic-900/20 bg-transparent py-2 text-sm text-volcanic-900 focus:border-volcanic-900 focus:outline-none"
      >
        <option value="">...</option>
        {options.map((o) => (
          <option key={o} value={o}>
            {o}
          </option>
        ))}
      </select>
    </label>
  );
}
