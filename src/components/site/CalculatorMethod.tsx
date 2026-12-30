import { useI18n } from "@/i18n";
import { SectionHeading } from "./SectionHeading";

export function CalculatorMethod() {
  const { t } = useI18n();
  const m = t.calculatorMethod;
  return (
    <section className="py-20 lg:py-24">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 lg:grid-cols-[1fr_1.8fr] lg:gap-20 lg:px-8">
        <SectionHeading title={m.title} />
        <dl className="divide-y divide-border">
          {m.items.map((it) => (
            <div key={it.title} className="py-5 first:pt-0 last:pb-0">
              <dt className="text-lg font-semibold">{it.title}</dt>
              <dd className="mt-1 leading-relaxed text-muted-foreground">{it.text}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
