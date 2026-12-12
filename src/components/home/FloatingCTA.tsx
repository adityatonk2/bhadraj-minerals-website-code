"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Mail, MessageCircle, Phone, Send } from "lucide-react";
import { site } from "@/config/site";

export function FloatingCTA() {
  const path = usePathname();
  if (path.startsWith("/enquiry")) return null;
  const round = "grid h-10 w-10 place-items-center rounded-full border border-gold/40 bg-midnight/90 text-gold shadow-lg backdrop-blur transition hover:-translate-y-0.5 hover:bg-gold hover:text-midnight";
  return (
    <div className="fixed bottom-4 right-4 z-40 flex items-center gap-2 sm:bottom-6 sm:right-6">
      <a href={site.whatsappHref} target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp" className={round}><MessageCircle className="h-4 w-4" /></a>
      <a href={site.phoneHref} aria-label={`Call ${site.phone}`} className={round}><Phone className="h-4 w-4" /></a>
      <a href={`mailto:${site.email}`} aria-label={`Email ${site.email}`} className={round}><Mail className="h-4 w-4" /></a>
      <Link href="/enquiry" className="btn-gold !h-10 !px-4 !text-xs shadow-lg"><Send className="h-3.5 w-3.5" aria-hidden /> <span className="hidden sm:inline">Enquire</span><span className="sm:hidden sr-only">Enquire</span></Link>
    </div>
  );
}
