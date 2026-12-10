import Link from "next/link";
export default function NotFound() {
  return (
    <main className="grid min-h-screen place-items-center bg-midnight px-6 text-center">
      <div><p className="eyebrow">404</p><h1 className="mt-4 font-serif text-5xl">Page not found</h1>
        <Link href="/" className="btn-gold mt-8">Back to home</Link></div>
    </main>
  );
}
