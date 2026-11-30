import Link from "next/link";

export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-screen max-w-[1360px] flex-col justify-center px-5 md:px-10">
      <p className="eyebrow">Error 404</p>
      <h1 className="mt-6 max-w-3xl font-serif text-[clamp(2.4rem,6vw,5rem)] leading-[1] tracking-[-0.02em]">
        This page is not in the index.
      </h1>
      <Link href="/" className="link mt-10 self-start text-[14px] font-medium">
        Back to Acachete Labs
      </Link>
    </main>
  );
}
