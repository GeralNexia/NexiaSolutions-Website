import { SectionHeading } from "./SectionHeading";
import { useI18n } from "@/i18n";

export function UseCases() {
  const { t } = useI18n();
  const u = t.useCases;
  return (
    <section id="casos" className="border-t border-border bg-surface py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-5 lg:px-8">
        <SectionHeading title={u.title} />
        <dl className="mt-10 grid gap-x-16 md:grid-cols-2">
          {u.items.map((c) => (
            <div key={c.title} className="border-t border-border py-4">
              <dt className="font-semibold">{c.title}</dt>
              <dd className="mt-0.5 text-muted-foreground">{c.text}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-8 max-w-3xl text-lg leading-relaxed">{u.sectors}</p>
      </div>
    </section>
  );
}
