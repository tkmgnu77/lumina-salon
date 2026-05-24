import { ButtonLink } from "./ButtonLink";

const navItems = [
  { href: "#concept", label: "Concept" },
  { href: "#services", label: "Price" },
  { href: "#gallery", label: "Gallery" },
  { href: "#staff", label: "Staff" },
  { href: "#access", label: "Access" },
];

export function Header() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/60 bg-ivory/88 backdrop-blur-xl">
      <div className="mx-auto flex h-20 max-w-6xl items-center justify-between px-5 sm:px-8 lg:px-10">
        <a href="#top" className="focus-ring rounded-sm" aria-label="LUMINA Hair Salon トップへ">
          <span className="block font-serif text-2xl font-bold leading-none text-espresso">
            LUMINA
          </span>
          <span className="text-[10px] font-bold uppercase tracking-[0.28em] text-cocoa/70">
            Hair Salon
          </span>
        </a>

        <nav className="hidden items-center gap-7 md:flex" aria-label="メインナビゲーション">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="focus-ring rounded-sm text-sm font-bold text-cocoa transition hover:text-espresso"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <ButtonLink href="#reservation" className="hidden sm:inline-flex">
          LINE予約
        </ButtonLink>
      </div>
    </header>
  );
}
