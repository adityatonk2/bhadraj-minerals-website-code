import type { Metadata } from "next";
import { Mail, Phone } from "lucide-react";
import { site } from "@/config/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How Bhadraj Minerals collects and uses information submitted through enquiry forms, WhatsApp and email — including contact details, enquiry information, data sharing, security and your rights.",
  alternates: { canonical: "/privacy-policy" },
  openGraph: {
    title: `Privacy Policy | ${site.name}`,
    description:
      "How Bhadraj Minerals handles enquiry form details, WhatsApp and email communications, data sharing, security, retention and customer rights.",
    url: `${site.url}/privacy-policy`,
    type: "website",
  },
};

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mt-10">
      <h2 className="font-serif text-2xl font-medium text-ivory">{title}</h2>
      <div className="mt-3 space-y-3 text-[0.95rem] leading-[1.7] text-ivory/80">{children}</div>
    </section>
  );
}

export default function PrivacyPolicyPage() {
  return (
    <section className="min-h-screen bg-gradient-to-b from-midnight to-navy pb-24 pt-32 lg:pt-40">
      <div className="container-x max-w-[820px]">
        <p className="eyebrow">Legal</p>
        <h1 className="mt-5 font-serif text-[clamp(2.2rem,4.5vw,3.6rem)] font-medium leading-[1.04]">Privacy <span className="italic text-gold">Policy</span></h1>
        <p className="mt-4 text-sm text-ivory/55">Last updated: 13 December 2026</p>

        <div className="mt-8 text-[0.95rem] leading-[1.7] text-ivory/80">
          <p>
            Bhadraj Minerals (&ldquo;we&rdquo;, &ldquo;us&rdquo;) supplies premium industrial minerals — calcite powder, china clay (kaolin),
            dolomite powder, soapstone (talc) and silica sand — across India and internationally. This Privacy Policy explains what
            information we collect through this website, how we use it, and the choices you have. It applies to this website and to
            enquiries sent to us through it.
          </p>
        </div>

        <Section title="Information we collect">
          <p>We collect only the information needed to respond to your enquiry and serve you as a customer:</p>
          <ul className="list-disc space-y-1.5 pl-5">
            <li><strong className="font-semibold text-ivory">Enquiry form details</strong> you choose to submit: your full name, company name (optional), phone number, email address, the mineral you are enquiring about, estimated quantity (optional), and your message.</li>
            <li><strong className="font-semibold text-ivory">Information you share directly</strong> with us over WhatsApp, email or phone.</li>
            <li><strong className="font-semibold text-ivory">Technical hosting data:</strong> our hosting provider processes standard server log information (such as IP address, browser and device details, and pages requested) in order to serve and secure this website.</li>
          </ul>
          <p>
            Submitting the enquiry form does not store your details in a database on this website. Your details move forward only when
            you choose to send them — via WhatsApp or via your email application (see &ldquo;WhatsApp and email communications&rdquo;
            below). This website does not use advertising, analytics or tracking cookies.
          </p>
        </Section>

        <Section title="How we use your information">
          <ul className="list-disc space-y-1.5 pl-5">
            <li>To respond to your enquiry and provide quotations, samples and technical data.</li>
            <li>To coordinate orders, packaging and delivery across India and international markets.</li>
            <li>To communicate with you about your enquiry, order or ongoing supply relationship.</li>
            <li>To meet our legal and business record-keeping obligations.</li>
          </ul>
          <p>We do not sell your personal information, and we do not share it with third parties for their own marketing purposes.</p>
        </Section>

        <Section title="WhatsApp and email communications">
          <p>
            The enquiry form offers two ways to reach us directly. &ldquo;Send via WhatsApp&rdquo; opens WhatsApp with your enquiry
            pre-filled as a message to our business number — nothing is sent until you press send in WhatsApp. &ldquo;Send via
            Email&rdquo; opens your email application with the same details addressed to us. Communications sent this way are processed
            by WhatsApp (Meta) or by your email provider under their respective privacy policies, in addition to this policy. Please
            avoid sending sensitive personal or financial information through these channels.
          </p>
        </Section>

        <Section title="Sharing and third-party services">
          <p>
            We engage a small number of service providers solely to operate this website and communicate with you:
          </p>
          <ul className="list-disc space-y-1.5 pl-5">
            <li><strong className="font-semibold text-ivory">Vercel</strong> — website hosting and delivery.</li>
            <li><strong className="font-semibold text-ivory">Vercel Blob</strong> — storage of the hero showcase video served on this site.</li>
            <li><strong className="font-semibold text-ivory">WhatsApp (Meta) and email providers</strong> — only when you choose to contact us through them.</li>
          </ul>
          <p>We may also disclose information where required by applicable law or to protect our legal rights.</p>
        </Section>

        <Section title="Security and retention">
          <p>
            This website is served over HTTPS. Enquiries reach us through our own WhatsApp and email accounts, access to which is
            limited to our team. We retain enquiry communications only for as long as needed to respond to you, fulfil orders, and meet
            legal and business record-keeping obligations, after which they are deleted or anonymised in the ordinary course. No method
            of transmission or storage is completely secure, but we apply reasonable administrative and technical safeguards appropriate
            to the information involved.
          </p>
        </Section>

        <Section title="Your rights and choices">
          <p>
            You may contact us at any time to request access to, correction of, or deletion of your personal information held by us, or
            to withdraw consent for marketing communications. We will respond within a reasonable time, consistent with applicable law
            in India. Please note that copies of messages you send through WhatsApp or email are also held by those service providers
            under their own policies.
          </p>
        </Section>

        <Section title="Contact us">
          <p>For privacy questions or requests, contact Bhadraj Minerals:</p>
          <div className="space-y-3 pt-1 text-sm">
            <a href={`mailto:${site.email}`} className="flex items-center gap-3 break-all hover:text-gold"><Mail className="h-4 w-4 shrink-0 text-gold" aria-hidden />{site.email}</a>
            <a href={`mailto:${site.emailSecondary}`} className="flex items-center gap-3 break-all hover:text-gold"><Mail className="h-4 w-4 shrink-0 text-gold" aria-hidden />{site.emailSecondary}</a>
            <a href={site.phoneHref} className="flex items-center gap-3 hover:text-gold"><Phone className="h-4 w-4 shrink-0 text-gold" aria-hidden />{site.phone}</a>
          </div>
        </Section>

        <Section title="Changes to this policy">
          <p>
            We may update this Privacy Policy from time to time. Any changes will be posted on this page with a revised
            &ldquo;Last updated&rdquo; date.
          </p>
        </Section>
      </div>
    </section>
  );
}
