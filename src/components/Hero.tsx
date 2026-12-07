import type { SectionProps } from "./types";
import { profile } from "@/data/profile";

export default function Hero({ locale, dict }: SectionProps) {
  const [first, ...rest] = profile.name.split(" ");

  return (
    <section
      id="top"
      className="mx-auto flex min-h-dvh max-w-6xl flex-col justify-end px-6 pb-16 pt-28 md:pb-24"
    >
      <p className="text-muted">
        {profile.role[locale]} <span aria-hidden="true">/</span> {profile.location}
      </p>

      <h1 className="mt-4 font-display text-[clamp(3.5rem,14vw,11rem)] font-bold leading-[0.88] tracking-[-0.04em]">
        <span className="hero-line block">{first}</span>
        <span className="hero-line block text-brass">{rest.join(" ")}</span>
      </h1>

      <div className="mt-10 flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
        <p className="max-w-xl text-lg leading-relaxed text-bone/85">
          {profile.tagline[locale]}
        </p>
        <div className="flex flex-wrap gap-3">
          <a
            href="#projects"
            className="rounded-md bg-brass px-5 py-3 font-semibold text-ground transition-colors hover:bg-bone"
          >
            {dict.hero.viewProjects}
          </a>
          <a
            href={profile.cv[locale]}
            download
            className="rounded-md border border-line px-5 py-3 font-semibold transition-colors hover:border-bone"
          >
            {dict.hero.downloadCv}
          </a>
        </div>
      </div>
    </section>
  );
}
