import Section from "./Section";
import type { SectionProps } from "./types";
import { profile } from "@/data/profile";

export default function Education({ locale, dict }: SectionProps) {
  return (
    <Section id="education" title={dict.education.title}>
      <ol className="relative space-y-10 border-l border-line pl-8">
        {profile.education.map((item, index) => (
          <li key={index} className="relative">
            <span
              aria-hidden="true"
              className="absolute -left-[2.3rem] top-1.5 size-3 rounded-full border-2 border-brass bg-ground"
            />
            <p className="text-sm text-muted">{item.period}</p>
            <h3 className="mt-1 font-display text-xl font-semibold">
              {item.title[locale]}
            </h3>
            <p className="text-bone/80">{item.place}</p>
            {item.description && (
              <p className="mt-2 max-w-2xl text-muted">{item.description[locale]}</p>
            )}
          </li>
        ))}
      </ol>
    </Section>
  );
}
