import Section from "./Section";
import type { SectionProps } from "./types";
import { profile } from "@/data/profile";

export default function About({ locale, dict }: SectionProps) {
  return (
    <Section id="about" title={dict.about.title}>
      <div className="max-w-2xl space-y-5 text-lg leading-relaxed text-bone/85">
        {profile.about[locale].map((paragraph, index) => (
          <p key={index}>{paragraph}</p>
        ))}
      </div>
    </Section>
  );
}
