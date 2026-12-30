import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useI18n } from "@/i18n";
import { Reveal } from "./Reveal";
import { SiteLink } from "./SiteLink";

/** Fecho das páginas: convite para pedir o diagnóstico na página de contacto. */
export function Closing() {
  const { t } = useI18n();
  return (
    <section data-contact className="py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <Reveal>
          <div className="gradient-primary rounded-3xl px-6 py-14 text-center text-primary-foreground shadow-elegant sm:px-12">
            <h2 className="text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
              {t.contact.title}
            </h2>
            <p className="mx-auto mt-4 max-w-xl leading-relaxed opacity-90">
              {t.contact.description}
            </p>
            <Button
              size="xl"
              className="mt-8 h-auto min-h-13 bg-white py-3 whitespace-normal text-primary shadow-soft hover:bg-white/90"
              asChild
            >
              <SiteLink target="contacto">
                {t.hero.cta} <ArrowRight />
              </SiteLink>
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
