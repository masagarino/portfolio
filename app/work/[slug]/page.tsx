import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import OmniDemo from "@/components/OmniDemo";
import WyzeDemo from "@/components/WyzeDemo";
import {
  getProject,
  isProjectId,
  nextProject,
  projects,
  type Project,
} from "@/content/projects";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  if (!isProjectId(slug)) return {};
  const project = getProject(slug);
  return {
    title: `${project.name} case study — Marc Sagarino`,
    description: project.tagline,
  };
}

export default async function CaseStudyPage({ params }: Props) {
  const { slug } = await params;
  if (!isProjectId(slug)) notFound();
  const project = getProject(slug);
  const next = nextProject(slug);

  const facts = [
    { label: "My role", value: project.role },
    { label: "Built with", value: project.builtWith },
    { label: "Status", value: project.status },
  ];

  return (
    <div className="text-[19px] leading-[1.55]">
      <div style={{ backgroundColor: project.color }}>
        <div className="mx-auto max-w-[1240px] px-[clamp(20px,4vw,60px)] pt-5">
          <Link href="/" className="leading-[44px] underline underline-offset-4">
            All work
          </Link>
          <div className="flex flex-wrap items-end justify-between gap-x-[60px] gap-y-5 pt-[clamp(32px,5vw,72px)] pb-[clamp(32px,4vw,56px)]">
            <h1 className="text-[clamp(52px,9vw,124px)] leading-[0.95] font-semibold tracking-[-0.04em]">
              {project.name}
            </h1>
            <p className="flex-[0_1_420px] text-[clamp(19px,1.8vw,23px)] leading-[1.4]">
              {project.tagline}
            </p>
          </div>
          <CaseVisual project={project} />
        </div>
      </div>

      <main className="mx-auto max-w-[1240px] px-[clamp(20px,4vw,60px)] py-[clamp(48px,6vw,88px)]">
        <div className="flex flex-wrap gap-x-24 gap-y-10">
          <div className="max-w-[34em] flex-[1_1_520px]">
            <h2 className="mb-2.5 text-[27px] leading-[1.2] font-semibold tracking-[-0.015em]">
              The job
            </h2>
            <p className="mb-8">{project.job}</p>
            <h2 className="mb-2.5 text-[27px] leading-[1.2] font-semibold tracking-[-0.015em]">
              What I built
            </h2>
            <p>{project.built}</p>
            {project.liveLink && (
              <p className="mt-8">
                <a
                  href={project.liveLink.href}
                  className="font-semibold underline underline-offset-4"
                >
                  {project.liveLink.label}
                </a>
              </p>
            )}
          </div>
          <dl className="grid flex-[1_1_260px] content-start gap-4">
            {facts.map((fact) => (
              <div key={fact.label}>
                <dt className="text-base text-muted">{fact.label}</dt>
                <dd>{fact.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        {project.id === "soulstice" && (
          <div className="flex flex-wrap items-start gap-7 pt-[clamp(48px,6vw,88px)]">
            <figure className="min-w-0 flex-[999_1_560px]">
              <Image
                src="/work/soulstice-waitlist.jpg"
                alt="Soulstice launch page with a waitlist sign-up"
                width={886}
                height={482}
                sizes="(max-width: 1023px) 90vw, 60vw"
                className="block h-auto w-full rounded-md"
              />
              <figcaption className="pt-2.5 text-base text-muted">
                The launch page collected waitlist sign-ups
              </figcaption>
            </figure>
            <figure className="max-w-[300px] flex-[1_1_240px]">
              <Image
                src="/work/soulstice-mobile.jpg"
                alt="Soulstice home page on a phone"
                width={397}
                height={801}
                sizes="25vw"
                className="box-border block h-auto w-full rounded-2xl border-[5px] border-ink"
              />
              <figcaption className="pt-2.5 text-base text-muted">
                Home page on a phone
              </figcaption>
            </figure>
          </div>
        )}
      </main>

      <footer style={{ backgroundColor: next.color }}>
        <div className="mx-auto max-w-[1240px] px-[clamp(20px,4vw,60px)] py-[clamp(40px,5vw,72px)]">
          <p className="text-[17px]">Next project</p>
          <Link
            href={`/work/${next.id}`}
            className="inline-block text-[clamp(34px,5vw,64px)] leading-[1.15] font-semibold tracking-[-0.03em] underline decoration-[3px] underline-offset-8"
          >
            {next.name}
          </Link>
          <p className="mt-2.5">{next.kind}</p>
        </div>
      </footer>
    </div>
  );
}

function CaseVisual({ project }: { project: Project }) {
  if (project.id === "soulstice") {
    return (
      <Image
        src="/work/soulstice-product.jpg"
        alt="Soulstice product page with a shampoo bottle, size choice and add to cart button"
        width={1388}
        height={736}
        sizes="(max-width: 1279px) 100vw, 1240px"
        priority
        className="block h-auto w-full rounded-t-md"
      />
    );
  }
  if (project.id === "yourplanna") {
    return (
      <Image
        src="/work/yourplanna.jpg"
        alt="YourPlanna home page, town planning software for Australian businesses"
        width={1400}
        height={670}
        sizes="(max-width: 1279px) 100vw, 1240px"
        priority
        className="block h-auto w-full rounded-t-md"
      />
    );
  }
  // Wyze and Omni have no screenshots; their demo is the main visual.
  return (
    <div className="pb-[clamp(32px,4vw,56px)]">
      <div className="flex justify-center">
        {project.id === "wyze" ? <WyzeDemo /> : <OmniDemo />}
      </div>
      <p className="pt-5 text-base text-muted">
        Simplified demo with sample data
      </p>
    </div>
  );
}
