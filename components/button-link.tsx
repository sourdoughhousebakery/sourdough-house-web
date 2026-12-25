import Link from "next/link";
import type { MouseEventHandler, ReactNode } from "react";

type ButtonLinkProps = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary" | "dark" | "light";
  external?: boolean;
  className?: string;
  onClick?: MouseEventHandler<HTMLAnchorElement>;
};

const variants = {
  primary:
    "bg-rust text-white shadow-[0_10px_24px_rgba(169,67,44,0.22)] hover:-translate-y-0.5 hover:bg-rust-hover",
  secondary:
    "border border-espresso bg-transparent text-espresso hover:-translate-y-0.5 hover:bg-cream-soft",
  dark:
    "bg-espresso text-cream shadow-[0_18px_42px_rgba(54,36,25,0.28)] hover:-translate-y-0.5 hover:bg-espresso-dark",
  light:
    "bg-white text-espresso shadow-[0_16px_34px_rgba(54,36,25,0.14)] hover:-translate-y-0.5"
};

export function ButtonLink({
  href,
  children,
  variant = "primary",
  external = false,
  className = "",
  onClick
}: ButtonLinkProps) {
  const sharedClass = `inline-flex min-h-12 items-center justify-center rounded-full px-5 text-sm font-bold transition duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-rust ${variants[variant]} ${className}`;

  if (external) {
    return (
      <a className={sharedClass} href={href} target="_blank" rel="noreferrer" onClick={onClick}>
        {children}
      </a>
    );
  }

  return (
    <Link className={sharedClass} href={href} onClick={onClick}>
      {children}
    </Link>
  );
}
