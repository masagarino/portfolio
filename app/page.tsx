import { Suspense } from "react";

import Footer from "@/components/Footer";
import Header from "@/components/Header";
import { WorkSection, WorkSectionFromUrl } from "@/components/WorkSection";

const services = [
  {
    name: "Shopify stores",
    text: "Custom themes, headless storefronts, and private apps that keep stock and orders right.",
  },
  {
    name: "Web apps",
    text: "React and Next.js front ends with Node or Django behind them, from first version to ongoing work.",
  },
  {
    name: "Automation and AI",
    text: "Agents and workflows that do the repetitive work and ask a person before anything goes out.",
  },
];

const roles = [
  {
    place: "Omni (Quell Workspaces)",
    title: "AI automation engineer",
    years: "2026 to now",
  },
  { place: "YourPlanna", title: "Full-stack engineer", years: "2025 to 2026" },
  {
    place: "Awesome OS / Honey (PayPal)",
    title: "Web developer and team lead",
    years: "2019 to 2026",
  },
  {
    place: "Razer / Concentrix",
    title: "Senior application developer",
    years: "2018 to 2019",
  },
];

const clientLink = "underline underline-offset-2";

export default function Home() {
  return (
    <div className="text-[18px] leading-[1.5]">
      <div className="mx-auto max-w-[1240px] px-[clamp(20px,4vw,60px)]">
        <Header />
        <main>
          <section className="pt-[clamp(28px,4vw,56px)] pb-[clamp(32px,4vw,56px)]">
            <h1 className="max-w-[19em] text-[clamp(34px,4.4vw,58px)] leading-[1.08] font-semibold tracking-[-0.025em] text-balance">
              Full-stack engineer for online stores, web apps and the
              automation behind them.
            </h1>
            <p className="mt-5 max-w-[34em] text-[clamp(18px,1.6vw,21px)] text-muted">
              14+ years of experience with teams in the UK, Australia and the
              US. Based in Davao City, Philippines.
            </p>
          </section>

          <Suspense fallback={<WorkSection selected="soulstice" />}>
            <WorkSectionFromUrl />
          </Suspense>

          <section
            aria-label="Services"
            className="flex flex-wrap gap-x-12 gap-y-8 py-[clamp(64px,8vw,112px)]"
          >
            {services.map((service) => (
              <div key={service.name} className="flex-[1_1_280px]">
                <h2 className="mb-2 text-[25px] leading-[1.2] font-semibold tracking-[-0.015em]">
                  {service.name}
                </h2>
                <p className="text-muted">{service.text}</p>
              </div>
            ))}
          </section>

          <section
            id="about"
            className="flex flex-wrap gap-x-[72px] gap-y-8 pb-[clamp(64px,8vw,112px)]"
          >
            <div className="flex-[1_1_340px]">
              <h2 className="mb-3.5 text-[clamp(28px,3vw,38px)] leading-[1.12] font-semibold tracking-[-0.02em]">
                About me
              </h2>
              <p className="max-w-[32em]">
                I take projects from the first design through to the servers. I
                use AI tools every day and review what they write line by line
                before it ships.
              </p>
              <p className="mt-3.5 max-w-[32em]">
                Other clients include{" "}
                <a href="https://showpo.com" className={clientLink}>
                  Showpo
                </a>
                , Petal &amp; Pup, Anker,{" "}
                <a href="https://joinpullup.com/business" className={clientLink}>
                  Pull-Up
                </a>
                ,{" "}
                <a href="https://bidx.ai" className={clientLink}>
                  bidX
                </a>{" "}
                and{" "}
                <a href="https://checkhero.com.au" className={clientLink}>
                  CheckHero
                </a>
                .
              </p>
            </div>
            <div className="min-w-0 flex-[1.4_1_420px]">
              {roles.map((role) => (
                <div
                  key={role.place}
                  className="flex flex-wrap justify-between gap-x-6 border-t border-line py-3.5"
                >
                  <span>
                    <b className="font-semibold">{role.place}</b>
                    <br />
                    {role.title}
                  </span>
                  <span className="text-muted">{role.years}</span>
                </div>
              ))}
            </div>
          </section>
        </main>
      </div>
      <Footer />
    </div>
  );
}
