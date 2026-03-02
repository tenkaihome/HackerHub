
"use client";
import { ReactNode, useState } from "react";
import Topbar from "./Topbar";
import DonateModal from "./DonateModal";

export default function ClientLayout({ children }: { children: ReactNode }) {
  const [isDonateOpen, setDonateOpen] = useState(false);
  return (
    <div className="flex min-h-screen w-full bg-zinc-50 dark:bg-[#09090b] flex-col">
      <Topbar onToggleSidebar={() => {}} onOpenDonate={() => setDonateOpen(true)} />
      <main className="flex-1 overflow-y-auto p-4 sm:p-8 flex justify-center w-full">
        <div className="w-full max-w-5xl">{children}</div>
      </main>
      <DonateModal isOpen={isDonateOpen} onClose={() => setDonateOpen(false)} />
    </div>
  );
}
