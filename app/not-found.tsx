import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-[1240px] px-[clamp(20px,4vw,60px)] text-[18px] leading-[1.5]">
      <header className="py-5">
        <Link href="/" className="text-[20px] leading-[44px] font-bold">
          Marc Sagarino
        </Link>
      </header>
      <main className="py-[clamp(48px,8vw,112px)]">
        <h1 className="text-[clamp(34px,4.4vw,58px)] leading-[1.08] font-semibold tracking-[-0.025em]">
          Page not found
        </h1>
        <p className="mt-5 max-w-[34em] text-muted">
          This page doesn’t exist or has moved.
        </p>
        <p className="mt-5">
          <Link href="/" className="font-semibold underline underline-offset-4">
            Back to the home page
          </Link>
        </p>
      </main>
    </div>
  );
}
