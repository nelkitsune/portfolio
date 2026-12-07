import Section from "./Section";
import ContactForm from "./ContactForm";
import type { SectionProps } from "./types";
import { profile } from "@/data/profile";

export default function Contact({ dict }: SectionProps) {
  const links = [
    { label: profile.email, href: `mailto:${profile.email}` },
    { label: "GitHub", href: profile.github },
    { label: "LinkedIn", href: profile.linkedin },
  ];

  return (
    <Section id="contact" title={dict.contact.title}>
      <p className="max-w-2xl text-lg leading-relaxed text-bone/85">{dict.contact.intro}</p>

      <div className="mt-10 grid gap-12 lg:grid-cols-[1fr_16rem]">
        <ContactForm dict={dict.contact} email={profile.email} />

        <div>
          <p className="text-muted">{dict.contact.orWrite}</p>
          <ul className="mt-3 space-y-2">
            {links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  target={link.href.startsWith("mailto:") ? undefined : "_blank"}
                  rel="noreferrer"
                  className="break-all underline decoration-line underline-offset-4 transition-colors hover:text-brass hover:decoration-brass"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}
