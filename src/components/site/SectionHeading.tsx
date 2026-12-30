export function SectionHeading({
  title,
  description,
  page = false,
}: {
  title: string;
  description?: string;
  /** Título principal de uma página (h1, maior). */
  page?: boolean;
}) {
  const Tag = page ? "h1" : "h2";
  return (
    <div className="max-w-2xl">
      <Tag
        className={
          page
            ? "text-4xl font-semibold tracking-tight text-balance sm:text-5xl"
            : "text-3xl font-semibold tracking-tight text-balance sm:text-4xl"
        }
      >
        {title}
      </Tag>
      {description && (
        <p className="mt-4 text-lg leading-relaxed text-muted-foreground">{description}</p>
      )}
    </div>
  );
}
