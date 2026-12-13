import Link from "next/link";
export default function NotFound() {
  return (
    <main className="grid min-h-screen place-items-center bg-midnight px-6 text-center">
      <div><p className="eyebrow">404</p><h1 className="mt-4 font-serif text-5xl">Page not found</h1>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <Link href="/" className="btn-gold">Back to home</Link>
          <Link href="/enquiry" className="text-sm text-ivory/80 transition hover:text-gold">Request an enquiry</Link>
        </div></div>
    </main>
  );
}
