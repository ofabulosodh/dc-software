import Link from "next/link";
import type { ReactNode } from "react";

type ArrowLinkProps = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary" | "dark";
  className?: string;
};

export function ArrowLink({
  href,
  children,
  variant = "secondary",
  className = "",
}: ArrowLinkProps) {
  return (
    <Link
      className={`arrow-link arrow-link--${variant} ${className}`}
      href={href}
    >
      <span>{children}</span>
      <span className="arrow-link__mark" aria-hidden="true">
        ↗
      </span>
    </Link>
  );
}
