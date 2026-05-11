import type { ReactNode } from "react";
import { Header } from "./Header";
import { BottomNav } from "./BottomNav";

export function Layout({ children }: { children: ReactNode }) {
  return (
    <div className="relative min-h-screen overflow-x-hidden">
      {/* Ambient background blobs */}
      <div className="pointer-events-none fixed inset-0 -z-10">
        <div className="blob w-[480px] h-[480px] -top-32 -left-24 bg-coral animate-float" />
        <div className="blob w-[520px] h-[520px] top-1/3 -right-32 bg-sunny animate-float-slow" />
        <div className="blob w-[420px] h-[420px] bottom-0 left-1/3 bg-rose opacity-40 animate-float" />
      </div>
      <Header />
      <main className="px-4 pt-6 pb-32 md:pb-12">{children}</main>
      <BottomNav />
    </div>
  );
}
