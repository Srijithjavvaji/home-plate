"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useToast } from "@/lib/context/ToastContext";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import {
  UtensilsCrossed,
  Lock,
  KeyRound,
  CheckCircle2,
  ArrowRight,
  ShieldCheck,
} from "lucide-react";

export default function ResetPasswordPage() {
  const router = useRouter();
  const { success, error: toastError } = useToast();

  const [code, setCode] = useState("1234");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (code !== "1234" && code !== "4321") {
      toastError("Invalid Code", "Please enter valid verification code 1234.");
      return;
    }

    if (newPassword.length < 6) {
      toastError("Password Short", "Password must be at least 6 characters.");
      return;
    }

    if (newPassword !== confirmPassword) {
      toastError("Password Mismatch", "Passwords do not match.");
      return;
    }

    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      setIsSuccess(true);
      success("Password Reset!", "Your account password has been updated.");
    }, 700);
  };

  return (
    <div className="min-h-[85vh] flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 bg-[#FFE5B8]">
      <div className="max-w-md w-full space-y-6 bg-[#FFF8EC] p-7 sm:p-9 rounded-3xl border border-[#E4C99D] shadow-card">
        {/* Header */}
        <div className="text-center">
          <Link href="/" className="inline-block">
            <div className="w-13 h-13 rounded-2xl bg-[#95815A] flex items-center justify-center text-white mx-auto shadow-md shadow-[#95815A]/25 mb-3 hover:scale-105 transition-transform">
              <KeyRound className="w-7 h-7" />
            </div>
          </Link>
          <h1 className="text-2xl font-extrabold text-[#453621] tracking-tight">
            Create New Password
          </h1>
          <p className="text-xs text-[#7D6A4E] mt-1">
            Choose a strong new password for your HomePlate account
          </p>
        </div>

        {isSuccess ? (
          <div className="text-center py-6 space-y-4">
            <div className="w-16 h-16 rounded-full bg-[#E3EBD8] text-[#5C6E4D] flex items-center justify-center mx-auto shadow-sm">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <div className="space-y-1">
              <h2 className="text-lg font-bold text-[#453621]">
                Password Successfully Reset
              </h2>
              <p className="text-xs text-[#6E5A3E] max-w-xs mx-auto">
                You can now sign in with your updated credentials.
              </p>
            </div>
            <div className="pt-2">
              <Link
                href="/login"
                className="w-full inline-flex items-center justify-center gap-2 py-3 px-6 bg-[#95815A] hover:bg-[#7A6947] text-white rounded-xl text-xs font-bold transition shadow-md"
              >
                <span>Proceed to Sign In</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="p-3 bg-[#FFE5B8]/65 border border-[#DFC086] rounded-xl text-xs text-amber-900">
              <span className="font-bold">Demo Verification Code:</span> Use <strong>1234</strong>
            </div>

            <Input
              label="Verification Code / OTP"
              type="text"
              required
              value={code}
              onChange={(e) => setCode(e.target.value)}
              placeholder="1234"
              className="font-mono tracking-widest text-center"
            />

            <Input
              label="New Password"
              type="password"
              required
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              placeholder="••••••••"
              leftIcon={<Lock className="w-4 h-4 text-[#95815A]" />}
              helperText="Minimum 6 characters with mixed letters and numbers"
            />

            <Input
              label="Confirm New Password"
              type="password"
              required
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="••••••••"
              leftIcon={<Lock className="w-4 h-4 text-[#95815A]" />}
            />

            <Button
              type="submit"
              isLoading={isLoading}
              className="w-full py-3 bg-[#95815A] hover:bg-[#7A6947] text-white font-bold rounded-xl shadow-md shadow-orange-600/20"
            >
              Update Password
              <ArrowRight className="w-4 h-4 ml-1.5" />
            </Button>
          </form>
        )}
      </div>
    </div>
  );
}
