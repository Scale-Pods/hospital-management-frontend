"use client";

import Link from "next/link";
import { useLanguage } from "@/lib/language-context";

export function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="bg-[#0d47a1] text-white">
      {/* Main footer - exact SVBPH style */}
      <div className="max-w-[1200px] mx-auto px-3 py-4">
        <div className="grid md:grid-cols-3 gap-4 text-[11px]">
          {/* Contact Info */}
          <div>
            <h3 className="font-bold text-[12px] mb-2 text-[#bbdefb]">{t("contactUs")}</h3>
            <p className="leading-relaxed text-[#e3f2fd]">
              {t("hospitalName")}<br />
              {t("addressLine1")}<br />
              {t("addressLine2")}<br />
              {t("helplineText")}<br />
              {t("email")}: info@cityhospital.com
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-bold text-[12px] mb-2 text-[#bbdefb]">{t("quickLinks")}</h3>
            <ul className="space-y-1 text-[#e3f2fd]">
              <li>
                <Link href="/about" className="hover:underline hover:text-white">
                  {t("about")}
                </Link>
              </li>
              <li>
                <Link href="/services" className="hover:underline hover:text-white">
                  {t("services")}
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:underline hover:text-white">
                  {t("contact")}
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:underline hover:text-white">
                  {t("rti")}
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:underline hover:text-white">
                  {t("sitemap")}
                </Link>
              </li>
            </ul>
          </div>

          {/* Important Links */}
          <div>
            <h3 className="font-bold text-[12px] mb-2 text-[#bbdefb]">{t("importantLinks")}</h3>
            <ul className="space-y-1 text-[#e3f2fd]">
              <li>
                <Link
                  href="#"
                  className="hover:underline hover:text-white"
                >
                  {t("patientPortal")}
                </Link>
              </li>
              <li>
                <Link
                  href="#"
                  className="hover:underline hover:text-white"
                >
                  {t("healthResources")}
                </Link>
              </li>
              <li>
                <Link
                  href="#"
                  className="hover:underline hover:text-white"
                >
                  {t("insurancePartners")}
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Copyright - exact SVBPH style */}
      <div className="bg-[#0a3d91] border-t border-[#1565c0]">
        <div className="max-w-[1200px] mx-auto px-3 py-2">
          <div className="flex flex-col md:flex-row justify-between items-center gap-2 text-[10px] text-[#90caf9]">
            <p>
              © {new Date().getFullYear()} SVBPH HMS. {t("copyright")}.
            </p>
            <div className="flex items-center gap-3">
              <Link href="#" className="hover:underline hover:text-white">
                {t("privacyPolicy")}
              </Link>
              <span>|</span>
              <Link href="#" className="hover:underline hover:text-white">
                {t("termsOfUse")}
              </Link>
              <span>|</span>
              <Link href="#" className="hover:underline hover:text-white">
                {t("disclaimer")}
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Back to top button - SVBPH style */}
      <button
        type="button"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        className="fixed bottom-4 right-4 bg-[#0d47a1] text-white text-[10px] px-2 py-1 hover:bg-[#1565c0] border border-[#1565c0]"
      >
        {t("top")} ↑
      </button>
    </footer>
  );
}
