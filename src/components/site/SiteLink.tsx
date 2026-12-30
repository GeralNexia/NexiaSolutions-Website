import type { ComponentProps } from "react";
import { Link } from "@tanstack/react-router";
import { PAGES, SECTIONS, type PageId, type SectionId } from "@/lib/site-map";

type SiteLinkProps = Omit<ComponentProps<"a">, "href" | "id"> & {
  /** Página, secção da página inicial, perguntas frequentes ou "home". */
  target: PageId | SectionId | "faq" | "home";
};

const isPage = (id: string): id is PageId => id in PAGES;

/** Ligação interna: muda de página sem recarregar e mantém parâmetros como ?lang=. */
export function SiteLink({ target, onClick, ...props }: SiteLinkProps) {
  if (target === "faq") {
    return <Link to={PAGES.processo} hash="faq" search onClick={onClick} {...props} />;
  }
  if (isPage(target)) {
    return <Link to={PAGES[target]} search onClick={onClick} {...props} />;
  }
  if (target === "home") {
    return (
      <Link to="/{-$section}" params={{ section: undefined }} search onClick={onClick} {...props} />
    );
  }
  return (
    <Link
      to="/{-$section}"
      params={{ section: SECTIONS[target] }}
      search
      resetScroll={false}
      onClick={(e) => {
        // Já na página inicial: volta à secção mesmo que o endereço não mude.
        document.getElementById(target)?.scrollIntoView({ behavior: "smooth" });
        onClick?.(e);
      }}
      {...props}
    />
  );
}
