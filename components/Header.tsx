import Link from "next/link";
import { Phone } from "lucide-react";
import { business } from "@/lib/data";

const navItems = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/gallery", label: "Gallery" },
  { href: "/reviews", label: "Reviews" },
  { href: "/contact", label: "Contact" },
];

export default function Header() {
  const phoneHref = `tel:${business.phone.replace(/\s/g, "")}`;

  return (
    <header className="sticky top-0 z-50 border-b border-[#9C7B6A]/10 bg-[#F8F3EF]/90 backdrop-blur-xl">
      <div className="container-soft flex h-20 items-center justify-between">
        <Link href="/" className="block">
          <div className="font-serif text-2xl font-semibold tracking-tight text-[#1F1F1F]">
            6th Avenue
          </div>
          <div className="text-xs uppercase tracking-[0.28em] text-[#9C7B6A]">
            Hair & Beauty
          </div>
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-[#1F1F1F]/70 transition hover:text-[#9C7B6A]"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={phoneHref}
            className="hidden items-center gap-2 rounded-full border border-[#9C7B6A]/20 px-4 py-2 text-sm font-medium text-[#1F1F1F] transition hover:border-[#9C7B6A] md:flex"
          >
            <Phone size={16} />
            {business.phone}
          </a>

          <Link
            href="/booking"
            className="rounded-full bg-[#1F1F1F] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#9C7B6A]"
          >
            Book Now
          </Link>
        </div>
      </div>
    </header>
  );
}