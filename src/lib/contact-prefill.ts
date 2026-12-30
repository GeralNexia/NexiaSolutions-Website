/**
 * Permite que outras páginas (ex.: a calculadora) deixem dados para o formulário
 * de contacto, que os lê quando a página de contacto abre.
 */
export type ContactPrefill = { problema?: string; descricao?: string };

let pending: ContactPrefill | null = null;

export function prefillContact(data: ContactPrefill) {
  pending = data;
}

export function takeContactPrefill() {
  const data = pending;
  pending = null;
  return data;
}
