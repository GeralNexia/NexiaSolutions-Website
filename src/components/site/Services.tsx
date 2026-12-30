import { SectionHeading } from "./SectionHeading";
import { SiteLink } from "./SiteLink";
import { useI18n } from "@/i18n";

export function Services() {
  const { t } = useI18n();
  const s = t.services;
  return (
    <section id="servicos" className="border-t border-border py-20 lg:py-28">
      <div className="mx-auto max-w-6xl px-5 lg:px-8">
        <SectionHeading title={s.title} />
        <div className="mt-10 border-t-2 border-foreground">
          {[s.consulting, s.automation, s.web].map((service) => (
            <article
              key={service.title}
              className="grid gap-4 border-b border-border py-8 md:grid-cols-2 md:gap-10 lg:grid-cols-[1fr_1.3fr_1.2fr]"
            >
              <h3 className="text-2xl font-semibold tracking-tight md:max-lg:col-span-2">
                {service.title}
              </h3>
              <div>
                <p className="leading-relaxed text-muted-foreground">{service.text}</p>
                {service === s.web && (
                  <SiteLink
                    target="websites"
                    className="mt-3 inline-block font-medium underline underline-offset-4 hover:text-primary"
                  >
                    {t.websitesPage.link}
                  </SiteLink>
                )}
              </div>
              <ul className="list-disc space-y-1.5 pl-5 marker:text-primary">
                {service.items.map((it) => (
                  <li key={it}>{it}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
