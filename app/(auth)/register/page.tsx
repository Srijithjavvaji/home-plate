"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "@/lib/context/AuthContext";
import { useToast } from "@/lib/context/ToastContext";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { HomePlateLogo } from "@/components/brand/HomePlateLogo";
import {
  Lock,
  Mail,
  User,
  Phone,
  ArrowRight,
  CheckCircle2,
  ShieldCheck,
  ChefHat,
  Sparkles,
} from "lucide-react";

export default function RegisterPage() {
  const router = useRouter();
  const { register, sendOtp } = useAuth();
  const { success, error: toastError } = useToast();

  const [step, setStep] = useState<"form" | "otp">("form");

  // Form Fields
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [agreeTerms, setAgreeTerms] = useState(false);

  // OTP Fields
  const [otp, setOtp] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  // Real-time password strength calculation
  const getPasswordStrength = () => {
    if (!password) return { label: "", color: "" };
    if (password.length < 6) return { label: "Too weak (minimum 6 characters)", color: "text-rose-600" };
    if (password.length >= 8 && /[A-Z]/.test(password) && /[0-9]/.test(password)) {
      return { label: "Strong password", color: "text-[#5C6E4D]" };
    }
    return { label: "Moderate password", color: "text-amber-600" };
  };

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage("");

    if (!agreeTerms) {
      setErrorMessage("Please accept the Terms of Service & Privacy Policy.");
      return;
    }

    if (password.length < 6) {
      setErrorMessage("Password must be at least 6 characters long.");
      return;
    }

    if (password !== confirmPassword) {
      setErrorMessage("Passwords do not match.");
      return;
    }

    if (!phone || phone.length < 10) {
      setErrorMessage("Please enter a valid 10-digit mobile number.");
      return;
    }

    // Advance to OTP Verification
    setIsLoading(true);
    const otpRes = await sendOtp(phone);
    setIsLoading(false);

    if (otpRes.success) {
      setStep("otp");
      success("Verification Code Sent!", "Use demo code: 1234");
    } else {
      setErrorMessage("Failed to send verification SMS.");
    }
  };

  const handleOtpVerify = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage("");

    if (otp !== "1234" && otp !== "4321") {
      setErrorMessage("Invalid OTP. Please enter demo code: 1234");
      return;
    }

    setIsLoading(true);
    const res = await register({
      fullName,
      email,
      phone,
      role: "customer",
      password,
    });
    setIsLoading(false);

    if (res.success) {
      success("Welcome to HomePlate!", "Your customer account has been created.");
      router.push("/");
    } else {
      setErrorMessage(res.error || "Registration failed. Please try again.");
      toastError("Signup Error", res.error || "Could not complete registration.");
    }
  };

  const strength = getPasswordStrength();

  return (
    <div className="min-h-[92vh] flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 bg-[#FFE5B8]">
      <div className="max-w-md w-full space-y-6 bg-[#FFF8EC] p-7 sm:p-9 rounded-3xl border border-[#E4C99D] shadow-card">
        {/* Brand Header */}
        <div className="text-center">
          <Link href="/" className="inline-flex justify-center mb-3">
            <HomePlateLogo size={54} />
          </Link>
          <div className="flex items-center justify-center gap-1.5 text-xs font-bold text-[#5D4B32] bg-[#F7D9A8]/70 w-fit mx-auto px-3 py-0.5 rounded-full mb-1.5">
            <Sparkles className="w-3.5 h-3.5 text-[#95815A]" />
            <span>Join HomePlate Family</span>
          </div>
          <h1 className="text-2xl font-extrabold text-[#453621] tracking-tight">
            Create Customer Account
          </h1>
          <p className="text-xs text-[#7D6A4E] mt-1">
            Discover homemade goodness delivered fresh across Hyderabad.
          </p>
        </div>

        {/* Error Alert */}
        {errorMessage && (
          <div className="p-3 bg-rose-50 border border-rose-200 rounded-xl text-xs text-rose-700">
            {errorMessage}
          </div>
        )}

        {step === "form" ? (
          <form onSubmit={handleFormSubmit} className="space-y-4">
            <Input
              label="Full Name"
              type="text"
              required
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder="e.g. Rahul Sharma"
              leftIcon={<User className="w-4 h-4 text-[#95815A]" />}
            />

            <Input
              label="Email Address"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              leftIcon={<Mail className="w-4 h-4 text-[#95815A]" />}
            />

            <Input
              label="Mobile Number"
              type="tel"
              required
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="9876543210"
              leftIcon={<Phone className="w-4 h-4 text-[#95815A]" />}
              helperText="Used for delivery order updates and OTP confirmation"
            />

            <div>
              <Input
                label="Create Password"
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                leftIcon={<Lock className="w-4 h-4 text-[#95815A]" />}
              />
              {strength.label && (
                <p className={`text-[11px] font-semibold mt-1 ${strength.color}`}>
                  {strength.label}
                </p>
              )}
            </div>

            <Input
              label="Confirm Password"
              type="password"
              required
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="••••••••"
              leftIcon={<Lock className="w-4 h-4 text-[#95815A]" />}
            />

            {/* Terms acceptance */}
            <label className="flex items-start gap-2.5 pt-1 cursor-pointer">
              <input
                type="checkbox"
                checked={agreeTerms}
                onChange={(e) => setAgreeTerms(e.target.checked)}
                className="mt-0.5 rounded border-stone-300 text-[#95815A] focus:ring-orange-500"
              />
              <span className="text-xs text-[#6E5A3E] leading-snug">
                I agree to HomePlate&apos;s{" "}
                <Link href="/terms" className="text-[#95815A] underline font-semibold">
                  Terms of Service
                </Link>{" "}
                and{" "}
                <Link href="/privacy" className="text-[#95815A] underline font-semibold">
                  Privacy Policy
                </Link>
                .
              </span>
            </label>

            <Button
              type="submit"
              isLoading={isLoading}
              className="w-full py-3 bg-[#95815A] hover:bg-[#7A6947] text-white font-bold rounded-xl shadow-md shadow-orange-600/20"
            >
              Verify Mobile & Continue
              <ArrowRight className="w-4 h-4 ml-1.5" />
            </Button>
          </form>
        ) : (
          /* Step 2: OTP Verification */
          <form onSubmit={handleOtpVerify} className="space-y-4">
            <div className="p-3 bg-[#FFE5B8]/65 border border-[#DFC086] rounded-2xl text-xs text-amber-900 space-y-1">
              <p className="font-bold">Mobile Verification Code Sent</p>
              <p>We sent a 4-digit verification code to <strong>{phone}</strong>.</p>
              <p className="font-semibold text-[#5D4B32]">Demo Code: 1234</p>
            </div>

            <Input
              label="Enter 4-Digit OTP"
              type="text"
              maxLength={4}
              required
              value={otp}
              onChange={(e) => setOtp(e.target.value)}
              placeholder="1234"
              className="text-center text-xl tracking-widest font-mono"
            />

            <Button
              type="submit"
              isLoading={isLoading}
              className="w-full py-3 bg-[#95815A] hover:bg-[#7A6947] text-white font-bold rounded-xl shadow-md"
            >
              Confirm & Complete Signup
              <CheckCircle2 className="w-4 h-4 ml-1.5" />
            </Button>

            <div className="flex items-center justify-between text-xs pt-1">
              <button
                type="button"
                onClick={() => setStep("form")}
                className="text-[#7D6A4E] hover:text-[#5D4B32] font-medium"
              >
                &larr; Edit Details
              </button>
              <button
                type="button"
                onClick={() => success("New OTP Sent!", "Use demo code: 1234")}
                className="text-[#95815A] hover:text-[#5D4B32] font-semibold underline"
              >
                Resend Code
              </button>
            </div>
          </form>
        )}

        {/* Home Cook Banner */}
        <div className="p-3.5 bg-[#F7D9A8]/70/70 rounded-2xl border border-[#CBB28A]/80 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <ChefHat className="w-5 h-5 text-[#95815A] shrink-0" />
            <div>
              <p className="text-xs font-bold text-[#453621]">Are you a Home Cook?</p>
              <p className="text-[11px] text-[#6E5A3E]">Sell homemade food & earn directly</p>
            </div>
          </div>
          <Link
            href="/seller/register"
            className="px-3 py-1 bg-[#FFF8EC] hover:bg-[#F7D9A8] text-[#5D4B32] text-xs font-bold rounded-lg border border-[#CBB28A] transition"
          >
            Join as Cook &rarr;
          </Link>
        </div>

        {/* Footer */}
        <div className="text-center pt-2 border-t border-stone-100">
          <p className="text-xs text-[#6E5A3E]">
            Already have an account?{" "}
            <Link href="/login" className="font-bold text-[#95815A] hover:text-[#5D4B32] hover:underline">
              Sign In
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
