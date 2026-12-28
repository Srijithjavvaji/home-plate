import type { Metadata } from "next";
import React from "react";
import { AdminNav } from "@/components/layout/AdminNav";
import { NOINDEX_METADATA } from "@/lib/seo";

export const metadata: Metadata = NOINDEX_METADATA;

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col">
      <AdminNav />
      <div className="flex-1">{children}</div>
    </div>
  );
}
