
import Link from "next/link";
import type { ReactNode } from "react";
import { Arrow } from "./Arrow";

const styles = {
  solid: "rounded-full border border-night bg-night text-cream before:bg-accent",
  light: "rounded-full border border-cream bg-cream text-night before:bg-white",
  outline: "rounded-full border border-current text-current before:bg-current/10",
  link: "border-b border-current/50 text-current",
};

type Props = {
  href: string;
  variant?: keyof typeof styles;
  className?: string;
  children: ReactNode;
};

export function Button({
  href,
  variant = "solid",
  className = "",
  children,
}: Props) {
  return (
    <Link
      href={href}
      className={`
        group relative isolate inline-flex min-h-11
        items-center justify-center gap-3 overflow-hidden
        font-sans text-sm font-medium
        transition-[border-color,color,background-color]
        duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]
        focus-visible:outline-none
        focus-visible:ring-2 focus-visible:ring-accent
        focus-visible:ring-offset-4 focus-visible:ring-offset-bg
        motion-reduce:transition-none
        ${variant === "link" ? "px-1" : "rounded-full px-7"}
        ${styles[variant]}
        ${
          variant !== "link"
            ? `
              before:absolute before:inset-0 before:-z-10
              before:origin-left before:scale-x-0
              before:transition-transform before:duration-700
              before:ease-[cubic-bezier(0.22,1,0.36,1)]
              hover:before:scale-x-100
            `
            : ""
        }
        ${className}
      `}
    >
      <span className="relative z-10 font-sans transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-px motion-reduce:transform-none">
        {children}
      </span>

      <span className="relative z-10 flex items-center justify-center font-sans transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1 motion-reduce:transform-none">
        <Arrow />
      </span>
    </Link>
  );
}
