"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  ShieldCheck,
  ChefHat,
  Leaf,
  Mail,
  Lock,
  Eye,
  EyeOff,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  HeartHandshake,
  KeyRound,
} from "lucide-react";
import { useAuth } from "@/lib/context/AuthContext";
import { useToast } from "@/lib/context/ToastContext";
import { HomePlateLogo } from "@/components/brand/HomePlateLogo";

// Authentic homemade snacks promotional slides — every photo matches its exact title
const HOMEMADE_SNACKS_SLIDES = [
  {
    id: 1,
    title: "Authentic Andhra Avakaya Mango Pickle",
    subtitle: "Sun-cured raw mango & cold-pressed gingelly oil in traditional ceramic barni jars",
    category: "Homemade Pickles",
    cook: "Ammamma's Traditional Kitchen • Madhapur",
    badge: "Godavari Heirloom Recipe",
    image: "/images/foods/avakaya-pickle.jpg",
  },
  {
    id: 2,
    title: "Stone-Ground Kandi Podi (Gunpowder)",
    subtitle: "Roasted lentils, dry red chilies & cumin ground fresh to pair with hot ghee & rice",
    category: "Traditional Podis",
    cook: "Ammamma's Traditional Kitchen • Madhapur",
    badge: "100% Stone-Ground",
    image: "/images/foods/kandi-podi.jpg",
  },
  {
    id: 3,
    title: "Pure Cow Ghee Bellam Sunnundalu",
    subtitle: "Roasted urad dal laddus sweetened with organic jaggery and aromatic desi cow ghee",
    category: "Homemade Sweets",
    cook: "Ammamma's Traditional Kitchen • Madhapur",
    badge: "Pure Desi Cow Ghee",
    image: "/images/foods/bellam-sunnundalu.jpg",
  },
  {
    id: 4,
    title: "Crispy Homemade Murukku & Chekodilu",
    subtitle: "Hand-rolled golden rings seasoned with toasted sesame, cumin, and ajwain",
    category: "Traditional Savouries",
    cook: "Godavari Heritage Delicacies • Banjara Hills",
    badge: "Cold-Pressed Groundnut Oil",
    image: "/images/foods/chekodilu-murukulu.jpg",
  },
];

interface WelcomeLoginScreenProps {
  initialMethod?: "phone" | "email";
}

