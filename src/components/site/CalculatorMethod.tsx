import { Reveal, SectionHeading } from "./Reveal";
import { useI18n } from "@/i18n";

export function CalculatorMethod() {
  const { t } = useI18n();
  return (
    <section className="bg-surface py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading eyebrow={t.calculator.eyebrow} title={t.calculatorMethod.title} />
        <ol className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {t.calculatorMethod.items.map((s, i) => (
            <li key={s.title}>
              <Reveal delay={i * 0.07} className="h-full">
                <div className="card-hover h-full rounded-2xl border border-border bg-card p-6 shadow-soft">
                  <span className="flex size-11 items-center justify-center rounded-xl bg-accent font-semibold text-accent-foreground">
                    {i + 1}
                  </span>
                  <h3 className="mt-5 text-base font-semibold">{s.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.text}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
