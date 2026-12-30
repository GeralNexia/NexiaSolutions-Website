import { Button } from "@/components/ui/button";
import { useI18n } from "@/i18n";
import { prefillContact } from "@/lib/contact-prefill";
import { SectionHeading } from "./SectionHeading";
import { SiteLink } from "./SiteLink";

/** Conteúdo da página de websites (as perguntas frequentes vêm a seguir, na rota). */
export function Websites() {
  const { t } = useI18n();
  const w = t.websites;
  const p = t.websitesPage;

  return (
    <>
      <section className="bg-ink pt-32 pb-20 text-white lg:pt-44 lg:pb-28">
        <div className="mx-auto grid max-w-6xl gap-6 px-5 lg:grid-cols-2 lg:gap-20 lg:px-8">
          <h1 className="text-4xl font-semibold tracking-tight text-balance sm:text-5xl lg:text-6xl">
            {w.title}
          </h1>
          <div>
            <p className="text-lg leading-relaxed text-white/80">{w.description}</p>
            <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
              <Button size="xl" className="bg-white text-slate-900 hover:bg-white/90" asChild>
                <SiteLink
                  target="contacto"
                  onClick={() => prefillContact({ problema: w.prefillProblem })}
                >
                  {w.cta}
                </SiteLink>
              </Button>
              <p className="text-sm text-white/70">{w.showcaseNote}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 lg:py-24">
        <div className="mx-auto max-w-6xl px-5 lg:px-8">
          <SectionHeading title={p.featuresTitle} />
          <ul className="mt-10 grid gap-x-10 gap-y-8 border-t-2 border-foreground pt-8 sm:grid-cols-2 lg:grid-cols-3">
            {w.features.map((f) => (
              <li key={f.title}>
                <h3 className="font-semibold">{f.title}</h3>
                <p className="mt-1 leading-relaxed text-muted-foreground">{f.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="border-t border-border bg-surface py-20 lg:py-24">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 lg:grid-cols-[1fr_1.8fr] lg:gap-20 lg:px-8">
          <SectionHeading title={p.stepsTitle} />
          <ol className="divide-y divide-border">
            {p.steps.map((s, i) => (
              <li key={s.title} className="grid grid-cols-[2.5rem_1fr] py-5 first:pt-0 last:pb-0">
                <span className="text-lg font-semibold text-primary" aria-hidden>
                  {i + 1}
                </span>
                <div>
                  <h3 className="text-lg font-semibold">{s.title}</h3>
                  <p className="mt-1 leading-relaxed text-muted-foreground">{s.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </>
  );
}
