import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-2xl px-6 pt-24 text-center">
      <p className="font-heading text-6xl italic text-sun">404</p>
      <p className="mt-3 text-muted-foreground">Nothing on this stretch of water.</p>
      <Link href="/" className="mt-6 inline-block text-sm underline decoration-sun/60 underline-offset-4">
        back home
      </Link>
    </div>
  );
}
