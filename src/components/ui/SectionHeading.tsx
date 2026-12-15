"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  label?: string;
  align?: "left" | "center";
  className?: string;
}

export function SectionHeading({
  title,
  subtitle,
  label,
  align = "left",
  className,
}: SectionHeadingProps) {
  const isCentered = align === "center";

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.35 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className={cn(
        "max-w-3xl",
        isCentered && "mx-auto text-center",
        className
      )}
    >
      {label && (
        <div
          className={cn(
            "mb-4 inline-flex items-center gap-2.5 text-sm font-medium text-[var(--text-muted)]",
            isCentered && "justify-center"
          )}
        >
          <span className="h-px w-6 bg-gradient-to-r from-[var(--accent-violet)] to-[var(--accent-cyan)]" />
          <span>{label}</span>
        </div>
      )}
      <h2 className="text-3xl font-semibold tracking-[-0.03em] text-[var(--text-primary)] sm:text-4xl lg:text-[2.75rem] lg:leading-[1.12]">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-[var(--text-muted)] sm:text-lg">
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
