import { createFileRoute } from "@tanstack/react-router";
import { Closing } from "@/components/site/Closing";
import { WhyUs } from "@/components/site/WhyUs";
import { Faq } from "@/components/site/Faq";
import { Process } from "@/components/site/Process";
import { PageLayout } from "@/components/site/PageLayout";
import { useI18n } from "@/i18n";

export const Route = createFileRoute("/como-trabalhamos")({ component: ProcessPage });

function ProcessPage() {
  const { t } = useI18n();
  return (
    <PageLayout meta={t.pages.processo}>
      <Process />
      <WhyUs />
      <Faq eyebrow={t.faq.eyebrow} title={t.faq.title} items={t.faq.items} />
      <Closing />
    </PageLayout>
  );
}
