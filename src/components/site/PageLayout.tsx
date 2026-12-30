import { useEffect, type ReactNode } from "react";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";
import { FloatingContact } from "./FloatingContact";

/** Estrutura comum às páginas, com o título e a descrição no idioma escolhido. */
export function PageLayout({
  meta,
  children,
}: {
  meta: { title: string; description: string };
  children: ReactNode;
}) {
  useEffect(() => {
    document.title = meta.title;
    document
      .querySelector<HTMLMetaElement>('meta[name="description"]')
      ?.setAttribute("content", meta.description);
  }, [meta]);

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Navbar />
      <main className="flex-1">{children}</main>
      <Footer />
      <FloatingContact />
    </div>
  );
}
