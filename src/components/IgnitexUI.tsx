import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { ReactNode } from "react";

/**
 * Signature Ignitex 4-pointed star motif (`✦`)
 */
export function FourPointStar({
  className = "h-3.5 w-3.5",
}: {
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="currentColor"
      aria-hidden="true"
      className={`shrink-0 ${className}`}
    >
      <path d="M8 0C8 4.418 11.582 8 16 8C11.582 8 8 11.582 8 16C8 11.582 4.418 8 0 8C4.418 8 8 4.418 8 0Z" />
    </svg>
  );
}

/**
 * Signature Ignitex section eyebrow with 4-point star
 */
export function SectionEyebrow({
  children,
  theme = "dark",
  className = "",
}: {
  children: ReactNode;
  theme?: "dark" | "light";
  className?: string;
}) {
  return (
    <div
      className={`inline-flex items-center gap-2 text-sm sm:text-base font-medium tracking-[-0.02em] ${
        theme === "dark" ? "text-white" : "text-[#05080c]"
      } ${className}`}
    >
      <FourPointStar className="h-3.5 w-3.5" />
      <span>{children}</span>
    </div>
  );
}

/**
 * Signature Ignitex Pill CTA Button:
 * height: 42px, padding: 1px 1px 1px 24px, gap: 16px,
 * circular 40x40 arrow badge on right + vertical slot-machine hover roll.
 */
interface PillButtonProps {
  children: string;
  href?: string;
  onClick?: () => void;
  variant?: "white" | "black";
  external?: boolean;
  type?: "button" | "submit";
  disabled?: boolean;
  className?: string;
}

export function PillButton({
  children,
  href,
  onClick,
  variant = "white",
  external = false,
  type = "button",
  disabled = false,
  className = "",
}: PillButtonProps) {
  const isWhite = variant === "white";

  const containerClasses = `group inline-flex h-[42px] items-center justify-between gap-4 rounded-full pl-6 pr-[1px] py-[1px] text-[15px] font-medium tracking-[-0.02em] transition-all active:scale-[0.98] disabled:opacity-60 disabled:cursor-not-allowed ${
    isWhite
      ? "bg-white text-[#05080c] hover:bg-neutral-100"
      : "bg-[#05080c] text-white hover:bg-[#181c22]"
  } ${className}`;

  const circleClasses = `flex h-[40px] w-[40px] shrink-0 items-center justify-center rounded-full transition-transform duration-300 group-hover:scale-95 ${
    isWhite
      ? "bg-[#05080c] text-white"
      : "bg-white text-[#05080c] border border-[#05080c]"
  }`;

  const innerContent = (
    <>
      <span className="ignitex-pill-label">
        <span>{children}</span>
        <span aria-hidden="true">{children}</span>
      </span>
      <span className={circleClasses}>
        <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
      </span>
    </>
  );

  if (href) {
    if (external || href.startsWith("mailto:") || href.startsWith("tel:") || href.startsWith("#")) {
      return (
        <a
          href={href}
          onClick={onClick}
          target={external ? "_blank" : undefined}
          rel={external ? "noopener noreferrer" : undefined}
          className={containerClasses}
        >
          {innerContent}
        </a>
      );
    }
    return (
      <Link href={href} onClick={onClick} className={containerClasses}>
        {innerContent}
      </Link>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={containerClasses}
    >
      {innerContent}
    </button>
  );
}
