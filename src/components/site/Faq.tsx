import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { SectionHeading } from "./SectionHeading";

export function Faq({ title, items }: { title: string; items: { q: string; a: string }[] }) {
  return (
    <section id="faq" className="border-t border-border py-20 lg:py-28">
      <div className="mx-auto grid max-w-6xl gap-8 px-5 lg:grid-cols-[1fr_1.8fr] lg:gap-20 lg:px-8">
        <SectionHeading title={title} />
        <Accordion type="single" collapsible className="w-full border-t border-border">
          {items.map((f, i) => (
            <AccordionItem key={i} value={`faq-${i}`}>
              <AccordionTrigger className="py-5 text-left text-lg font-medium">
                {f.q}
              </AccordionTrigger>
              <AccordionContent className="max-w-2xl pb-6 text-base leading-relaxed text-muted-foreground">
                {f.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
