import Link from "next/link";
import { Mail, Phone } from "lucide-react";
import { Logo } from "@/components/ui/Logo";
import { nav, site } from "@/config/site";

export function Footer() {
  return (
    <footer className="border-t border-gold/15 bg-midnight">
      <div className="container-x grid gap-10 py-14 lg:grid-cols-[1fr_auto_auto] lg:items-center lg:gap-16">
        <div>
          <Logo size="lg" />
        </div>
        <nav aria-label="Footer"><ul className="flex flex-wrap gap-x-8 gap-y-3 text-sm text-ivory/85">
          {nav.map((n) => <li key={n.label}><Link href={n.href} className="transition hover:text-gold">{n.label}</Link></li>)}
        </ul></nav>
        <address className="space-y-3 text-sm not-italic text-ivory/85">
          <a href={site.phoneHref} className="flex items-center gap-3 transition hover:text-gold"><Phone className="h-4 w-4 text-gold" aria-hidden />{site.phone}</a>
          <a href={`mailto:${site.email}`} className="flex items-center gap-3 break-all transition hover:text-gold"><Mail className="h-4 w-4 text-gold" aria-hidden />{site.email}</a>
          <a href={`mailto:${site.emailSecondary}`} className="flex items-center gap-3 break-all transition hover:text-gold"><Mail className="h-4 w-4 text-gold" aria-hidden />{site.emailSecondary}</a>
        </address>
      </div>
      <div className="border-t border-ivory/10">
        <div className="container-x flex flex-wrap items-center justify-between gap-x-6 gap-y-2 py-5 text-xs text-ivory/55">
          <p>© {new Date().getFullYear()} Bhadraj Minerals. All rights reserved.</p>
          <p>Developed &amp; Managed by <span className="text-ivory/75">Aditya Tonk</span></p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <Link href="/privacy-policy" className="transition hover:text-gold">Privacy Policy</Link>
            <p>Crafted for a Stronger Tomorrow.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
