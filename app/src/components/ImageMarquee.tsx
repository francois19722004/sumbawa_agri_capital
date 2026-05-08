import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

export function ImageMarquee({
  images,
  className,
  reverse = false,
  duration = 60,
  height = "h-44 md:h-56",
}: {
  images: string[];
  className?: string;
  reverse?: boolean;
  duration?: number;
  height?: string;
}) {
  const loop = [...images, ...images];
  return (
    <div className={cn("relative w-full overflow-hidden", className)}>
      <motion.div
        className="flex w-max gap-4"
        animate={{ x: reverse ? ["-50%", "0%"] : ["0%", "-50%"] }}
        transition={{ duration, ease: "linear", repeat: Infinity }}
      >
        {loop.map((src, i) => (
          <div
            key={i}
            className={cn(
              "relative aspect-[4/3] shrink-0 overflow-hidden bg-volcanic-900/10",
              height,
            )}
            style={{ width: "auto" }}
          >
            <img
              src={src}
              alt=""
              loading="lazy"
              className="h-full w-auto object-cover"
            />
          </div>
        ))}
      </motion.div>
    </div>
  );
}
