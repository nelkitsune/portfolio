import type { ReactNode } from "react";

type Props = {
  id: string;
  title: string;
  intro?: string;
  children: ReactNode;
};

/** Sección con título a la izquierda y contenido a la derecha en pantallas anchas. */
export default function Section({ id, title, intro, children }: Props) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className="mx-auto grid max-w-6xl gap-8 border-t border-line px-6 py-20 md:grid-cols-[14rem_1fr] md:gap-12 md:py-28"
    >
      <header>
        <h2
          id={`${id}-title`}
          className="font-display text-2xl font-semibold tracking-tight text-bone md:sticky md:top-24"
        >
          {title}
        </h2>
        {intro && <p className="mt-2 text-muted md:sticky md:top-34">{intro}</p>}
      </header>
      <div>{children}</div>
    </section>
  );
}
