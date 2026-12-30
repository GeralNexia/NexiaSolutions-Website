import { createFileRoute } from "@tanstack/react-router";
import { Contact } from "@/components/site/Contact";
import { PageLayout } from "@/components/site/PageLayout";
import { useI18n } from "@/i18n";

export const Route = createFileRoute("/contacto")({ component: ContactPage });

function ContactPage() {
  const { t } = useI18n();
  return (
    <PageLayout meta={t.pages.contacto}>
      <Contact />
    </PageLayout>
  );
}
