import type { ReactNode } from "react";

type ButtonLinkProps = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary";
  className?: string;
};

export function ButtonLink({
  href,
  children,
  variant = "primary",
  className = "",
}: ButtonLinkProps) {
  const styles =
    variant === "primary"
      ? "bg-espresso text-white shadow-soft hover:bg-cocoa"
      : "border border-cocoa/30 bg-white/55 text-espresso hover:border-cocoa hover:bg-white";

  return (
    <a
      href={href}
      className={`focus-ring inline-flex min-h-12 items-center justify-center whitespace-nowrap rounded-full px-6 text-sm font-bold transition ${styles} ${className}`}
    >
      {children}
    </a>
  );
}
