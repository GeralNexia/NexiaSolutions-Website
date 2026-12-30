import { useEffect, useState } from "react";
import { MessageCircle } from "lucide-react";
import { useI18n } from "@/i18n";
import { handleSectionClick, sectionHref } from "@/lib/navigation";

const WHATSAPP_NUMBER = "351924890248";

/**
 * Contacto sempre à mão depois do hero:
 * - computador: botão do WhatsApp no canto inferior direito;
 * - telemóvel: barra fixa com "Diagnóstico Gratuito" + WhatsApp.
 * Esconde-se quando a secção de contacto ou o rodapé estão visíveis.
 */
export function FloatingContact() {
  const { t } = useI18n();
  const [pastHero, setPastHero] = useState(false);
  const [contactVisible, setContactVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setPastHero(window.scrollY > window.innerHeight * 0.7);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const targets = [document.getElementById("contacto"), document.querySelector("footer")].filter(
      (el): el is HTMLElement => el !== null,
    );
    const visible = new Set<Element>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) visible.add(e.target);
          else visible.delete(e.target);
        }
        setContactVisible(visible.size > 0);
      },
      { threshold: 0.05 },
    );
    targets.forEach((el) => observer.observe(el));

    return () => {
      window.removeEventListener("scroll", onScroll);
      observer.disconnect();
    };
  }, []);

  const show = pastHero && !contactVisible;
  const whatsappHref = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(t.floating.whatsappMessage)}`;

  if (!show) return null;

  return (
    <>
      {/* Computador */}
      <a
        href={whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed right-6 bottom-6 z-50 hidden h-11 items-center gap-2 rounded-md border border-border bg-background px-4 text-sm font-medium transition-colors hover:border-foreground md:flex"
      >
        <MessageCircle className="size-4 text-[#128C4A]" />
        {t.floating.whatsapp}
      </a>

      {/* Telemóvel */}
      <div className="fixed inset-x-0 bottom-0 z-50 flex gap-2 border-t border-border bg-background p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] md:hidden">
        <a
          href={sectionHref("contacto")}
          data-section-link
          onClick={handleSectionClick("contacto")}
          className="flex h-12 flex-1 items-center justify-center rounded-md bg-primary text-sm font-semibold text-primary-foreground"
        >
          {t.nav.cta}
        </a>
        <a
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={t.floating.whatsapp}
          className="flex size-12 items-center justify-center rounded-md border border-border text-[#128C4A]"
        >
          <MessageCircle className="size-5" />
        </a>
      </div>
    </>
  );
}
