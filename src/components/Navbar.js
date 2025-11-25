"use client";

import { useState } from "react";
import Image from "next/image";
const navLinks = [
  { label: "الرئيسية", href: "#home" },
  { label: "من نحن", href: "#about" },
  { label: "خدماتنا", href: "#services" },
  { label: "المشاريع", href: "#portfolio" },
  { label: "تواصل معنا", href: "#contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const closeMenu = () => setOpen(false);

  return (
    <>
      <header className="navbar">
        <div className="navbar__logo">
          <div>
            <Image src="/media/companyLogo.png" alt="Elaf Alammar" width={100} height={100} />
          </div>
        </div>

        <nav className={`navbar__links ${open ? "is-open" : ""}`}>
          {navLinks.map((link) => (
            <a key={link.href} href={link.href} onClick={closeMenu}>
              {link.label}
            </a>
          ))}
          <a
            href="#contact"
            className="btn btn--gold navbar__cta--mobile"
            onClick={closeMenu}
          >
            احجز استشارة
          </a>
        </nav>

        <a className="navbar__cta navbar__cta--desktop" href="#contact">
          احجز استشارة
        </a>

        <button
          className={`navbar__toggle ${open ? "is-open" : ""}`}
          aria-label="قائمة التنقل"
          onClick={() => setOpen((prev) => !prev)}
        >
          <span />
          <span />
          <span />
        </button>
      </header>
      <div
        className={`navbar__overlay ${open ? "is-open" : ""}`}
        onClick={closeMenu}
      />
    </>
  );
}

