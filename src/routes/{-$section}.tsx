import { useEffect } from "react";
import { createFileRoute, notFound, redirect } from "@tanstack/react-router";
import { BeforeAfter } from "@/components/site/BeforeAfter";
import { Closing } from "@/components/site/Closing";
import { Problems } from "@/components/site/Problems";
import { Sectors } from "@/components/site/Sectors";
import { SiteIntro } from "@/components/site/SiteIntro";
import { Hero } from "@/components/site/Hero";
import { PageLayout } from "@/components/site/PageLayout";
import { Services } from "@/components/site/Services";
import { UseCases } from "@/components/site/UseCases";
import { useI18n } from "@/i18n";
import { OLD_SLUGS, PAGES, SECTIONS, type PageId, type SectionId } from "@/lib/site-map";

const sectionIds = Object.keys(SECTIONS) as SectionId[];
const sectionFromSlug = (slug?: string) => sectionIds.find((id) => SECTIONS[id] === slug);

/** Leva um endereço antigo para a página ou secção que o substituiu. */
function redirectTo(target: SectionId | PageId | "faq") {
  if (target === "faq") {
    return redirect({ to: PAGES.processo, hash: "faq", search: true, replace: true });
  }
  if (target in PAGES) {
    return redirect({ to: PAGES[target as PageId], search: true, replace: true });
  }
  return redirect({
    to: "/{-$section}",
    params: { section: SECTIONS[target as SectionId] },
    search: true,
    replace: true,
  });
}

/**
 * Página inicial. Responde em "/" e no endereço de cada secção (ex.: /servicos),
 * abrindo já nessa secção.
 */
export const Route = createFileRoute("/{-$section}")({
  beforeLoad: ({ params, location }) => {
    const { section } = params;
    if (section) {
      if (Object.hasOwn(OLD_SLUGS, section)) throw redirectTo(OLD_SLUGS[section]);
      if (!sectionFromSlug(section)) throw notFound();
      return;
    }
    // Links muito antigos, com # (ex.: /#contacto).
    const hash = location.hash;
    if (Object.hasOwn(OLD_SLUGS, hash)) throw redirectTo(OLD_SLUGS[hash]);
    if (hash in PAGES || hash in SECTIONS) throw redirectTo(hash as PageId | SectionId);
  },
  component: Index,
});

function Index() {
  const { t } = useI18n();
  const { section } = Route.useParams();

  useEffect(() => {
    const id = sectionFromSlug(section);
    if (!id) return;
    // Espera pelo render inicial antes de fazer scroll.
    const timer = window.setTimeout(
      () => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" }),
      60,
    );
    return () => window.clearTimeout(timer);
  }, [section]);

  return (
    <PageLayout meta={t.meta}>
      <SiteIntro />
      <Hero />
      <Problems />
      <Services />
      <BeforeAfter />
      <Sectors />
      <UseCases />
      <Closing />
    </PageLayout>
  );
}
