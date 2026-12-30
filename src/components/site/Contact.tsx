import { useI18n } from "@/i18n";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { takeContactPrefill } from "@/lib/contact-prefill";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Link } from "@tanstack/react-router";
import { cn } from "@/lib/utils";
import { whatsappUrl } from "@/lib/whatsapp";
import { SectionHeading } from "./SectionHeading";

export function Contact() {
  const { t } = useI18n();
  const c = t.contact;
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const formRef = useRef<HTMLFormElement>(null);
  // Formulário em 2 passos: primeiro o essencial, depois detalhes opcionais.
  // Os campos dos dois passos estão sempre no formulário (só se esconde o passo inativo).
  const [step, setStep] = useState<1 | 2>(1);

  // Dados deixados por outra página (ex.: a calculadora de poupança).
  useEffect(() => {
    const data = takeContactPrefill();
    const form = formRef.current;
    if (!data || !form) return;
    for (const [name, value] of Object.entries(data)) {
      const field = form.elements.namedItem(name);
      if (value && (field instanceof HTMLInputElement || field instanceof HTMLTextAreaElement)) {
        field.value = value;
      }
    }
    form.querySelector<HTMLInputElement>("#nome")?.focus({ preventScroll: true });
  }, []);

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formElement = e.currentTarget;

    if (step === 1) {
      setStep(2);
      window.setTimeout(() => formElement.querySelector<HTMLInputElement>("#empresa")?.focus(), 50);
      return;
    }

    setIsSubmitting(true);
    const formData = new FormData(formElement);
    formData.append("access_key", "b99945c3-527f-45b9-a979-6d4456274b23");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      });

      const data = await response.json();

      if (data.success) {
        toast.success(c.successTitle, { description: c.successDesc });
        formElement.reset();
        setStep(1);
      } else {
        // Mantém os dados no formulário para a pessoa poder tentar de novo.
        toast.error(c.errorTitle, { description: c.errorDesc, duration: 10000 });
      }
    } catch {
      // Falha de rede/ligação: o pedido NÃO chegou. Avisar e manter os dados.
      toast.error(c.errorTitle, { description: c.errorDesc, duration: 10000 });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section data-contact className="bg-surface pt-32 pb-20 lg:pt-40 lg:pb-28">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 lg:grid-cols-[1fr_1.3fr] lg:gap-20 lg:px-8">
        <div>
          <SectionHeading page title={c.title} description={c.description} />
          <ul className="mt-6 list-disc space-y-1.5 pl-5 marker:text-primary">
            {c.promises.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>
          <div className="mt-10 border-t border-border pt-6">
            <h3 className="text-lg font-semibold">{c.talkTitle}</h3>
            <p className="mt-1 text-muted-foreground">{c.talkText}</p>
            <address className="mt-4 space-y-1.5 not-italic">
              <a
                href="tel:+351924890248"
                className="block w-fit text-xl font-semibold hover:text-primary"
              >
                +351 924 890 248
              </a>
              <a
                href="mailto:geralnexia@gmail.com"
                className="block w-fit underline underline-offset-4 hover:text-primary"
              >
                geralnexia@gmail.com
              </a>
              <a
                href={whatsappUrl(t.floating.whatsappMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="block w-fit underline underline-offset-4 hover:text-primary"
              >
                {t.floating.whatsapp}
              </a>
              <p className="text-muted-foreground">{c.location}</p>
            </address>
          </div>
        </div>

        <form
          ref={formRef}
          onSubmit={onSubmit}
          className="self-start rounded-md border border-border bg-card p-6 sm:p-8"
        >
          <div className="mb-7">
            <div className="flex items-center justify-between gap-4">
              <p className="text-sm font-semibold">{step === 1 ? c.step1Title : c.step2Title}</p>
              <p className="text-xs text-muted-foreground">
                {c.stepOf.replace("{n}", String(step))}
              </p>
            </div>
          </div>

          {/* Passo 1: o essencial */}
          <div className={cn("grid gap-5", step !== 1 && "hidden")}>
            <div className="grid gap-5 sm:grid-cols-2">
              <Field
                id="nome"
                label={c.fields.nome.label}
                required
                placeholder={c.fields.nome.placeholder}
              />
              <Field
                id="email"
                label={c.fields.email.label}
                type="email"
                required
                placeholder={c.fields.email.placeholder}
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="descricao">{c.needLabel}</Label>
              <Textarea
                id="descricao"
                name="descricao"
                rows={5}
                required
                placeholder={c.fields.descricao.placeholder}
              />
            </div>
          </div>

          {/* Passo 2: detalhes opcionais */}
          <div className={cn("grid gap-5", step !== 2 && "hidden")}>
            <p className="-mt-2 text-sm text-muted-foreground">{c.step2Hint}</p>
            <div className="grid gap-5 sm:grid-cols-2">
              <Field
                id="empresa"
                label={c.fields.empresa.label}
                placeholder={c.fields.empresa.placeholder}
              />
              <Field
                id="telefone"
                label={c.fields.telefone.label}
                type="tel"
                placeholder={c.fields.telefone.placeholder}
              />
              <Field
                id="colaboradores"
                label={c.fields.colaboradores.label}
                type="number"
                min={1}
                placeholder={c.fields.colaboradores.placeholder}
              />
              <Field
                id="area"
                label={c.fields.area.label}
                placeholder={c.fields.area.placeholder}
              />
            </div>
            <Field
              id="problema"
              label={c.fields.problema.label}
              placeholder={c.fields.problema.placeholder}
            />
          </div>

          <div className="mt-7 flex gap-3">
            {step === 2 && (
              <Button
                type="button"
                variant="outline"
                size="xl"
                className="px-5"
                onClick={() => setStep(1)}
                aria-label={c.back}
              >
                {c.back}
              </Button>
            )}
            <Button type="submit" size="xl" className="flex-1" disabled={isSubmitting}>
              {step === 1 ? c.next : isSubmitting ? c.submitting : c.submit}
            </Button>
          </div>
          <p className="mt-4 text-sm text-muted-foreground">
            {c.privacyNote}{" "}
            <Link
              to="/politica-de-privacidade"
              className="underline underline-offset-2 hover:text-primary"
            >
              {c.privacyLink}
            </Link>
            .
          </p>
        </form>
      </div>
    </section>
  );
}

function Field({
  id,
  label,
  ...props
}: { id: string; label: string } & React.ComponentProps<typeof Input>) {
  return (
    <div className="grid gap-2">
      <Label htmlFor={id}>{label}</Label>
      <Input id={id} name={id} {...props} />
    </div>
  );
}
