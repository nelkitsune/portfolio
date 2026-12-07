import Image from "next/image";
import Section from "./Section";
import type { SectionProps } from "./types";
import { projects, type ProjectImage } from "@/data/projects";
import type { Locale } from "@/i18n/config";

function Shot({
  image,
  locale,
  sizes,
  label,
}: {
  image: ProjectImage;
  locale: Locale;
  sizes: string;
  label: string;
}) {
  return (
    <a
      href={image.src}
      target="_blank"
      rel="noreferrer"
      aria-label={`${image.alt[locale]} (${label})`}
      className="group relative block aspect-[16/9] overflow-hidden rounded-lg border border-line bg-surface"
    >
      <Image
        src={image.src}
        alt={image.alt[locale]}
        fill
        sizes={sizes}
        className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.02] motion-reduce:transition-none"
      />
    </a>
  );
}

export default function Projects({ locale, dict }: SectionProps) {
  return (
    <Section id="projects" title={dict.projects.title} intro={dict.projects.intro}>
      <div className="space-y-24">
        {projects.map((project) => {
          const [cover, ...rest] = project.images;
          return (
            <article key={project.slug} aria-labelledby={`${project.slug}-title`}>
              {cover ? (
                <div className="space-y-3">
                  <Shot
                    image={cover}
                    locale={locale}
                    label={dict.projects.openImage}
                    sizes="(min-width: 1152px) 850px, (min-width: 768px) 70vw, 100vw"
                  />
                  {rest.length > 0 && (
                    <div className="grid grid-cols-2 gap-3">
                      {rest.map((image) => (
                        <Shot
                          key={image.src}
                          image={image}
                          locale={locale}
                          label={dict.projects.openImage}
                          sizes="(min-width: 1152px) 420px, (min-width: 768px) 35vw, 50vw"
                        />
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <div className="flex aspect-[16/9] items-center justify-center rounded-lg border border-line bg-surface p-6 text-muted">
                  {dict.projects.noImage}
                </div>
              )}

              <div className="mt-8">
                <h3
                  id={`${project.slug}-title`}
                  className="font-display text-3xl font-semibold tracking-tight md:text-4xl"
                >
                  {project.title}
                </h3>
                <p className="mt-1 text-lg text-brass">{project.summary[locale]}</p>
                <p className="mt-5 max-w-2xl leading-relaxed text-bone/85">
                  {project.description[locale]}
                </p>

                <ul className="mt-5 max-w-2xl space-y-2.5 text-bone/80">
                  {project.highlights[locale].map((item) => (
                    <li key={item} className="flex gap-3 leading-relaxed">
                      <span
                        aria-hidden="true"
                        className="mt-[0.7em] h-px w-3 shrink-0 bg-brass"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <ul
                  aria-label={dict.projects.stack}
                  className="mt-6 flex max-w-2xl flex-wrap gap-2"
                >
                  {project.tags.map((tag) => (
                    <li
                      key={tag}
                      className="rounded-full bg-brass-soft px-3 py-1 text-sm text-brass"
                    >
                      {tag}
                    </li>
                  ))}
                </ul>

                <div className="mt-7 flex flex-wrap gap-3">
                  {project.demo && (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noreferrer"
                      className="rounded-md bg-bone px-4 py-2 font-semibold text-ground transition-colors hover:bg-brass"
                    >
                      {dict.projects.demo}
                    </a>
                  )}
                  {project.repos.map((repo) => (
                    <a
                      key={repo.url}
                      href={repo.url}
                      target="_blank"
                      rel="noreferrer"
                      className="rounded-md border border-line px-4 py-2 font-semibold transition-colors hover:border-bone"
                    >
                      {repo.label[locale]}
                    </a>
                  ))}
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </Section>
  );
}
