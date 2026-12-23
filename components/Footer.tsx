const links = [
  { href: "https://github.com/masagarino", label: "GitHub" },
  {
    href: "https://linkedin.com/in/marc-angelo-sagarino-91b070167",
    label: "LinkedIn",
  },
  { href: "/resume.pdf", label: "Résumé (PDF)" },
];

export default function Footer() {
  return (
    <footer id="contact" className="bg-ink text-white">
      <div className="mx-auto flex max-w-[1240px] flex-wrap items-end justify-between gap-x-12 gap-y-7 px-[clamp(20px,4vw,60px)] py-[clamp(48px,6vw,84px)]">
        <div>
          <h2 className="mb-2.5 text-[clamp(28px,3vw,38px)] leading-[1.12] font-semibold tracking-[-0.02em]">
            Tell me what you’re building
          </h2>
          <a
            href="mailto:marcsagarino19@gmail.com"
            className="text-[clamp(19px,2vw,25px)] leading-[44px] underline underline-offset-[5px] focus-visible:outline-white"
          >
            marcsagarino19@gmail.com
          </a>
        </div>
        <div className="flex gap-7 leading-[44px]">
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="underline underline-offset-4 focus-visible:outline-white"
            >
              {link.label}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
