"use client";

import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";

import OmniDemo from "@/components/OmniDemo";
import WyzeDemo from "@/components/WyzeDemo";
import {
  getProject,
  isProjectId,
  projects,
  type ProjectId,
} from "@/content/projects";

/** Reads the chosen project from the URL, so /?project=wyze opens on Wyze. */
export function WorkSectionFromUrl() {
  const searchParams = useSearchParams();
  const param = searchParams.get("project");
  const selected = isProjectId(param) ? param : "soulstice";

  const pick = (id: ProjectId) => {
    window.history.replaceState(
      null,
      "",
      id === "soulstice" ? "/" : `/?project=${id}`,
    );
  };

  return <WorkSection selected={selected} onPick={pick} />;
}

export function WorkSection({
  selected,
  onPick,
}: {
  selected: ProjectId;
  onPick?: (id: ProjectId) => void;
}) {
  const project = getProject(selected);

  return (
    <section
      id="work"
      aria-label="Selected work"
      className="flex flex-wrap items-stretch gap-x-12 gap-y-7"
    >
      <div className="flex min-w-0 flex-[1_1_260px] flex-col">
        {projects.map((p) => (
          <button
            key={p.id}
            type="button"
            onClick={() => onPick?.(p.id)}
            aria-pressed={p.id === selected}
            className={`block w-full cursor-pointer border-b border-line py-3.5 text-left ${
              p.id === selected ? "text-ink" : "text-idle"
            }`}
          >
            <span className="block text-[clamp(25px,2.5vw,32px)] leading-[1.2] font-semibold tracking-[-0.02em]">
              {p.name}
            </span>
            <span className="mt-0.5 block text-base leading-[1.45]">
              {p.kind}
            </span>
          </button>
        ))}
      </div>

      <div className="min-w-0 flex-[999_1_620px]">
        <div
          className="box-border flex min-h-[clamp(260px,40vw,520px)] items-center justify-center rounded-md p-[clamp(20px,3.4vw,48px)] transition-colors duration-300 motion-reduce:transition-none"
          style={{ backgroundColor: project.color }}
        >
          <Stage selected={selected} />
        </div>

        <div className="flex flex-wrap items-start justify-between gap-x-10 gap-y-2 pt-[18px]">
          <div className="max-w-[34em] flex-[1_1_320px]">
            <p>{project.summary}</p>
            <p className="mt-1.5 text-base text-muted">{project.stack}</p>
          </div>
          <div className="flex flex-wrap items-center gap-x-7">
            {project.isDemo && (
              <span className="text-base leading-[44px] text-muted">
                Simplified demo with sample data
              </span>
            )}
            <Link
              href={`/work/${project.id}`}
              className="leading-[44px] font-semibold underline underline-offset-4"
            >
              Read the case study
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

function Stage({ selected }: { selected: ProjectId }) {
  switch (selected) {
    case "soulstice":
      return (
        <div className="relative w-full pb-[9%]">
          <Image
            src="/work/soulstice-product.jpg"
            alt="Soulstice product page with a shampoo bottle, size choice and add to cart button"
            width={1388}
            height={736}
            sizes="(max-width: 1023px) 90vw, 60vw"
            priority
            className="block h-auto w-[92%] rounded"
          />
          <Image
            src="/work/soulstice-mobile.jpg"
            alt="Soulstice home page on a phone"
            width={397}
            height={801}
            sizes="15vw"
            priority
            className="absolute right-0 bottom-0 block h-auto w-[23%] rounded-[10px] border-4 border-ink"
          />
        </div>
      );
    case "wyze":
      return <WyzeDemo />;
    case "omni":
      return <OmniDemo />;
    case "yourplanna":
      return (
        <Image
          src="/work/yourplanna.jpg"
          alt="YourPlanna home page, town planning software for Australian businesses"
          width={1400}
          height={670}
          sizes="(max-width: 1023px) 90vw, 60vw"
          className="block h-auto w-full rounded"
        />
      );
  }
}
