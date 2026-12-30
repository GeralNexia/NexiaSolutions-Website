import { Button } from "@/components/ui/button";
import { useI18n } from "@/i18n";
import { goToSection } from "@/lib/navigation";
import { prefillContact } from "@/lib/contact-prefill";

/** Secção dedicada aos websites, em fundo escuro para se separar do resto da página. */
export function Websites() {
  const { t } = useI18n();
  const w = t.websites;

  const onCta = () => {
    prefillContact({ problema: w.prefillProblem });
    goToSection("contacto");
  };

  return (
    <section id="websites" className="bg-ink py-20 text-white lg:py-28">
      <div className="mx-auto max-w-6xl px-5 lg:px-8">
        <div className="grid gap-6 lg:grid-cols-2 lg:gap-20">
          <h2 className="text-4xl font-semibold tracking-tight text-balance sm:text-5xl">
            {w.title}
          </h2>
          <div>
            <p className="text-lg leading-relaxed text-white/80">{w.description}</p>
            <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
              <Button
                size="xl"
                onClick={onCta}
                className="bg-white text-slate-900 hover:bg-white/90"
              >
                {w.cta}
              </Button>
              <p className="text-sm text-white/70">{w.showcaseNote}</p>
            </div>
          </div>
        </div>

        <ul className="mt-14 grid gap-x-10 gap-y-8 border-t border-white/20 pt-10 sm:grid-cols-2 lg:grid-cols-3">
          {w.features.map((f) => (
            <li key={f.title}>
              <h3 className="font-semibold">{f.title}</h3>
              <p className="mt-1 leading-relaxed text-white/70">{f.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
