import { SectionHeading } from "./SectionHeading";
import { useI18n } from "@/i18n";

export function Problems() {
  const { t } = useI18n();
  return (
    <section id="problemas" className="border-y border-border bg-surface py-20 lg:py-24">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 lg:grid-cols-[1fr_1.4fr] lg:gap-20 lg:px-8">
        <SectionHeading title={t.problems.title} description={t.problems.description} />
        <ul className="divide-y divide-border">
          {t.problems.items.map((p) => (
            <li key={p.title} className="py-5 first:pt-0 last:pb-0">
              <h3 className="text-lg font-semibold">{p.title}</h3>
              <p className="mt-1 leading-relaxed text-muted-foreground">{p.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
