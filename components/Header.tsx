import Link from "next/link";

export default function Header() {
  return (
    <header className="flex flex-wrap items-center justify-between gap-x-6 gap-y-1 py-5">
      <Link href="/" className="text-[20px] leading-[44px] font-bold">
        Marc Sagarino
      </Link>
      <nav aria-label="Main" className="flex gap-6 leading-[44px]">
        <Link href="/#work">Work</Link>
        <Link href="/#about">About</Link>
        <Link href="/#contact">Contact</Link>
      </nav>
    </header>
  );
}
