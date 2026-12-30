import { SectionHeading } from "./SectionHeading";
import { useI18n } from "@/i18n";

const columns = "md:grid-cols-[2.5rem_1.7fr_0.8fr_1.1fr] md:gap-x-8";

export function Process() {
  const { t } = useI18n();
  const p = t.process;
  return (
    <section className="pt-32 pb-20 lg:pt-40 lg:pb-28">
      <div className="mx-auto max-w-6xl px-5 lg:px-8">
        <SectionHeading page title={p.title} />
        <div
          aria-hidden
          className={`mt-10 hidden border-b-2 border-foreground pb-3 text-sm font-semibold md:grid ${columns}`}
        >
          <span className="col-span-2">{p.step}</span>
          <span>{p.duration}</span>
          <span>{p.youGet}</span>
        </div>
        <ol className="max-md:mt-8 max-md:border-t-2 max-md:border-foreground">
          {p.items.map((s, i) => (
            <li
              key={s.title}
              className={`grid grid-cols-[2rem_1fr] gap-y-3 border-b border-border py-6 ${columns}`}
            >
              <span className="text-lg font-semibold text-primary tabular-nums" aria-hidden>
                {i + 1}
              </span>
              <div>
                <h3 className="text-lg font-semibold">{s.title}</h3>
                <p className="mt-1 leading-relaxed text-muted-foreground">{s.text}</p>
              </div>
              <p className="max-md:col-start-2">
                <span className="text-muted-foreground md:sr-only">{p.duration}: </span>
                {s.duration}
              </p>
              <p className="max-md:col-start-2 max-md:-mt-2">
                <span className="text-muted-foreground md:sr-only">{p.youGet}: </span>
                {s.deliverable}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