export const WelcomeLoginScreen: React.FC<WelcomeLoginScreenProps> = ({
  initialMethod = "phone",
}) => {
  const router = useRouter();
  const { login, loginWithOtp, sendOtp, loginWithGoogle } = useAuth();
  const { success, error: toastError } = useToast();

  const [mode, setMode] = useState<"phone" | "otp" | "email">(initialMethod);
  const [phoneNumber, setPhoneNumber] = useState("");
  const [otpCode, setOtpCode] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [otpCountdown, setOtpCountdown] = useState(0);
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % HOMEMADE_SNACKS_SLIDES.length);
    }, 5500);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (otpCountdown > 0) {
      const timer = setTimeout(() => setOtpCountdown((c) => c - 1), 1000);
      return () => clearTimeout(timer);
    }
  }, [otpCountdown]);

  const handlePhoneSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage("");

    const digits = phoneNumber.replace(/\D/g, "");
    if (digits.length < 10) {
      setErrorMessage("Please enter a valid 10-digit Indian mobile number.");
      return;
    }

    setIsLoading(true);
    const res = await sendOtp("+91" + digits.slice(-10));
    setIsLoading(false);

    if (res.success) {
      setMode("otp");
      setOtpCountdown(30);
      success("Verification Code Sent!", "Use demo OTP: 1234 to log in instantly.");
    } else {
      setErrorMessage(res.error || "Could not dispatch verification SMS. Please try again.");
    }
  };

  const handleOtpVerify = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage("");

    if (!otpCode.trim()) {
      setErrorMessage("Please enter the 4-digit verification code.");
      return;
    }

    setIsLoading(true);
    const res = await loginWithOtp(phoneNumber, otpCode.trim());
    setIsLoading(false);

    if (res.success) {
      success("Welcome to HomePlate!", "Signed in successfully.");
      router.push(res.redirectTo || "/");
    } else {
      setErrorMessage(res.error || "Invalid OTP code. Please enter demo code 1234.");
      toastError("Authentication Failed", "Please use verification code 1234.");
    }
  };

  const handleEmailSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage("");

    if (!email.trim()) {
      setErrorMessage("Please enter your registered email address.");
      return;
    }
    if (!password) {
      setErrorMessage("Please enter your password.");
      return;
    }

    setIsLoading(true);
    const res = await login(email.trim(), password);
    setIsLoading(false);

    if (res.success) {
      success("Welcome Back to HomePlate!", "Signed in successfully.");
      router.push(res.redirectTo || "/");
    } else {
      setErrorMessage(res.error || "Invalid credentials. Please verify your email and password.");
      toastError("Login Failed", res.error || "Please check your credentials.");
    }
  };

  const handleGoogleSignIn = async () => {
    setIsLoading(true);
    const res = await loginWithGoogle();
    setIsLoading(false);
    if (res.success) {
      success("Welcome to HomePlate!", "Signed in via Google.");
      router.push(res.redirectTo || "/");
    }
  };

  return (
    <div className="w-full min-h-[calc(100vh-100px)] bg-[#FFE5B8] flex items-center justify-center py-8 sm:py-12 px-3 sm:px-6 lg:px-8">
      <div className="w-full max-w-5xl bg-[#FFF8EC] rounded-3xl shadow-elevated border border-[#E4C99D] overflow-hidden grid grid-cols-1 lg:grid-cols-12">
        {/* LEFT COLUMN: AUTHENTIC HOMEMADE FOOD SHOWCASE */}
        <div className="lg:col-span-6 relative bg-[#453621] text-[#FFF8EC] min-h-[320px] sm:min-h-[420px] lg:min-h-[600px] flex flex-col justify-between overflow-hidden">
          {HOMEMADE_SNACKS_SLIDES.map((slide, idx) => (
            <div
              key={slide.id}
              className={
                "absolute inset-0 transition-opacity duration-1000 ease-in-out " +
                (idx === currentSlide
                  ? "opacity-100 scale-100"
                  : "opacity-0 scale-105 pointer-events-none")
              }
            >
              <Image
                src={slide.image}
                alt={slide.title}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                priority={idx === 0}
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#352A1B]/90 via-[#352A1B]/35 to-[#352A1B]/25" />
            </div>
          ))}

          <div className="relative z-10 p-5 sm:p-7 flex items-center justify-between">
            <div className="flex items-center gap-2 bg-[#352A1B]/55 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-[#FFE5B8]/30">
              <Leaf className="w-3.5 h-3.5 text-[#FFE5B8]" />
              <span className="text-[10px] font-poppins font-semibold text-[#FFF8EC] tracking-[0.14em] uppercase">
                Fresh • Flavorful • Organic
              </span>
            </div>

            <span className="text-xs font-poppins font-medium text-[#FFE5B8] bg-[#352A1B]/45 backdrop-blur-md px-2.5 py-1 rounded-full border border-[#FFE5B8]/20">
              {currentSlide + 1} / {HOMEMADE_SNACKS_SLIDES.length}
            </span>
          </div>

          <div className="relative z-10 p-5 sm:p-8 space-y-3">
            <span className="inline-block text-[10px] font-poppins font-semibold uppercase tracking-[0.14em] bg-[#95815A] text-[#FFF8EC] px-3 py-1 rounded-full">
              {HOMEMADE_SNACKS_SLIDES[currentSlide].category}
            </span>

            <h2 className="text-xl sm:text-2xl font-playfair font-bold text-[#FFF8EC] tracking-tight leading-snug">
              {HOMEMADE_SNACKS_SLIDES[currentSlide].title}
            </h2>

            <p className="text-xs sm:text-sm font-lato text-[#FFE5B8]/90 line-clamp-2 leading-relaxed">
              {HOMEMADE_SNACKS_SLIDES[currentSlide].subtitle}
            </p>

            <div className="pt-2 flex items-center justify-between border-t border-[#FFE5B8]/20 text-[11px] text-[#F7D9A8]">
              <span className="font-medium text-[#FFF8EC] flex items-center gap-1.5">
                <ChefHat className="w-3.5 h-3.5 text-[#FFE5B8]" />
                {HOMEMADE_SNACKS_SLIDES[currentSlide].cook}
              </span>
              <span className="hidden sm:inline-block text-[#FFE5B8] font-medium">
                {HOMEMADE_SNACKS_SLIDES[currentSlide].badge}
              </span>
            </div>

            <div className="flex items-center justify-between pt-2">
              <div className="flex items-center gap-1.5">
                {HOMEMADE_SNACKS_SLIDES.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setCurrentSlide(i)}
                    aria-label={"Go to slide " + (i + 1)}
                    className={
                      "h-1.5 rounded-full transition-all duration-300 " +
                      (i === currentSlide
                        ? "w-6 bg-[#FFE5B8]"
                        : "w-1.5 bg-[#FFF8EC]/40 hover:bg-[#FFF8EC]/80")
                    }
                  />
                ))}
              </div>

              <div className="flex items-center gap-1.5">
                <button
                  onClick={() =>
                    setCurrentSlide(
                      (prev) => (prev - 1 + HOMEMADE_SNACKS_SLIDES.length) % HOMEMADE_SNACKS_SLIDES.length
                    )
                  }
                  aria-label="Previous Slide"
                  className="p-1.5 rounded-full bg-[#352A1B]/50 hover:bg-[#95815A] transition text-[#FFF8EC] border border-[#FFE5B8]/25"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  onClick={() =>
                    setCurrentSlide((prev) => (prev + 1) % HOMEMADE_SNACKS_SLIDES.length)
                  }
                  aria-label="Next Slide"
                  className="p-1.5 rounded-full bg-[#352A1B]/50 hover:bg-[#95815A] transition text-[#FFF8EC] border border-[#FFE5B8]/25"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: LOGIN & SIGNUP PANEL */}
        <div className="lg:col-span-6 p-6 sm:p-10 flex flex-col justify-center bg-[#FFF8EC]">
          <HomePlateLogo size={54} />

          <div className="mt-6 space-y-1.5">
            <h1 className="text-2xl sm:text-3xl font-playfair font-bold text-[#453621] tracking-tight leading-tight">
              Discover the Taste of Homemade
            </h1>
            <p className="text-sm font-lato text-[#7D6A4E]">
              Sign in to order homemade food online from local home chefs — fresh, flavorful, and organic.
            </p>
          </div>

          {errorMessage && (
            <div className="mt-4 p-3 rounded-xl bg-[#F9E7E0] border border-[#DFBFB2] text-xs font-lato text-[#8E4A31] flex items-start gap-2">
              <span className="font-bold">•</span>
              <span>{errorMessage}</span>
            </div>
          )}

          {mode === "phone" && (
            <form onSubmit={handlePhoneSubmit} className="mt-6 space-y-4">
              <div>
                <label className="block text-xs font-poppins font-semibold text-[#5D4B32] uppercase tracking-wider mb-1.5">
                  Phone Number
                </label>
                <div className="relative flex items-center rounded-xl border border-[#CBB28A] focus-within:border-[#95815A] focus-within:ring-2 focus-within:ring-[#95815A]/20 transition-all bg-[#FFF8EC] overflow-hidden">
                  <div className="flex items-center gap-1.5 px-3 py-3 bg-[#F7D9A8]/65 border-r border-[#E4C99D] select-none text-xs font-poppins font-semibold text-[#5D4B32]">
                    <span className="text-sm">🇮🇳</span>
                    <span>+91</span>
                  </div>
                  <input
                    type="tel"
                    id="welcome-phone-input"
                    value={phoneNumber}
                    onChange={(e) => setPhoneNumber(e.target.value.replace(/\D/g, "").slice(0, 10))}
                    placeholder="Enter 10-digit mobile number"
                    className="w-full px-3.5 py-3 text-sm bg-transparent text-[#5D4B32] placeholder:text-[#B8A582] focus:outline-none font-lato"
                    autoFocus
                  />
                </div>
              </div>

              <div className="flex items-center justify-between">
                <label className="flex items-center gap-2 cursor-pointer text-xs font-lato text-[#7D6A4E] select-none">
                  <input
                    type="checkbox"
                    id="welcome-remember-me"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    className="w-4 h-4 rounded accent-[#95815A] border-[#CBB28A] cursor-pointer"
                  />
                  <span>Remember me on this device</span>
                </label>
              </div>

              <button
                type="submit"
                id="welcome-continue-btn"
                disabled={isLoading || phoneNumber.replace(/\D/g, "").length < 10}
                className="w-full py-3.5 px-4 rounded-xl bg-[#95815A] hover:bg-[#7A6947] text-[#FFF8EC] font-poppins font-medium text-sm shadow-warm active:scale-[0.99] transition disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                {isLoading ? (
                  <span>Sending Code...</span>
                ) : (
                  <>
                    <span>Continue</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>

              <div className="relative my-4">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-[#E4C99D]" />
                </div>
                <div className="relative flex justify-center text-xs">
                  <span className="bg-[#FFF8EC] px-3 text-[#95815A] font-lato">or</span>
                </div>
              </div>

              <div className="space-y-2.5">
                <button
                  type="button"
                  id="welcome-google-btn"
                  onClick={handleGoogleSignIn}
                  disabled={isLoading}
                  className="w-full py-3 px-4 rounded-xl border border-[#CBB28A] bg-[#FFF8EC] hover:bg-[#F7D9A8]/60 text-[#5D4B32] font-poppins font-medium text-xs transition flex items-center justify-center gap-3"
                >
                  <svg className="w-4 h-4" viewBox="0 0 24 24">
                    <path fill="#4285F4" d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.66-5.17 3.66-9.17z" />
                    <path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.1-6.72-4.93H1.25v3.15C3.26 21.36 7.36 24 12 24z" />
                    <path fill="#FBBC05" d="M5.28 14.27c-.25-.72-.38-1.49-.38-2.27s.13-1.55.38-2.27V6.58H1.25C.45 8.18 0 10.04 0 12s.45 3.82 1.25 5.42l4.03-3.15z" />
                    <path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.36 0 3.26 2.64 1.25 6.58l4.03 3.15c.95-2.83 3.6-4.98 6.72-4.98z" />
                  </svg>
                  <span>Continue with Google</span>
                </button>

                <button
                  type="button"
                  id="welcome-email-toggle-btn"
                  onClick={() => setMode("email")}
                  className="w-full py-3 px-4 rounded-xl border border-[#CBB28A] bg-[#FFF8EC] hover:bg-[#F7D9A8]/60 text-[#5D4B32] font-poppins font-medium text-xs transition flex items-center justify-center gap-2.5"
                >
                  <Mail className="w-4 h-4 text-[#95815A]" />
                  <span>Continue with Email</span>
                </button>
              </div>

              <p className="text-[11px] font-lato text-[#7D6A4E] text-center pt-2 leading-relaxed">
                By continuing, you agree to HomePlate&apos;s{" "}
                <Link href="/terms" className="text-[#5D4B32] underline hover:text-[#95815A] transition">
                  Terms of Service
                </Link>{" "}
                &amp;{" "}
                <Link href="/privacy" className="text-[#5D4B32] underline hover:text-[#95815A] transition">
                  Privacy Policy
                </Link>
              </p>

              <div className="pt-3 border-t border-[#E4C99D] text-center">
                <Link
                  href="/foods"
                  id="welcome-guest-explore-btn"
                  className="text-xs font-poppins font-semibold text-[#5D4B32] hover:text-[#95815A] transition inline-flex items-center gap-1.5"
                >
                  <span>Browse homemade snacks as Guest</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </form>
          )}

          {mode === "otp" && (
            <form onSubmit={handleOtpVerify} className="mt-6 space-y-4">
              <div className="p-3.5 rounded-xl bg-[#FFE5B8]/60 border border-[#E4C99D] text-xs text-[#5D4B32] flex items-center justify-between">
                <div>
                  <p className="font-poppins font-semibold">Code sent to +91 {phoneNumber}</p>
                  <p className="text-[11px] text-[#7D6A4E]">Demo verification code: 1234</p>
                </div>
                <button
                  type="button"
                  onClick={() => setMode("phone")}
                  className="text-[11px] font-poppins font-semibold text-[#95815A] hover:underline"
                >
                  Edit Number
                </button>
              </div>

              <div>
                <label className="block text-xs font-poppins font-semibold text-[#5D4B32] mb-1.5">
                  Enter 4-Digit Verification Code
                </label>
                <div className="relative">
                  <KeyRound className="w-4 h-4 text-[#95815A] absolute left-3.5 top-3.5" />
                  <input
                    type="text"
                    maxLength={4}
                    value={otpCode}
                    onChange={(e) => setOtpCode(e.target.value.replace(/\D/g, "").slice(0, 4))}
                    placeholder="1 2 3 4"
                    className="w-full pl-10 pr-4 py-3 rounded-xl border border-[#CBB28A] bg-[#FFF8EC] focus:border-[#95815A] focus:ring-2 focus:ring-[#95815A]/20 text-center tracking-widest text-lg font-bold font-poppins text-[#453621] focus:outline-none"
                    autoFocus
                  />
                </div>
              </div>

              <div className="flex items-center justify-between text-xs font-lato">
                <span className="text-[#7D6A4E]">Didn&apos;t receive code?</span>
                {otpCountdown > 0 ? (
                  <span className="text-[#95815A]">Resend in {otpCountdown}s</span>
                ) : (
                  <button
                    type="button"
                    onClick={async () => {
                      setOtpCountdown(30);
                      await sendOtp("+91" + phoneNumber);
                      success("Code Resent!", "Use demo OTP: 1234");
                    }}
                    className="text-[#5D4B32] font-semibold hover:underline"
                  >
                    Resend Code
                  </button>
                )}
              </div>

              <button
                type="submit"
                disabled={isLoading || otpCode.length < 4}
                className="w-full py-3.5 px-4 rounded-xl bg-[#95815A] hover:bg-[#7A6947] text-[#FFF8EC] font-poppins font-medium text-sm shadow-warm transition disabled:opacity-50 flex items-center justify-center gap-2"
              >
                {isLoading ? (
                  <span>Verifying...</span>
                ) : (
                  <>
                    <span>Verify &amp; Continue</span>
                    <CheckCircle2 className="w-4 h-4" />
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={() => setMode("phone")}
                className="w-full py-2.5 text-xs font-poppins font-medium text-[#7D6A4E] hover:text-[#453621] transition text-center"
              >
                ← Back to Phone Number
              </button>
            </form>
          )}

          {mode === "email" && (
            <form onSubmit={handleEmailSubmit} className="mt-6 space-y-4">
              <div>
                <label className="block text-xs font-poppins font-semibold text-[#5D4B32] mb-1">
                  Email Address
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-[#95815A] absolute left-3.5 top-3" />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="e.g. rahul@example.com"
                    className="w-full pl-10 pr-4 py-2.5 text-xs rounded-xl border border-[#CBB28A] bg-[#FFF8EC] text-[#5D4B32] placeholder:text-[#B8A582] focus:border-[#95815A] focus:ring-2 focus:ring-[#95815A]/20 focus:outline-none font-lato"
                    autoFocus
                  />
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="text-xs font-poppins font-semibold text-[#5D4B32]">
                    Password
                  </label>
                  <Link href="/forgot-password" className="text-[11px] font-lato text-[#95815A] hover:underline">
                    Forgot Password?
                  </Link>
                </div>
                <div className="relative">
                  <Lock className="w-4 h-4 text-[#95815A] absolute left-3.5 top-3" />
                  <input
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter your password"
                    className="w-full pl-10 pr-10 py-2.5 text-xs rounded-xl border border-[#CBB28A] bg-[#FFF8EC] text-[#5D4B32] placeholder:text-[#B8A582] focus:border-[#95815A] focus:ring-2 focus:ring-[#95815A]/20 focus:outline-none font-lato"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3.5 top-3 text-[#95815A] hover:text-[#453621]"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <label className="flex items-center gap-2 cursor-pointer text-xs font-lato text-[#7D6A4E] select-none">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    className="w-4 h-4 rounded accent-[#95815A] border-[#CBB28A] cursor-pointer"
                  />
                  <span>Remember me on this device</span>
                </label>
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="w-full py-3.5 px-4 rounded-xl bg-[#95815A] hover:bg-[#7A6947] text-[#FFF8EC] font-poppins font-medium text-sm shadow-warm transition disabled:opacity-50 flex items-center justify-center gap-2"
              >
                {isLoading ? <span>Signing In...</span> : <span>Sign In</span>}
              </button>

              <div className="text-center pt-2 space-y-2">
                <button
                  type="button"
                  onClick={() => setMode("phone")}
                  className="text-xs font-poppins font-semibold text-[#95815A] hover:underline"
                >
                  ← Use Phone Number OTP instead
                </button>

                <p className="text-xs font-lato text-[#7D6A4E]">
                  New to HomePlate?{" "}
                  <Link href="/register" className="font-semibold text-[#453621] hover:text-[#95815A] underline">
                    Create Customer Account
                  </Link>
                </p>
              </div>
            </form>
          )}

          <div className="mt-8 pt-5 border-t border-[#E4C99D] grid grid-cols-3 gap-2 text-center">
            <div className="flex flex-col items-center">
              <ShieldCheck className="w-4 h-4 text-[#95815A]" />
              <span className="text-[10px] font-poppins font-medium text-[#5D4B32] mt-1">FSSAI Kitchens</span>
            </div>
            <div className="flex flex-col items-center">
              <Leaf className="w-4 h-4 text-[#95815A]" />
              <span className="text-[10px] font-poppins font-medium text-[#5D4B32] mt-1">Zero Preservatives</span>
            </div>
            <div className="flex flex-col items-center">
              <HeartHandshake className="w-4 h-4 text-[#95815A]" />
              <span className="text-[10px] font-poppins font-medium text-[#5D4B32] mt-1">Local Delivery</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
