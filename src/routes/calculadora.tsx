import { createFileRoute } from "@tanstack/react-router";
import { CalculatorMethod } from "@/components/site/CalculatorMethod";
import { Stats } from "@/components/site/Stats";
import { SavingsCalculator } from "@/components/site/SavingsCalculator";
import { PageLayout } from "@/components/site/PageLayout";
import { useI18n } from "@/i18n";

export const Route = createFileRoute("/calculadora")({ component: CalculatorPage });

function CalculatorPage() {
  const { t } = useI18n();
  return (
    <PageLayout meta={t.pages.calculadora}>
      <SavingsCalculator />
      <CalculatorMethod />
      <Stats />
    </PageLayout>
  );
}
