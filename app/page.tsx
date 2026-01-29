"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import {
  Calendar,
  CreditCard,
  Stethoscope,
  Clock,
  Users,
  FileText,
  ChevronRight,
  User,
} from "lucide-react";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { Providers } from "@/components/providers";
import { useLanguage } from "@/lib/language-context";

function HomePage() {
  const { t } = useLanguage();
  const [activeTab, setActiveTab] = useState<"notifications" | "tenders">("notifications");

  const services = [
    {
      icon: Calendar,
      title: t("onlineAppointment"),
      href: "/patient/book-appointment",
    },
    {
      icon: CreditCard,
      title: t("ecardRegistration"),
      href: "/patient/ecard",
    },
    {
      icon: Stethoscope,
      title: t("doctorConsultation"),
      href: "/services",
    },
    {
      icon: Clock,
      title: t("emergency247"),
      href: "/contact",
    },
  ];

  const tenders = [
    {
      date: "26-04-2025",
      title: "Inviting sealed open quotations for repairing of ENT Treatment Unit at City Hospital",
    },
    {
      date: "20-04-2025",
      title: "Tender for supply of medical equipment and consumables",
    },
    {
      date: "15-04-2025",
      title: "Annual maintenance contract for hospital equipment",
    },
  ];

  const notifications = [
    { title: "Result of walk in interview of SRs & JRs held on adhoc basis at City Hospital", isNew: true },
    { title: "Walk in interview of SR (Anesthesia & Medicine) to be held on adhoc basis", isNew: true },
    { title: "Walk in interview of Junior Resident to be held on 08.01.2026 on adhoc basis", isNew: false },
    { title: "Walk in interview of SR (Paeds, OBG & Pathology) to be held on adhoc basis", isNew: false },
    { title: "Addendum of walk in interview of SR (to be posted in Emergency department)", isNew: false },
    { title: "Result of Walk in interviews of SRs held at City Hospital", isNew: false },
    { title: "Walk in interview of SR (To be posted in Casualty) to be held", isNew: false },
    { title: "Corrigendum of walk in interview for SR (Medicine) to be held on adhoc basis", isNew: false },
    { title: "Second Quarter report of BMW management - 2025", isNew: false },
    { title: "First Quarter report of BMW management 2025", isNew: false },
  ];

  const quickLinks = [
    { label: t("patientLogin"), href: "/login?role=patient", icon: Users },
    { label: t("doctorLogin"), href: "/login?role=doctor", icon: Stethoscope },
    { label: t("pharmacistLogin"), href: "/login?role=pharmacist", icon: FileText },
    { label: t("adminLogin"), href: "/login?role=admin", icon: FileText },
  ];

  const leaders = [
    { name: "Dr. Rajesh Sharma", title: t("medicalDirector") },
    { name: "Dr. Priya Gupta", title: t("chiefMedicalOfficer") },
    { name: "Mr. Anil Kumar", title: t("hospitalAdministrator") },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-[#f5f5f5]">
      <Header />

      <main id="main-content" className="flex-1">
        {/* Latest News Marquee - exact SVBPH style */}
        <div className="bg-[#fff8e1] border-b border-[#ffe082] py-1.5">
          <div className="max-w-[1200px] mx-auto px-3">
            <div className="flex items-center gap-2 text-[12px]">
              <span className="bg-[#c62828] text-white px-2 py-0.5 text-[11px] font-bold shrink-0">
                {t("latestNews")}
              </span>
              <div className="overflow-hidden flex-1">
                <p className="text-[#bf360c] animate-marquee whitespace-nowrap">
                  {t("newsTicker")}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Leaders Section - exact SVBPH layout */}
        <div className="bg-white border-b border-[#e0e0e0]">
          <div className="max-w-[1200px] mx-auto px-3 py-3">
            <div className="flex justify-center gap-8 md:gap-16">
              {leaders.map((leader) => (
                <div key={leader.name} className="text-center">
                  <div className="w-16 h-16 md:w-20 md:h-20 mx-auto bg-[#e3f2fd] border border-[#bdbdbd] rounded-full flex items-center justify-center mb-1">
                    <User className="w-8 h-8 md:w-10 md:h-10 text-[#90caf9]" />
                  </div>
                  <p className="text-[11px] text-[#616161]">{leader.title}</p>
                  <p className="text-[11px] font-medium text-[#212121]">{leader.name}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Main Content - exact SVBPH 3-column grid */}
        <div className="max-w-[1200px] mx-auto px-3 py-4">
          <div className="grid lg:grid-cols-[1fr_320px] gap-4">
            {/* Left: Notifications & Tenders Tabs */}
            <div className="space-y-4">
              {/* Tabbed Notifications/Tenders - exact SVBPH */}
              <div className="bg-white border border-[#bdbdbd]">
                <div className="flex">
                  <button
                    type="button"
                    onClick={() => setActiveTab("notifications")}
                    className={`flex-1 px-3 py-2 text-[12px] font-bold border-b-2 ${
                      activeTab === "notifications"
                        ? "bg-[#0d47a1] text-white border-[#0d47a1]"
                        : "bg-[#e3f2fd] text-[#0d47a1] border-[#bdbdbd] hover:bg-[#bbdefb]"
                    }`}
                  >
                    {t("notifications")}
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveTab("tenders")}
                    className={`flex-1 px-3 py-2 text-[12px] font-bold border-b-2 border-l border-[#bdbdbd] ${
                      activeTab === "tenders"
                        ? "bg-[#0d47a1] text-white border-[#0d47a1]"
                        : "bg-[#e3f2fd] text-[#0d47a1] border-[#bdbdbd] hover:bg-[#bbdefb]"
                    }`}
                  >
                    {t("tenders")}
                  </button>
                </div>
                <div className="h-[280px] overflow-y-auto govt-scrollbar">
                  {activeTab === "notifications" ? (
                    <ul>
                      {notifications.map((item, index) => (
                        <li
                          key={index}
                          className="px-3 py-2 border-b border-[#eeeeee] hover:bg-[#f5f5f5] cursor-pointer"
                        >
                          <div className="flex items-start gap-2">
                            {item.isNew && (
                              <span className="bg-[#c62828] text-white text-[9px] px-1 py-0.5 font-bold shrink-0 mt-0.5">
                                {t("new")}
                              </span>
                            )}
                            <p className="text-[12px] text-[#212121] hover:text-[#0d47a1] hover:underline flex-1 leading-snug">
                              {item.title}
                            </p>
                            <Link href="#" className="text-[#0d47a1] text-[11px] hover:underline shrink-0">
                              [{t("view")}]
                            </Link>
                          </div>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <ul>
                      {tenders.map((item, index) => (
                        <li
                          key={index}
                          className="px-3 py-2 border-b border-[#eeeeee] hover:bg-[#f5f5f5] cursor-pointer"
                        >
                          <p className="text-[12px] text-[#212121] leading-snug">{item.title}</p>
                          <div className="flex items-center justify-between mt-1">
                            <p className="text-[11px] text-[#616161]">{t("date")} : {item.date}</p>
                            <Link href="#" className="text-[#0d47a1] text-[11px] hover:underline">
                              [{t("view")}]
                            </Link>
                          </div>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
                <div className="border-t border-[#bdbdbd] px-3 py-1.5 text-right bg-[#fafafa]">
                  <Link href="#" className="text-[#0d47a1] text-[11px] font-bold hover:underline">
                    [{t("viewAll")}]
                  </Link>
                </div>
              </div>

              {/* Welcome Section - exact SVBPH */}
              <div className="bg-white border border-[#bdbdbd]">
                <div className="bg-[#0d47a1] text-white px-3 py-1.5">
                  <h2 className="text-[12px] font-bold">{t("welcomeTitle")}</h2>
                </div>
                <div className="p-3">
                  <p className="text-[12px] text-[#212121] leading-relaxed text-justify">
                    {t("welcomeText")}
                  </p>
                  <Link href="/about" className="inline-block mt-3 text-[#0d47a1] text-[11px] font-bold hover:underline">
                    [{t("knowMore")}]
                  </Link>
                </div>
              </div>
            </div>

            {/* Right Column - Services & Quick Links */}
            <div className="space-y-4">
              {/* Our Services - exact SVBPH */}
              <div className="bg-white border border-[#bdbdbd]">
                <div className="bg-[#0d47a1] text-white px-3 py-1.5">
                  <h2 className="text-[12px] font-bold">{t("ourServices")}</h2>
                </div>
                <ul>
                  {services.map((service) => (
                    <li key={service.title} className="border-b border-[#eeeeee] last:border-b-0">
                      <Link
                        href={service.href}
                        className="flex items-center gap-2 px-3 py-2 hover:bg-[#e3f2fd] transition-colors"
                      >
                        <div className="w-7 h-7 bg-[#e3f2fd] flex items-center justify-center shrink-0">
                          <service.icon className="h-3.5 w-3.5 text-[#0d47a1]" />
                        </div>
                        <span className="text-[12px] text-[#212121]">{service.title}</span>
                        <ChevronRight className="h-3 w-3 text-[#9e9e9e] ml-auto shrink-0" />
                      </Link>
                    </li>
                  ))}
                </ul>
                <div className="border-t border-[#bdbdbd] px-3 py-1.5 text-right bg-[#fafafa]">
                  <Link href="/services" className="text-[#0d47a1] text-[11px] font-bold hover:underline">
                    [{t("viewAll")}]
                  </Link>
                </div>
              </div>

              {/* Quick Access - exact SVBPH */}
              <div className="bg-white border border-[#bdbdbd]">
                <div className="bg-[#1565c0] text-white px-3 py-1.5">
                  <h2 className="text-[12px] font-bold">{t("quickAccess")}</h2>
                </div>
                <ul>
                  {quickLinks.map((link) => (
                    <li key={link.label} className="border-b border-[#eeeeee] last:border-b-0">
                      <Link
                        href={link.href}
                        className="flex items-center gap-2 px-3 py-2 hover:bg-[#e3f2fd] transition-colors"
                      >
                        <div className="w-7 h-7 bg-[#fff3e0] flex items-center justify-center shrink-0">
                          <link.icon className="h-3.5 w-3.5 text-[#ff6f00]" />
                        </div>
                        <span className="text-[12px] text-[#212121]">{link.label}</span>
                        <ChevronRight className="h-3 w-3 text-[#9e9e9e] ml-auto shrink-0" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Important Links - exact SVBPH */}
              <div className="bg-white border border-[#bdbdbd]">
                <div className="bg-[#ff6f00] text-white px-3 py-1.5">
                  <h2 className="text-[12px] font-bold">{t("importantLinks")}</h2>
                </div>
                <ul className="px-3 py-2 space-y-1.5">
                  <li>
                    <Link href="#" className="text-[#0d47a1] text-[11px] hover:underline flex items-center gap-1">
                      <ChevronRight className="h-2.5 w-2.5" />
                      {t("patientRights")}
                    </Link>
                  </li>
                  <li>
                    <Link href="#" className="text-[#0d47a1] text-[11px] hover:underline flex items-center gap-1">
                      <ChevronRight className="h-2.5 w-2.5" />
                      {t("healthResources")}
                    </Link>
                  </li>
                  <li>
                    <Link href="#" className="text-[#0d47a1] text-[11px] hover:underline flex items-center gap-1">
                      <ChevronRight className="h-2.5 w-2.5" />
                      {t("insurancePartners")}
                    </Link>
                  </li>
                  <li>
                    <Link href="#" className="text-[#0d47a1] text-[11px] hover:underline flex items-center gap-1">
                      <ChevronRight className="h-2.5 w-2.5" />
                      {t("feedbackPortal")}
                    </Link>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}

export default function Page() {
  return (
    <Providers>
      <HomePage />
    </Providers>
  );
}
