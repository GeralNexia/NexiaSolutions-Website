import { Button } from "@/components/ui/button";
import { useI18n } from "@/i18n";
import { company } from "@/lib/company";
import { whatsappUrl } from "@/lib/whatsapp";
import { SiteLink } from "./SiteLink";

/** Fecho da página inicial: diagnóstico, telefone e WhatsApp. */
export function Closing() {
  const { t } = useI18n();
  return (
    <section data-contact className="bg-ink py-20 text-white lg:py-24">
      <div className="mx-auto grid max-w-6xl gap-8 px-5 lg:grid-cols-2 lg:gap-20 lg:px-8">
        <h2 className="text-4xl font-semibold tracking-tight text-balance sm:text-5xl">
          {t.closing.title}
        </h2>
        <div>
          <p className="text-lg leading-relaxed text-white/80">{t.closing.text}</p>
          <Button size="xl" className="mt-7 bg-white text-slate-900 hover:bg-white/90" asChild>
            <SiteLink target="contacto">{t.hero.cta}</SiteLink>
          </Button>
          <p className="mt-6 flex flex-wrap gap-x-7 gap-y-3">
            <a href={company.phoneHref} className="underline underline-offset-4">
              {company.phone}
            </a>
            <a
              href={whatsappUrl(t.floating.whatsappMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="underline underline-offset-4"
            >
              {t.floating.whatsapp}
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}
