"use client";

import { useRef, type MouseEvent, type ReactNode } from "react";
import Link from "next/link";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { cn } from "@/lib/utils";

type ButtonVariant = "primary" | "secondary" | "ghost";
type ButtonSize = "sm" | "md" | "lg";

interface BaseProps {
  children: ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  magnetic?: boolean;
  className?: string;
}

interface LinkButtonProps extends BaseProps {
  href: string;
  external?: boolean;
  download?: boolean | string;
  onClick?: () => void;
}

interface ActionButtonProps extends BaseProps {
  href?: undefined;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  onClick?: () => void;
  ariaLabel?: string;
}

export type ButtonProps = LinkButtonProps | ActionButtonProps;

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    "bg-[var(--accent-violet)] text-white shadow-[0_0_28px_-6px_rgba(139,92,246,0.7)] hover:shadow-[0_0_36px_-4px_rgba(139,92,246,0.9)] border border-white/15 hover:brightness-110",
  secondary:
    "bg-[var(--bg-glass)] text-[var(--text-primary)] border border-[var(--border-strong)] hover:border-[var(--accent-cyan)]/60 hover:bg-[var(--bg-secondary)] backdrop-blur-md",
  ghost:
    "bg-transparent text-[var(--text-secondary)] border border-transparent hover:text-[var(--text-primary)] hover:bg-[var(--border-subtle)]",
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: "h-9 px-4 text-xs font-medium rounded-full gap-1.5",
  md: "h-11 px-6 text-sm font-medium rounded-full gap-2",
  lg: "h-12 px-7 text-sm font-semibold rounded-full gap-2.5",
};

export function Button(props: ButtonProps) {
  const {
    children,
    variant = "primary",
    size = "md",
    magnetic = true,
    className,
  } = props;

  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 260, damping: 20, mass: 0.4 });
  const springY = useSpring(y, { stiffness: 260, damping: 20, mass: 0.4 });

  const handleMouseMove = (event: MouseEvent<HTMLDivElement>) => {
    if (!magnetic || !ref.current) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!window.matchMedia("(pointer: fine)").matches) return;

    const rect = ref.current.getBoundingClientRect();
    const offsetX = event.clientX - (rect.left + rect.width / 2);
    const offsetY = event.clientY - (rect.top + rect.height / 2);
    x.set(offsetX * 0.18);
    y.set(offsetY * 0.22);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  const sharedClasses = cn(
    "inline-flex items-center justify-center whitespace-nowrap transition-all duration-200 select-none cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed",
    VARIANT_CLASSES[variant],
    SIZE_CLASSES[size],
    className
  );

  return (
    <motion.div
      ref={ref}
      style={magnetic ? { x: springX, y: springY } : undefined}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      data-cursor="magnetic"
      className="inline-flex"
    >
      {props.href !== undefined ? (
        props.external || props.download ? (
          <a
            href={props.href}
            target={props.external ? "_blank" : undefined}
            rel={props.external ? "noopener noreferrer" : undefined}
            download={props.download}
            onClick={props.onClick}
            className={sharedClasses}
          >
            {children}
          </a>
        ) : (
          <Link href={props.href} onClick={props.onClick} className={sharedClasses}>
            {children}
          </Link>
        )
      ) : (
        <button
          type={props.type ?? "button"}
          disabled={props.disabled}
          onClick={props.onClick}
          aria-label={props.ariaLabel}
          className={sharedClasses}
        >
          {children}
        </button>
      )}
    </motion.div>
  );
}
