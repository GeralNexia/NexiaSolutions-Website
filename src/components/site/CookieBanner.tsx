import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { X } from "lucide-react";
import { useI18n } from "@/i18n";

/**
 * Aviso de cookies no rodapé. Aparece sempre que o site é aberto (não fica
 * guardado); fecha com "Aceitar" ou com a cruz e
 * mantém-se fechado enquanto a pessoa navega entre páginas.
 */
export function CookieBanner() {
  const { t } = useI18n();
  const [open, setOpen] = useState(true);

  if (!open) return null;

  return (
    <div
      role="region"
      aria-label={t.cookieBanner.label}
      className="fixed inset-x-0 bottom-0 z-[60] border-t border-border bg-background"
    >
      <div className="relative mx-auto flex max-w-6xl flex-col gap-3 px-5 py-4 pr-14 sm:flex-row sm:items-center sm:justify-between sm:gap-6 lg:px-8 lg:pr-16">
        <p className="text-sm leading-relaxed text-muted-foreground">{t.cookieBanner.text}</p>
        <div className="flex shrink-0 gap-2">
          <button
            type="button"
            onClick={() => setOpen(false)}
            className="inline-flex h-10 items-center justify-center rounded-md bg-primary px-5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            {t.cookieBanner.accept}
          </button>
          <Link
            to="/politica-de-cookies"
            className="inline-flex h-10 items-center justify-center px-3 text-sm font-medium underline underline-offset-4 hover:text-primary"
          >
            {t.cookieBanner.more}
          </Link>
        </div>
        <button
          type="button"
          onClick={() => setOpen(false)}
          aria-label={t.cookieBanner.close}
          className="absolute top-3 right-3 inline-flex size-9 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
        >
          <X className="size-4" />
        </button>
      </div>
    </div>
  );
}
