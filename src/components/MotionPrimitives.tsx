import { useState, type ReactNode } from "react";
import { motion } from "framer-motion";
import { Dumbbell } from "lucide-react";

interface FadeUpProps {
  children: ReactNode;
  className?: string;
  delay?: number;
}

export function FadeUp({ children, className = "", delay = 0 }: FadeUpProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.16 }}
      transition={{
        duration: 0.75,
        delay,
        ease: [0.16, 1, 0.3, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface SparkleSpec {
  top: string;
  left: string;
  size: number;
  dur: string;
  delay: string;
  cross?: boolean;
}

const HERO_SPARKLES: SparkleSpec[] = [
  { top: "14%", left: "6%", size: 3, dur: "4.6s", delay: "0s", cross: true },
  { top: "28%", left: "18%", size: 2, dur: "5.2s", delay: "1.1s" },
  { top: "8%", left: "34%", size: 2, dur: "4.2s", delay: "0.6s" },
  { top: "44%", left: "48%", size: 3, dur: "5.8s", delay: "1.9s", cross: true },
  { top: "22%", left: "62%", size: 2, dur: "4.9s", delay: "0.3s" },
  { top: "62%", left: "26%", size: 2, dur: "5.4s", delay: "2.2s" },
  { top: "74%", left: "10%", size: 2, dur: "4.5s", delay: "1.4s" },
  { top: "68%", left: "72%", size: 3, dur: "5.1s", delay: "0.8s", cross: true },
  { top: "36%", left: "86%", size: 2, dur: "4.7s", delay: "1.7s" },
  { top: "12%", left: "79%", size: 2, dur: "5.6s", delay: "2.5s" },
  { top: "84%", left: "54%", size: 2, dur: "4.4s", delay: "0.4s" },
  { top: "50%", left: "92%", size: 2, dur: "5.3s", delay: "1.3s" },
];

const PLAN_SPARKLES: SparkleSpec[] = [
  { top: "7%", left: "8%", size: 2, dur: "4.8s", delay: "0.2s" },
  { top: "12%", left: "88%", size: 3, dur: "5.4s", delay: "1.0s", cross: true },
  { top: "32%", left: "94%", size: 2, dur: "4.6s", delay: "1.8s" },
  { top: "58%", left: "4%", size: 2, dur: "5.2s", delay: "0.7s" },
  { top: "84%", left: "14%", size: 3, dur: "4.9s", delay: "2.1s", cross: true },
  { top: "90%", left: "86%", size: 2, dur: "5.5s", delay: "1.4s" },
];

/**
 * Fine gold sparkle field reserved exclusively for behind the hero headline
 * and the highlighted membership plan.
 */
export function GoldSparkle({ variant }: { variant: "hero" | "plan" }) {
  const list = variant === "hero" ? HERO_SPARKLES : PLAN_SPARKLES;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      {list.map((s, idx) =>
        s.cross ? (
          <svg
            key={idx}
            viewBox="0 0 12 12"
            style={{
              position: "absolute",
              top: s.top,
              left: s.left,
              width: s.size * 4,
              height: s.size * 4,
              animation: `sparkleDrift ${s.dur} ease-in-out ${s.delay} infinite`,
            }}
            className="text-brass-lit"
          >
            <path
              d="M6 0L6.9 5.1L12 6L6.9 6.9L6 12L5.1 6.9L0 6L5.1 5.1L6 0Z"
              fill="currentColor"
            />
          </svg>
        ) : (
          <span
            key={idx}
            className="sparkle-dot absolute"
            style={{
              top: s.top,
              left: s.left,
              width: `${s.size}px`,
              height: `${s.size}px`,
              ["--dur" as string]: s.dur,
              ["--delay" as string]: s.delay,
            }}
          />
        )
      )}
    </div>
  );
}

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  loading?: "eager" | "lazy";
  decoding?: "sync" | "async" | "auto";
}

export function SafeImage({
  src,
  alt,
  className = "",
  loading = "lazy",
  decoding = "async",
}: SafeImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-moss text-sage ${className}`}
      >
        <Dumbbell className="h-7 w-7 text-brass opacity-70" strokeWidth={1.5} />
        <span className="mt-2 max-w-[18ch] text-center text-xs">{alt}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      decoding={decoding}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
