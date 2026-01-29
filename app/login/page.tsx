"use client";

import React, { Suspense, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter, useSearchParams } from "next/navigation";
import { Eye, EyeOff, Smartphone, Mail } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Providers } from "@/components/providers";
import { useLanguage } from "@/lib/language-context";
import Loading from "./loading";

function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { t, language, setLanguage } = useLanguage();

  // Get role from query params, default to "patient"
  const roleFromUrl = searchParams.get("role") as "patient" | "doctor" | "pharmacist" | "admin" | null;
  const validRoles = ["patient", "doctor", "pharmacist", "admin"] as const;
  const initialRole = roleFromUrl && validRoles.includes(roleFromUrl) ? roleFromUrl : "patient";

  const [loginMethod, setLoginMethod] = useState<"email" | "otp">("email");
  const [showPassword, setShowPassword] = useState(false);
  const [role, setRole] = useState<"patient" | "doctor" | "pharmacist" | "admin">(initialRole);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [mobile, setMobile] = useState("");
  const [otp, setOtp] = useState("");
  const [otpSent, setOtpSent] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleEmailLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    // Small delay to ensure state is captured correctly before navigation
    await new Promise((resolve) => setTimeout(resolve, 100));

    const targetPath = (() => {
      switch (role) {
        case "patient":
          return "/patient/dashboard";
        case "doctor":
          return "/doctor/dashboard";
        case "pharmacist":
          return "/pharmacy/dashboard";
        case "admin":
          return "/admin/dashboard";
        default:
          return "/patient/dashboard";
      }
    })();

    router.push(targetPath);
  };

  const handleSendOtp = () => {
    if (mobile.length === 10) {
      setOtpSent(true);
    }
  };

  const handleOtpLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    // Small delay to ensure state is captured correctly before navigation
    await new Promise((resolve) => setTimeout(resolve, 100));

    const targetPath = (() => {
      switch (role) {
        case "patient":
          return "/patient/dashboard";
        case "doctor":
          return "/doctor/dashboard";
        case "pharmacist":
          return "/pharmacy/dashboard";
        case "admin":
          return "/admin/dashboard";
        default:
          return "/patient/dashboard";
      }
    })();

    router.push(targetPath);
  };

  return (
    <div className="min-h-screen bg-[#f5f5f5] flex flex-col">
      {/* Top utility bar - exact SVBPH style */}
      <div className="bg-[#0d47a1] text-white text-[11px] border-b border-[#1565c0]">
        <div className="max-w-[1200px] mx-auto px-3 py-1 flex justify-between items-center">
          <div className="flex items-center gap-1"></div>
          <div className="flex items-center gap-1">
            <button type="button" className="hover:bg-[#1565c0] px-1">A+</button>
            <button type="button" className="hover:bg-[#1565c0] px-1">A</button>
            <button type="button" className="hover:bg-[#1565c0] px-1">A-</button>
            <span className="text-[#64b5f6]">|</span>
            <button
              type="button"
              onClick={() => setLanguage(language === "en" ? "hi" : "en")}
              className="hover:underline px-1"
            >
              {language === "en" ? "हिंदी" : "English"}
            </button>
          </div>
        </div>
      </div>

      {/* Header - exact SVBPH style */}
      <div className="bg-white border-b-[3px] border-[#ff6f00]">
        <div className="max-w-[1200px] mx-auto px-3 py-2">
          <Link href="/" className="flex items-center gap-4">
            <Image
              src="https://upload.wikimedia.org/wikipedia/commons/b/b4/Emblem_of_India_with_transparent_background.png"
              alt="Government of India Emblem"
              width={60}
              height={60}
              className="h-[60px] w-[60px] object-contain"
              priority
              unoptimized
            />
            <div>
              <h1 className="text-xl md:text-2xl font-bold text-[#0d47a1]">
                Sardar Vallabh Bhai Patel Hospital
              </h1>
              <p className="text-sm text-[#616161]">Hospital Management System</p>
            </div>
          </Link>
        </div>
      </div>

      {/* Main content */}
      <div className="flex-1 max-w-[1200px] mx-auto px-3 py-6">
        <div className="max-w-[480px] mx-auto">
          {/* Login Box - exact SVBPH style */}
          <div className="bg-white border border-[#bdbdbd]">
            <div className="bg-[#0d47a1] text-white px-3 py-1.5">
              <h2 className="text-[12px] font-bold">Login Portal</h2>
            </div>

            <div className="p-4 space-y-4">
              {/* Role Selection */}
              <div>
                <label className="block text-[12px] font-bold text-[#212121] mb-1.5">
                  {t("selectUserType")}
                </label>
                <div className="grid grid-cols-4 gap-1">
                  {(["patient", "doctor", "pharmacist", "admin"] as const).map((r) => (
                    <button
                      key={r}
                      type="button"
                      onClick={() => setRole(r)}
                      className={`px-2 py-1.5 text-[11px] font-medium border capitalize ${
                        role === r
                          ? "bg-[#0d47a1] text-white border-[#0d47a1]"
                          : "bg-white text-[#212121] border-[#bdbdbd] hover:bg-[#e3f2fd]"
                      }`}
                    >
                      {t(r)}
                    </button>
                  ))}
                </div>
              </div>

              {/* Login Method Tabs */}
              <div>
                <div className="flex border-b border-[#bdbdbd]">
                  <button
                    type="button"
                    onClick={() => setLoginMethod("email")}
                    className={`flex-1 px-4 py-2 text-sm font-medium flex items-center justify-center gap-2 ${
                      loginMethod === "email"
                        ? "bg-[#e3f2fd] text-[#0d47a1] border-b-2 border-[#0d47a1]"
                        : "text-[#616161] hover:bg-[#f5f5f5]"
                    }`}
                  >
                    <Mail className="h-4 w-4" />
                    {t("emailLogin")}
                  </button>
                  <button
                    type="button"
                    onClick={() => setLoginMethod("otp")}
                    className={`flex-1 px-4 py-2 text-sm font-medium flex items-center justify-center gap-2 ${
                      loginMethod === "otp"
                        ? "bg-[#e3f2fd] text-[#0d47a1] border-b-2 border-[#0d47a1]"
                        : "text-[#616161] hover:bg-[#f5f5f5]"
                    }`}
                  >
                    <Smartphone className="h-4 w-4" />
                    {t("otpLogin")}
                  </button>
                </div>
              </div>

              {/* Email Login Form */}
              {loginMethod === "email" && (
                <form onSubmit={handleEmailLogin} className="space-y-4">
                  <div className="space-y-1">
                    <Label htmlFor="email" className="text-sm font-bold text-[#212121]">
                      {t("emailOrUserId")}
                    </Label>
                    <Input
                      id="email"
                      type="email"
                      placeholder={t("enterEmail")}
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="border-[#bdbdbd] rounded-none focus:border-[#0d47a1] focus:ring-[#0d47a1]"
                    />
                  </div>
                  <div className="space-y-1">
                    <div className="flex justify-between items-center">
                      <Label htmlFor="password" className="text-sm font-bold text-[#212121]">
                        {t("password")}
                      </Label>
                      <Link
                        href="/forgot-password"
                        className="text-xs text-[#0d47a1] hover:underline"
                      >
                        {t("forgotPassword")}
                      </Link>
                    </div>
                    <div className="relative">
                      <Input
                        id="password"
                        type={showPassword ? "text" : "password"}
                        placeholder={t("enterPassword")}
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="border-[#bdbdbd] rounded-none focus:border-[#0d47a1] focus:ring-[#0d47a1] pr-10"
                      />
                      <button
                        type="button"
                        className="absolute right-2 top-1/2 -translate-y-1/2 text-[#616161] hover:text-[#212121]"
                        onClick={() => setShowPassword(!showPassword)}
                      >
                        {showPassword ? (
                          <EyeOff className="h-4 w-4" />
                        ) : (
                          <Eye className="h-4 w-4" />
                        )}
                      </button>
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-[#0d47a1] text-white py-2 px-4 text-sm font-bold hover:bg-[#0a3d91] disabled:opacity-50"
                  >
                    {loading ? t("loggingIn") : t("login").toUpperCase()}
                  </button>
                </form>
              )}

              {/* OTP Login Form */}
              {loginMethod === "otp" && (
                <form onSubmit={handleOtpLogin} className="space-y-4">
                  <div className="space-y-1">
                    <Label htmlFor="mobile" className="text-sm font-bold text-[#212121]">
                      {t("mobile")}
                    </Label>
                    <div className="flex gap-2">
                      <Input
                        id="mobile"
                        type="tel"
                        placeholder={t("enterMobilePlaceholder")}
                        value={mobile}
                        onChange={(e) =>
                          setMobile(e.target.value.replace(/\D/g, "").slice(0, 10))
                        }
                        maxLength={10}
                        className="flex-1 border-[#bdbdbd] rounded-none focus:border-[#0d47a1] focus:ring-[#0d47a1]"
                      />
                      <button
                        type="button"
                        onClick={handleSendOtp}
                        disabled={mobile.length !== 10 || otpSent}
                        className="px-4 py-2 text-sm font-medium bg-[#ff6f00] text-white hover:bg-[#e65100] disabled:opacity-50"
                      >
                        {otpSent ? t("resend") : t("sendOtp")}
                      </button>
                    </div>
                  </div>

                  {otpSent && (
                    <div className="space-y-1">
                      <Label htmlFor="otp" className="text-sm font-bold text-[#212121]">
                        {t("enterOtp")}
                      </Label>
                      <Input
                        id="otp"
                        type="text"
                        placeholder={t("enterOtpHolder")}
                        value={otp}
                        onChange={(e) =>
                          setOtp(e.target.value.replace(/\D/g, "").slice(0, 6))
                        }
                        maxLength={6}
                        className="border-[#bdbdbd] rounded-none focus:border-[#0d47a1] focus:ring-[#0d47a1]"
                      />
                      <p className="text-xs text-[#616161]">
                        {t("demoOtp")}
                      </p>
                    </div>
                  )}

                  <button
                    type="submit"
                    className="w-full bg-[#0d47a1] text-white py-2 px-4 text-sm font-bold hover:bg-[#0a3d91]"
                  >
                    {t("login").toUpperCase()}
                  </button>
                </form>
              )}

              {/* Divider */}
              <div className="relative">
                <div className="absolute inset-0 flex items-center">
                  <span className="w-full border-t border-[#bdbdbd]" />
                </div>
                <div className="relative flex justify-center text-xs">
                  <span className="bg-white px-2 text-[#616161]">{t("or")}</span>
                </div>
              </div>

              {/* Quick Links */}
              <div className="space-y-2">
                <Link
                  href="/patient/ecard"
                  className="block w-full text-center py-2 px-4 text-sm font-medium border border-[#0d47a1] text-[#0d47a1] hover:bg-[#e3f2fd]"
                >
                  {t("generateEcard")}
                </Link>
                <p className="text-center text-sm text-[#616161]">
                  {t("dontHaveAccount")}{" "}
                  <Link href="/signup" className="text-[#0d47a1] hover:underline font-medium">
                    {t("registerHere")}
                  </Link>
                </p>
              </div>
            </div>
          </div>

          {/* Help text */}
          <div className="mt-4 text-center text-xs text-[#616161]">
            <p>{t("forAssistance")} {t("helplineText")}</p>
          </div>
        </div>
      </div>

      {/* Footer - exact SVBPH style */}
      <div className="bg-[#0a3d91] text-[#90caf9] text-[10px] border-t border-[#1565c0]">
        <div className="max-w-[1200px] mx-auto px-3 py-2 text-center">
          <p>&copy; {new Date().getFullYear()} SVBPH HMS. {t("copyright")}.</p>
        </div>
      </div>
    </div>
  );
}

export default function LoginPage() {
  return (
    <Providers>
      <Suspense fallback={<Loading />}>
        <LoginForm />
      </Suspense>
    </Providers>
  );
}
