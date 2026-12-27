"use client";

import React, { Suspense } from "react";
import { WelcomeLoginScreen } from "@/components/auth/WelcomeLoginScreen";

export default function CustomerLoginPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-[60vh] bg-[#FFE5B8] flex items-center justify-center">
          <div className="w-8 h-8 border-2 border-[#95815A] border-t-transparent rounded-full animate-spin" />
        </div>
      }
    >
      <WelcomeLoginScreen initialMethod="phone" />
    </Suspense>
  );
}
