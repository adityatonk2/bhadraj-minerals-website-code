import { Navbar } from "@/components/home/Navbar";
import { Footer } from "@/components/home/Footer";
import { FloatingCTA } from "@/components/home/FloatingCTA";
import { Motion } from "@/components/home/Motion";

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:rounded focus:bg-gold focus:px-4 focus:py-2 focus:text-midnight">Skip to content</a>
      <Navbar />
      <main id="main">{children}</main>
      <Footer />
      <FloatingCTA />
      <Motion />
    </>
  );
}
