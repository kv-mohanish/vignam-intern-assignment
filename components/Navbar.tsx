// File: components/Navbar.tsx
"use client";

import React from "react";

const COPY = {
  brand: "Forge",
  location: "Canada, Montreal",
  nav: [
    { label: "Manufacture", href: "#manufacture" },
    { label: "Services", href: "#learn" },
    { label: "Try CAD preview", href: "#upload" },
  ],
};

const Navbar: React.FC = () => (
  <header className="sticky top-0 z-40 bg-white/75 backdrop-blur supports-[backdrop-filter]:bg-white/60 border-b border-black/5">
    <div className="mx-auto max-w-7xl px-4 md:px-6 h-12 flex items-center justify-between text-sm">
      <div className="flex items-center gap-2 font-medium">
        <span className="text-lg">✳</span>
        {COPY.brand}
      </div>
      <div className="hidden md:flex items-center gap-2 text-neutral-500">
        <span>📍</span>
        {COPY.location}
      </div>
      <nav className="flex items-center gap-3 md:gap-6 text-xs md:text-sm">
        {COPY.nav.map((n) => (
          <a key={n.label} href={n.href} className="text-neutral-700 hover:text-black">
            {n.label}
          </a>
        ))}
      </nav>

    </div>
  </header>
);

export default Navbar;