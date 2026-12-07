import Section from "./Section";
import type { SectionProps } from "./types";
import { profile } from "@/data/profile";

export default function Skills({ locale, dict }: SectionProps) {
  return (
    <Section id="skills" title={dict.skills.title}>
      <dl className="divide-y divide-line">
        {profile.skills.map((group) => (
          <div
            key={group.name.en}
            className="grid gap-3 py-5 first:pt-0 sm:grid-cols-[10rem_1fr]"
          >
            <dt className="text-muted">{group.name[locale]}</dt>
            <dd className="flex flex-wrap gap-x-6 gap-y-2 font-display text-xl">
              {group.items.map((item) => (
                <span key={item}>{item}</span>
              ))}
            </dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
