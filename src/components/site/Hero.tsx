import { Button } from "@/components/ui/button";
import { useI18n } from "@/i18n";
import { locales } from "@/lib/format";
import { handleSectionClick, sectionHref } from "@/lib/navigation";

export function Hero() {
  const { t } = useI18n();
  return (
    <section id="top" className="pt-28 pb-20 lg:pt-40 lg:pb-28">
      <div className="mx-auto grid max-w-6xl items-center gap-14 px-5 lg:grid-cols-[1.05fr_1fr] lg:px-8">
        <div>
          <h1 className="text-4xl leading-[1.08] font-semibold tracking-tight text-balance sm:text-5xl lg:text-[3.5rem]">
            {t.hero.title}
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">
            {t.hero.subtitle}
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-4">
            <Button size="xl" asChild>
              <a
                href={sectionHref("contacto")}
                data-section-link
                onClick={handleSectionClick("contacto")}
              >
                {t.hero.cta}
              </a>
            </Button>
            <a
              href={sectionHref("calculadora")}
              data-section-link
              onClick={handleSectionClick("calculadora")}
              className="py-2 font-medium underline decoration-border decoration-2 underline-offset-6 transition-colors hover:decoration-primary"
            >
              {t.hero.ctaSecondary}
            </a>
          </div>
        </div>
        <InvoiceExample />
      </div>
    </section>
  );
}

/** Exemplo estático (dados fictícios): a fatura recebida e os dados extraídos dela. */
function InvoiceExample() {
  const { t, lang } = useI18n();
  const e = t.hero.example;
  const money = (v: number) =>
    new Intl.NumberFormat(locales[lang], { style: "currency", currency: "EUR" }).format(v);
  const day = (iso: string) =>
    new Intl.DateTimeFormat(locales[lang], {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
      timeZone: "UTC",
    }).format(new Date(iso));

  const number = "FT 2026/148";
  const fields = [
    [e.fieldSupplier, e.supplier],
    [e.fieldNumber, number],
    [e.due, day("2026-04-13")],
    [e.net, money(210)],
    [e.vat, money(48.3)],
    [e.total, money(258.3)],
  ];

  return (
    <figure>
      <div className="grid overflow-hidden rounded-md border border-border sm:grid-cols-2">
        {/* A fatura fica sempre em papel branco, também no modo escuro. */}
        <div className="bg-surface p-5 dark:bg-muted">
          <div className="flex h-full flex-col bg-white p-5 text-[13px] text-slate-700 shadow-[0_1px_3px_rgb(15_23_42/0.18)]">
            <p className="font-semibold text-slate-900">{e.supplier}</p>
            <p className="mt-4 text-base font-semibold text-slate-900">
              {e.invoice} {number}
            </p>
            <p className="mt-1">
              {e.date} {day("2026-03-14")}
            </p>
            <p>
              {e.due} {day("2026-04-13")}
            </p>
            <dl className="mt-5 space-y-1.5 border-t border-slate-300 pt-3">
              <Row label={e.item1} value={money(90)} />
              <Row label={e.item2} value={money(120)} />
            </dl>
            <dl className="mt-auto space-y-1 border-t border-slate-300 pt-3 max-sm:mt-6">
              <Row label={e.net} value={money(210)} />
              <Row label={e.vat} value={money(48.3)} />
              <div className="font-semibold text-slate-900">
                <Row label={e.total} value={money(258.3)} />
              </div>
            </dl>
          </div>
        </div>
        <div className="border-t border-border bg-card p-5 sm:border-t-0 sm:border-l">
          <p className="font-semibold">{e.extracted}</p>
          <dl className="mt-3 divide-y divide-border text-sm">
            {fields.map(([label, value]) => (
              <div key={label} className="py-2">
                <dt className="text-[13px] text-muted-foreground">{label}</dt>
                <dd className="font-medium">{value}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-2 border-t-2 border-primary pt-3 text-sm font-semibold text-primary">
            {e.posted}
          </p>
        </div>
      </div>
      <figcaption className="mt-3 text-sm text-muted-foreground">{e.caption}</figcaption>
    </figure>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between gap-3">
      <dt>{label}</dt>
      <dd className="shrink-0">{value}</dd>
    </div>
  );
}
