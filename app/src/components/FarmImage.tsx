import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { cn } from "@/lib/utils";

const EASE = [0.22, 1, 0.36, 1] as const;

/**
 * MaskedImage. Reveals via a clip-path that wipes from bottom to top.
 */
export function MaskedImage({
  src,
  alt,
  className,
  delay = 0,
  caption,
  rotate = 0,
}: {
  src: string;
  alt: string;
  className?: string;
  delay?: number;
  caption?: string;
  rotate?: number;
}) {
  return (
    <motion.figure
      className={cn("relative", className)}
      initial={{ rotate }}
      whileInView={{ rotate }}
      viewport={{ once: true }}
    >
      <motion.div
        className="relative h-full w-full overflow-hidden"
        initial={{ clipPath: "inset(100% 0 0 0)" }}
        whileInView={{ clipPath: "inset(0% 0 0 0)" }}
        viewport={{ once: true, margin: "-10% 0px" }}
        transition={{ duration: 1.2, delay, ease: EASE }}
      >
        <motion.img
          src={src}
          alt={alt}
          loading="lazy"
          className="h-full w-full object-cover"
          initial={{ scale: 1.25 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true, margin: "-10% 0px" }}
          transition={{ duration: 1.6, delay, ease: EASE }}
        />
      </motion.div>
      {caption && (
        <figcaption className="mt-3 flex items-baseline gap-3 text-[0.65rem] uppercase tracking-[0.18em] opacity-60">
          <span className="font-mono">[ ]</span>
          {caption}
        </figcaption>
      )}
    </motion.figure>
  );
}

/**
 * ParallaxImage. Translates as the user scrolls, creating depth.
 */
export function ParallaxImage({
  src,
  alt,
  className,
  amount = 80,
  scaleOnLoad = true,
}: {
  src: string;
  alt: string;
  className?: string;
  amount?: number;
  scaleOnLoad?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [amount, -amount]);

  return (
    <div ref={ref} className={cn("relative overflow-hidden", className)}>
      <motion.img
        src={src}
        alt={alt}
        loading="lazy"
        className="absolute inset-0 h-[125%] w-full object-cover"
        style={{ y, top: "-12%" }}
        initial={scaleOnLoad ? { scale: 1.15 } : undefined}
        whileInView={scaleOnLoad ? { scale: 1 } : undefined}
        viewport={{ once: true, margin: "-10% 0px" }}
        transition={{ duration: 1.6, ease: EASE }}
      />
    </div>
  );
}

/**
 * FloatingImage. Hovers in place with a subtle drift loop.
 */
export function FloatingImage({
  src,
  alt,
  className,
  delay = 0,
  amplitude = 8,
}: {
  src: string;
  alt: string;
  className?: string;
  delay?: number;
  amplitude?: number;
}) {
  return (
    <motion.div
      className={cn("relative overflow-hidden", className)}
      initial={{ opacity: 0, y: 40, scale: 0.94 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: "-10% 0px" }}
      transition={{ duration: 1.1, delay, ease: EASE }}
    >
      <motion.img
        src={src}
        alt={alt}
        loading="lazy"
        className="h-full w-full object-cover"
        animate={{ y: [-amplitude / 2, amplitude / 2, -amplitude / 2] }}
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
      />
    </motion.div>
  );
}

/**
 * StackedImageCard. Polaroid-like with rotation and shadow.
 */
export function StackedImageCard({
  src,
  alt,
  className,
  delay = 0,
  rotate = -3,
  index,
}: {
  src: string;
  alt: string;
  className?: string;
  delay?: number;
  rotate?: number;
  index?: string;
}) {
  return (
    <motion.figure
      className={cn(
        "group relative bg-cream-50 p-3 shadow-[0_30px_60px_-20px_rgba(15,26,11,0.35)]",
        className,
      )}
      initial={{ opacity: 0, y: 60, rotate: rotate * 1.6 }}
      whileInView={{ opacity: 1, y: 0, rotate }}
      viewport={{ once: true, margin: "-10% 0px" }}
      transition={{ duration: 1.1, delay, ease: EASE }}
      whileHover={{ rotate: 0, scale: 1.02 }}
    >
      <div className="relative aspect-[4/5] w-full overflow-hidden">
        <motion.img
          src={src}
          alt={alt}
          loading="lazy"
          className="h-full w-full object-cover"
          initial={{ scale: 1.2 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true, margin: "-10% 0px" }}
          transition={{ duration: 1.4, delay, ease: EASE }}
        />
      </div>
      {index && (
        <figcaption className="mt-3 flex items-baseline justify-between text-[0.6rem] uppercase tracking-[0.18em] text-volcanic-900/55">
          <span className="font-mono">{index}</span>
          <span>Sumbawa</span>
        </figcaption>
      )}
    </motion.figure>
  );
}
