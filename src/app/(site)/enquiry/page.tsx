import type { Metadata } from "next";
import { Mail, Phone } from "lucide-react";
import { EnquiryForm } from "@/components/home/EnquiryForm";
import { site } from "@/config/site";

export const metadata: Metadata = {
  title: "Request an Enquiry",
  description: "Tell us which mineral you need and in what quantity. Bhadraj Minerals supplies Pan-India and internationally to 10+ countries — send your enquiry via WhatsApp or email.",
  alternates: { canonical: "/enquiry" },
  openGraph: {
    title: `Request an Enquiry | ${site.name}`,
    description: "Tell us which mineral you need and in what quantity. Bhadraj Minerals supplies Pan-India and internationally to 10+ countries — send your enquiry via WhatsApp or email.",
    url: `${site.url}/enquiry`,
    type: "website",
  },
};

export default function EnquiryPage({ searchParams }: { searchParams: { mineral?: string } }) {
  return (
    <section className="min-h-screen bg-gradient-to-b from-midnight to-navy pb-24 pt-32 lg:pt-40">
      <div className="container-x grid gap-12 lg:grid-cols-[minmax(0,380px)_1fr] lg:gap-16">
        <div>
          <p className="eyebrow">Request Enquiry</p>
          <h1 className="mt-5 font-serif text-[clamp(2.2rem,4.5vw,3.6rem)] font-medium leading-[1.04]">Let&apos;s Build <span className="italic text-gold">Together</span></h1>
          <p className="mt-6 max-w-sm leading-relaxed text-ivory/80">Tell us what you need and our team will respond. For anything urgent, call, message, or email us directly.</p>
          <div className="mt-8 space-y-4 text-sm">
            <a href={site.phoneHref} className="flex items-center gap-3 hover:text-gold"><Phone className="h-4 w-4 text-gold" aria-hidden />{site.phone}</a>
            <a href={`mailto:${site.email}`} className="flex items-center gap-3 break-all hover:text-gold"><Mail className="h-4 w-4 text-gold" aria-hidden />{site.email}</a>
            <a href={`mailto:${site.emailSecondary}`} className="flex items-center gap-3 break-all hover:text-gold"><Mail className="h-4 w-4 text-gold" aria-hidden />{site.emailSecondary}</a>
          </div>
        </div>
        <div className="relative rounded-[1.75rem] bg-ivory p-6 shadow-[0_40px_90px_-40px_rgba(0,0,0,0.8)] sm:p-10">
          <EnquiryForm defaultMineral={searchParams.mineral} />
        </div>
      </div>
    </section>
  );
}
