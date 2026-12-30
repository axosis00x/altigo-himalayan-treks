import { Suspense, type ReactNode } from "react";

import Footer from "@/components/footer";
import GuideFloat from "@/components/guide-float";
import Navbar from "@/components/navbar";

export default function SiteLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <Suspense fallback={null}>
        <Navbar />
      </Suspense>
      <main id="main-content" className="flex-1">
        {children}
      </main>
      <Suspense fallback={null}>
        <Footer />
      </Suspense>
      <Suspense fallback={null}>
        <GuideFloat />
      </Suspense>
    </>
  );
}
