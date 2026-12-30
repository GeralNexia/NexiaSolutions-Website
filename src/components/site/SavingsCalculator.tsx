import { useState } from "react";
import { Slider } from "@/components/ui/slider";
import { Button } from "@/components/ui/button";
import { SectionHeading } from "./SectionHeading";
import { SiteLink } from "./SiteLink";
import { useI18n } from "@/i18n";
import { locales } from "@/lib/format";
import { prefillContact } from "@/lib/contact-prefill";

/** Pressupostos da estimativa (conservadores e explicados no ecrã). */
const AUTOMATABLE = 0.6;
const WEEKS_PER_YEAR = 46;
const HOURS_PER_DAY = 8;

// Agrupa sempre os milhares (pt-PT e es-ES não o fazem por omissão em números de 4 dígitos).
// "always" é suportado pelos browsers mas ainda não está nos tipos do TypeScript.
const ALWAYS_GROUP = { useGrouping: "always" as unknown as boolean };

export function SavingsCalculator() {
  const { t, lang } = useI18n();
  const c = t.calculator;
  const [people, setPeople] = useState(3);
  const [hours, setHours] = useState(8);
  const [cost, setCost] = useState(15);

  const savedHours = Math.round(people * hours * WEEKS_PER_YEAR * AUTOMATABLE);
  const savedMoney = Math.round(savedHours * cost);
  const savedDays = Math.round(savedHours / HOURS_PER_DAY);

  const locale = locales[lang];
  const money = (v: number) =>
    new Intl.NumberFormat(locale, {
      style: "currency",
      currency: "EUR",
      maximumFractionDigits: 0,
      ...ALWAYS_GROUP,
    }).format(v);
  const num = (v: number) => new Intl.NumberFormat(locale, ALWAYS_GROUP).format(v);

  const onCta = () => {
    prefillContact({
      problema: c.prefillProblem,
      descricao: c.prefill
        .replace("{people}", String(people))
        .replace("{hours}", String(hours))
        .replace("{cost}", String(cost))
        .replace("{money}", money(savedMoney))
        .replace("{savedHours}", num(savedHours)),
    });
  };

  return (
    <section className="border-b border-border bg-surface pt-32 pb-20 lg:pt-40 lg:pb-24">
      <div className="mx-auto max-w-6xl px-5 lg:px-8">
        <SectionHeading page title={c.title} description={c.description} />

        <div className="mt-12 grid overflow-hidden rounded-md border border-border bg-card lg:grid-cols-[1.3fr_1fr]">
          <div className="space-y-9 p-7 sm:p-10">
            <Control
              label={c.people}
              value={people}
              display={num(people)}
              min={1}
              max={50}
              onChange={setPeople}
            />
            <Control
              label={c.hours}
              value={hours}
              display={`${num(hours)} ${c.hoursUnit}`}
              min={1}
              max={40}
              onChange={setHours}
            />
            <Control
              label={c.cost}
              value={cost}
              display={money(cost)}
              min={8}
              max={60}
              onChange={setCost}
            />
            <p className="text-xs leading-relaxed text-muted-foreground">{c.assumption}</p>
          </div>

          <div className="flex flex-col justify-between gap-8 bg-ink p-7 text-white sm:p-10">
            <div aria-live="polite">
              <p className="text-white/80">{c.savedMoney}</p>
              <p className="mt-1 text-5xl font-semibold tracking-tight tabular-nums">
                {money(savedMoney)}
              </p>
              <p className="mt-1 text-white/80">{c.perYear}</p>
              <dl className="mt-8 divide-y divide-white/20 border-y border-white/20">
                <div className="flex justify-between gap-4 py-3">
                  <dt className="text-white/80">{c.savedHours}</dt>
                  <dd className="font-semibold tabular-nums">{num(savedHours)}</dd>
                </div>
                <div className="flex justify-between gap-4 py-3">
                  <dt className="text-white/80">{c.savedDays}</dt>
                  <dd className="font-semibold tabular-nums">{num(savedDays)}</dd>
                </div>
              </dl>
            </div>
            <Button
              size="xl"
              className="h-auto min-h-13 w-full bg-white text-center py-3 whitespace-normal text-slate-900 hover:bg-white/90"
              asChild
            >
              <SiteLink target="contacto" onClick={onCta}>
                {c.cta}
              </SiteLink>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}

function Control({
  label,
  value,
  display,
  min,
  max,
  onChange,
}: {
  label: string;
  value: number;
  display: string;
  min: number;
  max: number;
  onChange: (v: number) => void;
}) {
  return (
    <div>
      <div className="flex items-baseline justify-between gap-4">
        <span className="text-sm font-medium">{label}</span>
        <span className="shrink-0 text-lg font-semibold tabular-nums">{display}</span>
      </div>
      <Slider
        className="mt-4 [&_[role=slider]]:size-5 [&_[role=slider]]:border-2 [&_[role=slider]]:border-primary"
        value={[value]}
        min={min}
        max={max}
        step={1}
        aria-label={label}
        onValueChange={([v]) => onChange(v)}
      />
    </div>
  );
}
