import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Outlet, Link, createRootRouteWithContext, useRouter } from "@tanstack/react-router";
import { useEffect } from "react";

import { Toaster } from "@/components/ui/sonner";
import { I18nProvider, useI18n } from "@/i18n";
import { SiteLink } from "@/components/site/SiteLink";
import { CookieBanner } from "@/components/site/CookieBanner";

function NotFoundComponent() {
  const { t, lang } = useI18n();
  const logoSrc = `${import.meta.env.BASE_URL}nexia-logo.png`;
  const quickLinks = (["servicos", "websites", "processo", "contacto"] as const).map((id) => ({
    id,
    label: t.nav.links[id],
  }));

  useEffect(() => {
    const previous = document.title;
    document.title = `${t.notFound.pageTitle} | Nexia Solutions`;
    return () => {
      document.title = previous;
    };
  }, [t, lang]);

  return (
    <div className="flex min-h-screen items-center bg-background px-5 py-16">
      <div className="mx-auto w-full max-w-xl">
        <Link
          to="/{-$section}"
          params={{ section: undefined }}
          className="inline-flex items-center gap-2.5"
          aria-label="Nexia Solutions, início"
        >
          <img src={logoSrc} alt="" className="h-9 w-auto rounded-md" />
          <span className="text-lg font-semibold tracking-tight">
            Nexia <span className="font-normal text-muted-foreground">Solutions</span>
          </span>
        </Link>

        <p className="mt-12 text-lg font-semibold text-primary">404</p>
        <h1 className="mt-2 text-4xl font-semibold tracking-tight">{t.notFound.title}</h1>
        <p className="mt-3 text-lg leading-relaxed text-muted-foreground">{t.notFound.text}</p>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Link
            to="/{-$section}"
            params={{ section: undefined }}
            className="inline-flex h-11 items-center justify-center gap-2 rounded-md bg-primary px-6 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            {t.notFound.home}
          </Link>
          <SiteLink
            target="contacto"
            className="inline-flex h-11 items-center justify-center gap-2 rounded-md border border-border px-6 text-sm font-medium text-foreground transition-colors hover:border-foreground"
          >
            {t.notFound.cta}
          </SiteLink>
        </div>

        <div className="mt-10 border-t border-border pt-6">
          <p className="text-sm text-muted-foreground">{t.notFound.maybe}</p>
          <div className="mt-3 flex flex-wrap gap-x-6 gap-y-2">
            {quickLinks.map((l) => (
              <SiteLink
                key={l.id}
                target={l.id}
                className="underline underline-offset-4 hover:text-primary"
              >
                {l.label}
              </SiteLink>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: unknown; reset: () => void }) {
  console.error(error);
  const router = useRouter();
  const { t } = useI18n();
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">{t.error.title}</h1>
        <p className="mt-2 text-sm text-muted-foreground">{t.error.text}</p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            {t.error.retry}
          </button>
          <Link
            to="/{-$section}"
            params={{ section: undefined }}
            className="inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            {t.error.home}
          </Link>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  return (
    <QueryClientProvider client={queryClient}>
      <I18nProvider>
        <Outlet />
        <CookieBanner />
        <Toaster position="top-center" richColors />
      </I18nProvider>
    </QueryClientProvider>
  );
}
