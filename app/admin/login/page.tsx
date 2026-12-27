"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "@/lib/context/AuthContext";
import { useToast } from "@/lib/context/ToastContext";
import { Button } from "@/components/ui/Button";
import { HomePlateEmblem } from "@/components/brand/HomePlateLogo";
import {
  Lock,
  Mail,
  ArrowRight,
  AlertTriangle,
  KeyRound,
  Fingerprint,
} from "lucide-react";

export default function AdminLoginPage() {
  const router = useRouter();
  const { login } = useAuth();
  const { success, error: toastError } = useToast();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [securityPin, setSecurityPin] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage("");
    setIsLoading(true);

    const res = await login(email, password);
    setIsLoading(false);

    if (res.success) {
      success("Admin Authenticated", "Session established with elevated security privileges.");
      router.push("/admin");
    } else {
      setErrorMessage(res.error || "Invalid administrator credentials.");
      toastError("Access Denied", res.error || "Please verify credentials.");
    }
  };

  const handleQuickAdminLogin = async () => {
    setEmail("admin@homeplate.app");
    setPassword("password123");
    setIsLoading(true);
    const res = await login("admin@homeplate.app", "password123");
    setIsLoading(false);
    if (res.success) {
      success("Logged in as System Administrator");
      router.push("/admin");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 bg-[#FFE5B8] text-[#5D4B32]">
      <div className="max-w-md w-full space-y-6 bg-[#FFF8EC] p-8 sm:p-10 rounded-3xl border border-[#E4C99D] shadow-elevated relative overflow-hidden">
        <div className="text-center relative">
          <HomePlateEmblem size={92} className="mb-3" />
          <span className="inline-block px-3 py-0.5 rounded-full bg-[#F7D9A8] text-[#5D4B32] border border-[#E4C99D] text-[10px] font-poppins font-bold uppercase tracking-widest mb-1.5">
            Internal Operations Portal
          </span>
          <h1 className="text-2xl font-playfair font-bold text-[#453621] tracking-tight">
            Administrator Sign In
          </h1>
          <p className="text-xs font-lato text-[#7D6A4E] mt-1">
            Restricted access for HomePlate platform managers and food safety auditors.
          </p>
        </div>

        <div className="p-3.5 bg-[#FFE5B8]/60 border border-[#DFC086] rounded-2xl flex items-start gap-2.5 text-xs text-[#5D4B32]">
          <AlertTriangle className="w-4 h-4 text-[#95815A] shrink-0 mt-0.5" />
          <p className="text-[11px] leading-relaxed font-lato">
            All administrative sessions are logged and audited. Public admin registration is disabled.
          </p>
        </div>

        {errorMessage && (
          <div className="p-3 bg-[#F9E7E0] border border-[#DFBFB2] rounded-xl text-xs text-[#8E4A31]">
            {errorMessage}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-poppins font-semibold text-[#5D4B32] mb-1">
              Admin Email
            </label>
            <div className="relative">
              <Mail className="w-4 h-4 text-[#95815A] absolute left-3.5 top-3 pointer-events-none" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@homeplate.app"
                className="w-full bg-[#FFE5B8]/30 border border-[#CBB28A] rounded-xl pl-10 pr-4 py-2.5 text-xs text-[#5D4B32] placeholder:text-[#B8A582] focus:outline-none focus:border-[#95815A] focus:ring-2 focus:ring-[#95815A]/20"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-poppins font-semibold text-[#5D4B32] mb-1">
              Admin Security Password
            </label>
            <div className="relative">
              <Lock className="w-4 h-4 text-[#95815A] absolute left-3.5 top-3 pointer-events-none" />
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••••••"
                className="w-full bg-[#FFE5B8]/30 border border-[#CBB28A] rounded-xl pl-10 pr-4 py-2.5 text-xs text-[#5D4B32] placeholder:text-[#B8A582] focus:outline-none focus:border-[#95815A] focus:ring-2 focus:ring-[#95815A]/20"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-poppins font-semibold text-[#5D4B32] mb-1">
              Security Token / 2FA PIN (Optional for Demo)
            </label>
            <div className="relative">
              <KeyRound className="w-4 h-4 text-[#95815A] absolute left-3.5 top-3 pointer-events-none" />
              <input
                type="text"
                value={securityPin}
                onChange={(e) => setSecurityPin(e.target.value)}
                placeholder="Default: 9999"
                className="w-full bg-[#FFE5B8]/30 border border-[#CBB28A] rounded-xl pl-10 pr-4 py-2.5 text-xs text-[#5D4B32] placeholder:text-[#B8A582] focus:outline-none focus:border-[#95815A] focus:ring-2 focus:ring-[#95815A]/20 font-mono"
              />
            </div>
          </div>

          <Button type="submit" isLoading={isLoading} className="w-full py-3">
            Authenticate Session
            <ArrowRight className="w-4 h-4 ml-1.5" />
          </Button>
        </form>

        <div className="p-3 bg-[#F7D9A8]/50 border border-[#E4C99D] rounded-2xl">
          <p className="text-[11px] font-poppins font-semibold text-[#7D6A4E] mb-1.5 text-center">
            Fast Development Demo Access
          </p>
          <button
            type="button"
            onClick={handleQuickAdminLogin}
            className="w-full py-2 px-3 bg-[#FFF8EC] hover:bg-[#FFE5B8] border border-[#CBB28A] text-[#5D4B32] rounded-xl text-xs font-poppins font-medium transition flex items-center justify-between"
          >
            <span className="flex items-center gap-2">
              <Fingerprint className="w-4 h-4 text-[#95815A]" />
              <span>Sign in as Platform Administrator</span>
            </span>
            <span className="text-[10px] text-[#95815A] font-bold">Launch &rarr;</span>
          </button>
        </div>

        <div className="text-center pt-2">
          <Link
            href="/"
            className="text-xs font-poppins text-[#7D6A4E] hover:text-[#453621] transition font-medium"
          >
            &larr; Return to HomePlate Marketplace
          </Link>
        </div>
      </div>
    </div>
  );
}
