import type { Dictionary } from "@/i18n/dictionaries";
import { profile } from "@/data/profile";

async function currentYear() {
  "use cache";
  return new Date().getFullYear();
}

export default async function Footer({ dict }: { dict: Dictionary }) {
  const year = await currentYear();
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-6xl flex-col gap-2 px-6 py-8 text-sm text-muted sm:flex-row sm:justify-between">
        <p>
          © {year} {profile.name}
        </p>
        <p>{dict.footer.builtWith}</p>
      </div>
    </footer>
  );
}
