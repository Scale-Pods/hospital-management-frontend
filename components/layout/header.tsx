"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/lib/language-context";
import { useAuth } from "@/lib/auth-context";
import { cn } from "@/lib/utils";

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();
  const { language, setLanguage, t } = useLanguage();
  const { isAuthenticated, logout } = useAuth();

  const publicNavItems = [
    { href: "/", label: t("home") },
    { href: "/about", label: t("about") },
    { href: "/services", label: t("services") },
    { href: "/contact", label: t("contact") },
  ];

  return (
    <header className="sticky top-0 z-50">
      {/* Skip to content - SVBPH accessibility */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-0 focus:left-0 bg-[#0d47a1] text-white px-4 py-2 z-50"
      >
        {t("skipContent")}
      </a>

      {/* Top utility bar - exact SVBPH style */}
      <div className="bg-white text-[#0d47a1] text-[11px] border-b border-gray-200">
        <div className="max-w-[1200px] mx-auto px-3 py-1 flex justify-between items-center">
          <div className="flex items-center gap-1"></div>
          <div className="flex items-center gap-1">
            <button
              type="button"
              className="hover:bg-gray-100 px-1"
              onClick={() => (document.body.style.fontSize = "large")}
            >
              A+
            </button>
            <button type="button" className="hover:bg-gray-100 px-1">
              A
            </button>
            <button
              type="button"
              className="hover:bg-gray-100 px-1"
              onClick={() => (document.body.style.fontSize = "small")}
            >
              A-
            </button>
            <span className="text-gray-300">|</span>
            <button
              type="button"
              onClick={() => setLanguage(language === "en" ? "hi" : "en")}
              className="hover:underline px-1"
            >
              {language === "en" ? "हिंदी" : "English"}
            </button>
            <span className="text-gray-300">|</span>
            {isAuthenticated ? (
              <button
                type="button"
                onClick={logout}
                className="hover:underline px-1"
              >
                {t("logout")}
              </button>
            ) : (
              <Link href="/login" className="hover:underline px-1">
                {t("login")}
              </Link>
            )}
          </div>
        </div>
      </div>

      {/* Main header with logo - exact SVBPH layout */}
      <div className="bg-white border-b-[3px] border-[#ff6f00]">
        <div className="max-w-[1200px] mx-auto px-3 py-2">
          <div className="flex items-center justify-between">
            {/* Left: Logo and Title */}
            <Link href="/" className="flex items-center gap-3">
              <Image
                src="https://upload.wikimedia.org/wikipedia/commons/b/b4/Emblem_of_India_with_transparent_background.png"
                alt={t("emblemAlt")}
                width={60}
                height={60}
                className="h-[60px] w-[60px] object-contain mix-blend-multiply"
                priority
                unoptimized
              />
              <div>
                <h1 className="text-lg md:text-xl font-bold text-[#0d47a1] leading-tight tracking-tight">
                  {t("hospitalName")}
                </h1>
                <p className="text-xs text-[#616161]">
                  {t("govtName")}
                </p>
              </div>
            </Link>

            {/* Right: Hospital info */}
            <div className="hidden md:flex items-center gap-4">
              <div className="text-right text-[11px] text-[#616161]">
                <p>{t("emergencyServices")}</p>
                <p className="font-bold text-[#0d47a1]">{t("helplineText")}</p>
              </div>
            </div>

            {/* Mobile menu button */}
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </Button>
          </div>
        </div>
      </div>

      {/* Navigation bar - exact SVBPH blue tabs */}
      <nav className="bg-white hidden md:block border-b border-gray-200">
        <div className="max-w-[1200px] mx-auto px-3">
          <ul className="flex items-center">
            {publicNavItems.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={cn(
                    "block px-4 py-2 text-[13px] font-medium text-[#0d47a1] hover:bg-blue-50 transition-colors border-r border-gray-200",
                    pathname === item.href && "bg-blue-50 font-bold"
                  )}
                >
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <Link
                href="/patient/ecard"
                className="block px-4 py-2 text-[13px] font-medium text-[#0d47a1] hover:bg-blue-50 transition-colors border-r border-gray-200"
              >
                {t("ecard")}
              </Link>
            </li>
            <li>
              <Link
                href="/patient/book-appointment"
                className="block px-4 py-2 text-[13px] font-medium text-[#0d47a1] hover:bg-blue-50 transition-colors border-r border-gray-200"
              >
                {t("appointments")}
              </Link>
            </li>
          </ul>
        </div>
      </nav>

      {/* Mobile Navigation */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-b border-[#bdbdbd]">
          <nav className="max-w-[1200px] mx-auto px-3 py-2">
            <ul className="space-y-0">
              {publicNavItems.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={cn(
                      "block px-3 py-2 text-[13px] font-medium border-b border-[#eeeeee]",
                      pathname === item.href
                        ? "bg-[#e3f2fd] text-[#0d47a1]"
                        : "text-[#212121] hover:bg-[#f5f5f5]"
                    )}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                  <Link
                    href="/patient/ecard"
                    onClick={() => setMobileMenuOpen(false)}
                    className="block px-3 py-2 text-[13px] font-medium text-[#212121] hover:bg-[#f5f5f5] border-b border-[#eeeeee]"
                  >
                    {t("ecard")}
                  </Link>
                </li>
                <li>
                  <Link
                    href="/patient/book-appointment"
                    onClick={() => setMobileMenuOpen(false)}
                    className="block px-3 py-2 text-[13px] font-medium text-[#212121] hover:bg-[#f5f5f5] border-b border-[#eeeeee]"
                  >
                    {t("appointments")}
                  </Link>
                </li>
                <li className="pt-2">
                  {isAuthenticated ? (
                    <button
                      type="button"
                      onClick={() => {
                        logout();
                        setMobileMenuOpen(false);
                      }}
                      className="block w-full text-left px-3 py-2 text-[13px] font-medium text-[#c62828] hover:bg-[#f5f5f5]"
                    >
                      {t("logout")}
                    </button>
                  ) : (
                    <Link
                      href="/login"
                      onClick={() => setMobileMenuOpen(false)}
                      className="block px-3 py-2 text-[13px] font-medium text-[#0d47a1] hover:bg-[#f5f5f5]"
                    >
                      {t("login")}
                    </Link>
                )}
              </li>
            </ul>
          </nav>
        </div>
      )}
    </header>
  );
}
