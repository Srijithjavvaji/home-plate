"use client";

import React, { useState, Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useAuth } from "@/lib/context/AuthContext";
import { Button } from "@/components/ui/Button";
import {
  ChefHat,
  CheckCircle2,
  Clock,
  AlertCircle,
  FileText,
  Upload,
  ArrowRight,
  PhoneCall,
  ShieldCheck,
  RotateCcw,
  HelpCircle,
  XCircle,
} from "lucide-react";

function SellerApplicationStatusContent() {
  const searchParams = useSearchParams();
  const queryStatus = searchParams.get("status");

  const { user, seller } = useAuth();

  // Active status preference: query param overrides context for demo testing
  const [activeStatus, setActiveStatus] = useState<"pending" | "fssai_pending" | "approved" | "rejected" | "suspended">(
    (queryStatus as any) || (seller?.status as any) || "pending"
  );

  return (
    <div className="min-h-screen bg-[#FFE5B8] py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-2xl mx-auto space-y-6">
        {/* Brand Header */}
        <div className="text-center space-y-1">
          <div className="w-13 h-13 rounded-2xl bg-[#95815A] flex items-center justify-center text-white mx-auto shadow-md shadow-[#95815A]/25 mb-3">
            <ChefHat className="w-7 h-7" />
          </div>
          <span className="inline-block text-xs font-bold uppercase tracking-wider text-[#5D4B32] bg-[#F7D9A8] px-3 py-0.5 rounded-full">
            HomePlate Partner Onboarding
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#453621]">
            Seller Application Status
          </h1>
          <p className="text-xs text-[#7D6A4E]">
            Track your home kitchen onboarding and FSSAI food safety verification
          </p>
        </div>

        {/* 4-Stage Progress Tracker */}
        <div className="bg-[#FFF8EC] rounded-3xl border border-[#E4C99D] p-6 shadow-card space-y-4">
          <h2 className="text-xs font-bold text-[#7D6A4E] uppercase tracking-wider">
            Onboarding Milestones
          </h2>

          <div className="space-y-4">
            {/* Step 1 */}
            <div className="flex items-start gap-3">
              <div className="w-7 h-7 rounded-full bg-[#E3EBD8] text-[#5C6E4D] flex items-center justify-center shrink-0 mt-0.5">
                <CheckCircle2 className="w-4 h-4" />
              </div>
              <div className="flex-1">
                <p className="text-xs font-bold text-[#453621]">1. Kitchen Registration Submitted</p>
                <p className="text-[11px] text-[#7D6A4E]">Basic kitchen details, menu specialties, and address registered.</p>
              </div>
              <span className="text-[10px] font-bold text-[#4C603F] bg-[#EEF2E8] px-2 py-0.5 rounded">Completed</span>
            </div>

            {/* Step 2 */}
            <div className="flex items-start gap-3">
              <div className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 mt-0.5 ${
                activeStatus === "approved"
                  ? "bg-[#E3EBD8] text-[#5C6E4D]"
                  : activeStatus === "rejected"
                  ? "bg-rose-100 text-rose-600"
                  : "bg-[#F7D9A8] text-amber-600"
              }`}>
                {activeStatus === "approved" ? (
                  <CheckCircle2 className="w-4 h-4" />
                ) : activeStatus === "rejected" ? (
                  <XCircle className="w-4 h-4" />
                ) : (
                  <Clock className="w-4 h-4" />
                )}
              </div>
              <div className="flex-1">
                <p className="text-xs font-bold text-[#453621]">2. FSSAI & Document Verification</p>
                <p className="text-[11px] text-[#7D6A4E]">Audit of 14-digit FSSAI certificate and government ID proofs.</p>
              </div>
              <span className={`text-[10px] font-bold px-2 py-0.5 rounded ${
                activeStatus === "approved"
                  ? "bg-[#EEF2E8] text-[#4C603F]"
                  : activeStatus === "rejected"
                  ? "bg-rose-50 text-rose-700"
                  : "bg-[#FFE5B8]/65 text-amber-700"
              }`}>
                {activeStatus === "approved"
                  ? "Verified"
                  : activeStatus === "rejected"
                  ? "Action Required"
                  : "Under Review"}
              </span>
            </div>

            {/* Step 3 */}
            <div className="flex items-start gap-3">
              <div className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 mt-0.5 ${
                activeStatus === "approved" ? "bg-[#E3EBD8] text-[#5C6E4D]" : "bg-[#F7D9A8]/65 text-[#95815A]"
              }`}>
                {activeStatus === "approved" ? <CheckCircle2 className="w-4 h-4" /> : <Clock className="w-4 h-4" />}
              </div>
              <div className="flex-1">
                <p className="text-xs font-bold text-[#453621]">3. Kitchen Hygiene & Sample Taste Audit</p>
                <p className="text-[11px] text-[#7D6A4E]">Quality briefing with HomePlate culinary safety supervisor.</p>
              </div>
              <span className={`text-[10px] font-bold px-2 py-0.5 rounded ${
                activeStatus === "approved" ? "bg-[#EEF2E8] text-[#4C603F]" : "bg-[#F7D9A8]/65 text-[#7D6A4E]"
              }`}>
                {activeStatus === "approved" ? "Approved" : "Upcoming"}
              </span>
            </div>

            {/* Step 4 */}
            <div className="flex items-start gap-3">
              <div className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 mt-0.5 ${
                activeStatus === "approved" ? "bg-[#E3EBD8] text-[#5C6E4D]" : "bg-[#F7D9A8]/65 text-[#95815A]"
              }`}>
                <ChefHat className="w-4 h-4" />
              </div>
              <div className="flex-1">
                <p className="text-xs font-bold text-[#453621]">4. Live on HomePlate Hyderabad</p>
                <p className="text-[11px] text-[#7D6A4E]">Accept customer orders, dispatch batches, receive payouts.</p>
              </div>
              <span className={`text-[10px] font-bold px-2 py-0.5 rounded ${
                activeStatus === "approved" ? "bg-[#EEF2E8] text-[#4C603F]" : "bg-[#F7D9A8]/65 text-[#7D6A4E]"
              }`}>
                {activeStatus === "approved" ? "Active" : "Locked"}
              </span>
            </div>
          </div>
        </div>

        {/* Dynamic Status Card */}
        {activeStatus === "pending" && (
          <div className="bg-[#FFF8EC] rounded-3xl border border-[#DFC086] p-6 sm:p-8 shadow-card text-center space-y-4">
            <div className="w-14 h-14 rounded-full bg-[#F7D9A8] text-amber-600 flex items-center justify-center mx-auto">
              <Clock className="w-7 h-7" />
            </div>
            <div className="space-y-1">
              <span className="text-[11px] font-bold uppercase tracking-wider text-amber-800 bg-[#F7D9A8] px-3 py-1 rounded-full">
                Status: Application Under Review
              </span>
              <h3 className="text-xl font-bold text-[#453621] mt-2">
                Your Kitchen Application is Being Audited
              </h3>
              <p className="text-xs text-[#6E5A3E] max-w-md mx-auto leading-relaxed">
                Thank you for applying to sell with HomePlate. Our Hyderabad culinary onboarding lead is verifying your kitchen address and hygiene declaration. Average review turnaround is <strong>within 24 hours</strong>.
              </p>
            </div>

            <div className="p-3.5 bg-stone-50 rounded-2xl border border-stone-200 text-left text-xs text-[#5D4B32] space-y-1.5">
              <p className="font-bold text-[#453621]">Registered Kitchen Summary:</p>
              <p>• <strong>Kitchen:</strong> {seller?.kitchen_name || "Lakshmi's Traditional Flavors"}</p>
              <p>• <strong>Location:</strong> Hyderabad, Telangana</p>
              <p>• <strong>FSSAI Number:</strong> {seller?.fssai_number || "23623032000145"}</p>
            </div>

            <div className="pt-2 flex flex-col sm:flex-row gap-3 justify-center">
              <Link
                href="/seller/verification"
                className="py-2.5 px-5 bg-[#95815A] hover:bg-[#7A6947] text-white rounded-xl text-xs font-bold transition shadow-sm"
              >
                View Verification Checklist
              </Link>
              <a
                href="https://wa.me/919876500001?text=Hello%20Home%20Plate%20Support"
                target="_blank"
                rel="noreferrer"
                className="py-2.5 px-5 bg-[#F7D9A8]/65 hover:bg-stone-200 text-[#5D4B32] rounded-xl text-xs font-bold transition"
              >
                WhatsApp Onboarding Support
              </a>
            </div>
          </div>
        )}

        {activeStatus === "rejected" && (
          <div className="bg-[#FFF8EC] rounded-3xl border border-rose-200 p-6 sm:p-8 shadow-card text-center space-y-4">
            <div className="w-14 h-14 rounded-full bg-rose-100 text-rose-600 flex items-center justify-center mx-auto">
              <AlertCircle className="w-7 h-7" />
            </div>
            <div className="space-y-1">
              <span className="text-[11px] font-bold uppercase tracking-wider text-rose-800 bg-rose-100 px-3 py-1 rounded-full">
                Status: Application Requires Revision
              </span>
              <h3 className="text-xl font-bold text-[#453621] mt-2">
                Document Revision Needed
              </h3>
              <p className="text-xs text-rose-700 max-w-md mx-auto leading-relaxed">
                Our food safety compliance team found that your uploaded FSSAI certificate was expired or the kitchen address proof was blurred.
              </p>
            </div>

            <div className="p-3.5 bg-rose-50 rounded-2xl border border-rose-200 text-left text-xs text-rose-900 space-y-1">
              <p className="font-bold">Required Actions to Get Approved:</p>
              <p>1. Upload a clear photograph of your 14-digit FSSAI Registration Certificate.</p>
              <p>2. Verify that your registered kitchen address matches your Aadhaar / Electricity bill proof.</p>
            </div>

            <div className="pt-2 flex justify-center">
              <Link
                href="/seller/verification"
                className="py-3 px-6 bg-rose-600 hover:bg-rose-700 text-white rounded-xl text-xs font-bold transition shadow-md flex items-center gap-2"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Update Documents & Resubmit</span>
              </Link>
            </div>
          </div>
        )}

        {activeStatus === "suspended" && (
          <div className="bg-[#FFF8EC] rounded-3xl border border-stone-300 p-6 sm:p-8 shadow-card text-center space-y-4">
            <div className="w-14 h-14 rounded-full bg-[#F7D9A8]/65 text-[#5D4B32] flex items-center justify-center mx-auto">
              <XCircle className="w-7 h-7" />
            </div>
            <div className="space-y-1">
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#5D4B32] bg-stone-200 px-3 py-1 rounded-full">
                Status: Account Suspended
              </span>
              <h3 className="text-xl font-bold text-[#453621] mt-2">
                Kitchen Operations Temporarily Paused
              </h3>
              <p className="text-xs text-[#6E5A3E] max-w-md mx-auto leading-relaxed">
                Your kitchen operations have been placed on hold due to a pending quality inquiry or fulfillment compliance review.
              </p>
            </div>

            <div className="pt-2 flex justify-center">
              <a
                href="mailto:sellers@homeplate.app?subject=Seller%20Suspension%20Appeal"
                className="py-3 px-6 bg-stone-800 hover:bg-stone-900 text-white rounded-xl text-xs font-bold transition shadow-md"
              >
                Contact Partner Appeals Team
              </a>
            </div>
          </div>
        )}

        {activeStatus === "approved" && (
          <div className="bg-[#FFF8EC] rounded-3xl border border-[#C6D2B8] p-6 sm:p-8 shadow-card text-center space-y-4">
            <div className="w-14 h-14 rounded-full bg-[#E3EBD8] text-[#5C6E4D] flex items-center justify-center mx-auto shadow-sm">
              <CheckCircle2 className="w-7 h-7" />
            </div>
            <div className="space-y-1">
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#4C603F] bg-[#E3EBD8] px-3 py-1 rounded-full">
                Status: Verified & Approved Partner Cook
              </span>
              <h3 className="text-xl font-bold text-[#453621] mt-2">
                Congratulations! Your Kitchen is Live
              </h3>
              <p className="text-xs text-[#6E5A3E] max-w-md mx-auto leading-relaxed">
                Your FSSAI credentials and kitchen standards have been verified by the HomePlate food safety committee. You can now manage menu listings and accept orders.
              </p>
            </div>

            <div className="pt-2 flex justify-center">
              <Link
                href="/seller/dashboard"
                className="py-3 px-8 bg-[#95815A] hover:bg-[#7A6947] text-white rounded-xl text-xs font-bold transition shadow-md shadow-[#95815A]/25 flex items-center gap-2"
              >
                <ChefHat className="w-4 h-4" />
                <span>Launch Kitchen Dashboard &rarr;</span>
              </Link>
            </div>
          </div>
        )}

        {/* Development Quick Switcher (Allows testing all 4 states) */}
        <div className="p-3 bg-[#F7D9A8]/65 rounded-2xl border border-stone-200 text-center space-y-2">
          <p className="text-[11px] font-bold text-[#6E5A3E]">Simulate Seller Lifecycle States:</p>
          <div className="flex flex-wrap justify-center gap-1.5">
            {[
              { id: "pending", label: "Under Review" },
              { id: "approved", label: "Approved (Active)" },
              { id: "rejected", label: "Action Needed (Rejected)" },
              { id: "suspended", label: "Suspended" },
            ].map((st) => (
              <button
                key={st.id}
                type="button"
                onClick={() => setActiveStatus(st.id as any)}
                className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition ${
                  activeStatus === st.id
                    ? "bg-[#95815A] text-white shadow-sm"
                    : "bg-[#FFF8EC] text-[#5D4B32] hover:bg-stone-200"
                }`}
              >
                {st.label}
              </button>
            ))}
          </div>
        </div>

        {/* Footer */}
        <div className="text-center pt-2">
          <Link href="/" className="text-xs text-[#7D6A4E] hover:text-[#5D4B32] font-medium">
            &larr; Return to HomePlate Homepage
          </Link>
        </div>
      </div>
    </div>
  );
}


export default function SellerApplicationStatusPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#FFE5B8] flex items-center justify-center">
          <div className="w-8 h-8 border-4 border-[#95815A] border-t-transparent rounded-full animate-spin" />
        </div>
      }
    >
      <SellerApplicationStatusContent />
    </Suspense>
  );
}
