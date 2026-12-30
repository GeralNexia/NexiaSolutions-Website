import { createFileRoute } from "@tanstack/react-router";
import { Closing } from "@/components/site/Closing";
import { WebsiteSteps } from "@/components/site/WebsiteSteps";
import { Faq } from "@/components/site/Faq";
import { Websites } from "@/components/site/Websites";
import { PageLayout } from "@/components/site/PageLayout";
import { useI18n } from "@/i18n";

export const Route = createFileRoute("/websites")({ component: WebsitesPage });

function WebsitesPage() {
  const { t } = useI18n();
  return (
    <PageLayout meta={t.pages.websites}>
      <Websites />
      <WebsiteSteps />
      <Faq eyebrow={t.faq.eyebrow} title={t.websitesPage.faqTitle} items={t.websitesPage.faq} />
      <Closing />
    </PageLayout>
  );
}
