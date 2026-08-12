"use client";

import Image from "next/image";
import { useScrollDirection } from "@/hooks/useScrollDirection";

const LINKS = [
  { href: "#o-nama", label: "O nama" },
  { href: "#usluge", label: "Usluge" },
  { href: "#cjenik", label: "Cjenik" },
  { href: "#recenzije", label: "Recenzije" },
  { href: "#kontakt", label: "Kontakt" },
];

export default function Nav() {
  const direction = useScrollDirection();

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-3
        bg-background/70 backdrop-blur-md border-b border-primary/20 transition-transform duration-300
        ${direction === "down" ? "-translate-y-full" : "translate-y-0"}`}
    >
      <a href="#hero" className="flex items-center gap-2">
        <Image src="/images/logo.png" alt="DryShine" width={40} height={40} />
        <span className="font-heading text-lg text-heading">DryShine</span>
      </a>
      <ul className="hidden md:flex gap-6 font-body text-sm">
        {LINKS.map((link) => (
          <li key={link.href}>
            <a href={link.href} className="hover:text-primary transition-colors">
              {link.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
