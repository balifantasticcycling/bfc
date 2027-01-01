"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { NAV_ITEMS } from "@/lib/siteData";
import { Logo } from "./Logo";

type NavbarProps = {
  siteName: string;
  logoUrl: string | null;
};

export function Navbar({ siteName, logoUrl }: NavbarProps) {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  };

  return (
    <header className="relative bg-gray-800 shadow">
      <div className="container mx-auto flex items-center justify-between p-4">
        {/* Logo */}
        <Link
          href="/"
          className="flex items-center space-x-2 text-white"
          onClick={() => setMenuOpen(false)}
        >
          {logoUrl ? (
            <div className="relative w-10 h-10 md:w-[55px] md:h-[55px] flex-shrink-0 overflow-hidden rounded">
              <Image
                src={logoUrl}
                alt={`${siteName} Logo`}
                fill
                unoptimized
                sizes="55px"
                className="object-contain"
              />
            </div>
          ) : (
            <Logo className="w-10 h-10 md:w-[55px] md:h-[55px] text-white" />
          )}
          <span className="text-xl md:text-3xl font-bold text-white">
            {siteName}
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center space-x-6 text-gray-400 font-bold text-sm">
          {NAV_ITEMS.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={
                  active
                    ? "text-white pointer-events-none"
                    : "transition hover:text-white duration-300"
                }
              >
                {item.desktopLabel}
              </Link>
            );
          })}
        </nav>

        {/* Mobile Menu Button */}
        <button
          type="button"
          className="md:hidden text-white focus:outline-none"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          {menuOpen ? (
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          ) : (
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          )}
        </button>
      </div>

      {/* Mobile Dropdown */}
      {menuOpen && (
        <nav className="md:hidden absolute top-16 left-0 w-full bg-white shadow-lg z-50">
          <ul>
            {NAV_ITEMS.map((item) => {
              const active = isActive(item.href);
              return (
                <li key={item.href} className="border-b border-gray-200">
                  <Link
                    href={item.href}
                    onClick={() => setMenuOpen(false)}
                    className={
                      active
                        ? "block px-4 py-2 text-gray-500 pointer-events-none bg-gray-200 transition-colors duration-200"
                        : "block px-4 py-2 text-gray-800 hover:bg-gray-100 transition-colors duration-200"
                    }
                  >
                    {item.mobileLabel}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      )}
    </header>
  );
}
