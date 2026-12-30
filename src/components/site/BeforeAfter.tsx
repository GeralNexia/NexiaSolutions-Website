import { useState } from "react";
import { SectionHeading } from "./SectionHeading";
import { useI18n } from "@/i18n";
import { cn } from "@/lib/utils";

type Mode = "manual" | "auto";

/**
 * O mesmo processo (uma fatura recebida por email) feito à mão e com automação.
 * As duas versões ocupam o mesmo espaço, para a página não saltar ao alternar.
 */
export function BeforeAfter() {
  const { t } = useI18n();
  const b = t.beforeAfter;
  const [mode, setMode] = useState<Mode>("manual");
  const auto = mode === "auto";
  const metrics = auto ? b.autoMetrics : b.manualMetrics;

  return (
    <section id="antes-depois" className="border-t border-border bg-surface py-20 lg:py-28">
      <div className="mx-auto max-w-6xl px-5 lg:px-8">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <SectionHeading title={b.title} description={b.description} />
          <div
            role="group"
            aria-label={b.title}
            className="grid shrink-0 grid-cols-2 rounded-xl border border-border bg-card p-1"
          >
            {(["manual", "auto"] as const).map((m) => (
              <button
                key={m}
                type="button"
                aria-pressed={mode === m}
                onClick={() => setMode(m)}
                className={cn(
                  "cursor-pointer rounded-lg px-5 py-2.5 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
                  mode !== m && "text-muted-foreground hover:text-foreground",
                  mode === m && m === "manual" && "bg-foreground text-background",
                  mode === m && m === "auto" && "bg-primary text-primary-foreground",
                )}
              >
                {m === "auto" ? b.autoLabel : b.manualLabel}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-10 grid gap-5 lg:grid-cols-[1.4fr_1fr]">
          <div
            className={cn(
              "grid rounded-xl border bg-card p-4 transition-colors sm:p-7",
              auto ? "border-primary" : "border-border",
            )}
          >
            <Steps steps={b.manualSteps} active={!auto} />
            <Steps steps={b.autoSteps} active={auto} highlight />
          </div>

          <dl className="grid gap-3 sm:grid-cols-3 lg:grid-cols-1 lg:gap-5">
            {b.metricLabels.map((label, i) => (
              <div
                key={label}
                className={cn(
                  "flex flex-col justify-center rounded-xl border bg-card px-6 py-5 transition-colors",
                  auto ? "border-primary" : "border-border",
                )}
              >
                <dt className="text-sm text-muted-foreground">{label}</dt>
                <dd
                  className={cn(
                    "mt-1 text-xl font-semibold tracking-tight transition-colors lg:text-2xl",
                    auto && "text-primary",
                  )}
                >
                  {metrics[i]}
                </dd>
              </div>
            ))}
          </dl>
        </div>
        <p className="mt-5 text-sm text-muted-foreground">{b.note}</p>
      </div>
    </section>
  );
}

function Steps({
  steps,
  active,
  highlight = false,
}: {
  steps: string[];
  active: boolean;
  highlight?: boolean;
}) {
  return (
    <ol
      className={cn(
        "col-start-1 row-start-1 grid auto-rows-fr gap-3 transition-opacity duration-200",
        !active && "invisible opacity-0",
      )}
    >
      {steps.map((step, i) => (
        <li
          key={step}
          className={cn(
            "flex items-center gap-4 rounded-lg border px-4 py-3",
            highlight ? "border-primary/30 bg-card" : "border-border bg-surface",
          )}
        >
          <span
            aria-hidden
            className={cn(
              "flex size-8 shrink-0 items-center justify-center rounded-md text-sm font-semibold",
              highlight ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground",
            )}
          >
            {i + 1}
          </span>
          <span className="font-medium">{step}</span>
        </li>
      ))}
    </ol>
  );
}
