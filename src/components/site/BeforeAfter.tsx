import { SectionHeading } from "./SectionHeading";
import { useI18n } from "@/i18n";

/** O mesmo processo (uma fatura recebida por email) feito à mão e com automação. */
export function BeforeAfter() {
  const { t } = useI18n();
  const b = t.beforeAfter;
  return (
    <section id="antes-depois" className="border-t border-border py-20 lg:py-28">
      <div className="mx-auto max-w-6xl px-5 lg:px-8">
        <SectionHeading title={b.title} description={b.description} />

        <div className="mt-12 grid gap-10 md:grid-cols-2 md:gap-16">
          <Steps title={b.manualLabel} steps={b.manualSteps} />
          <Steps title={b.autoLabel} steps={b.autoSteps} highlight />
        </div>

        <table className="mt-14 w-full table-fixed border-collapse text-left text-sm sm:text-base">
          <thead>
            <tr className="border-b-2 border-foreground align-bottom">
              <td className="py-3" />
              <th scope="col" className="py-3 pr-3 font-semibold">
                {b.manualLabel}
              </th>
              <th scope="col" className="py-3 font-semibold text-primary">
                {b.autoLabel}
              </th>
            </tr>
          </thead>
          <tbody>
            {b.metricLabels.map((label, i) => (
              <tr key={label} className="border-b border-border align-top">
                <th scope="row" className="py-3 pr-3 font-normal text-muted-foreground">
                  {label}
                </th>
                <td className="py-3 pr-3">{b.manualMetrics[i]}</td>
                <td className="py-3 font-medium">{b.autoMetrics[i]}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className="mt-4 text-sm text-muted-foreground">{b.note}</p>
      </div>
    </section>
  );
}

function Steps({
  title,
  steps,
  highlight = false,
}: {
  title: string;
  steps: string[];
  highlight?: boolean;
}) {
  return (
    <div className={highlight ? "border-l-2 border-primary pl-6" : "border-l-2 border-border pl-6"}>
      <h3 className="text-lg font-semibold">{title}</h3>
      <ol className="mt-4 list-decimal space-y-3 pl-5 marker:text-muted-foreground">
        {steps.map((step) => (
          <li key={step} className="pl-1.5">
            {step}
          </li>
        ))}
      </ol>
    </div>
  );
}
