export type Errors = Record<string, string>;

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const check = (rules: Record<string, string | false>): Errors =>
  Object.fromEntries(Object.entries(rules).filter((entry): entry is [string, string] => Boolean(entry[1])));

export const emailError = (value: string) =>
  !value ? "Informe seu e-mail." : !EMAIL.test(value) && "Digite um e-mail válido, como nome@exemplo.com.";

export const passwordError = (value: string) =>
  !value ? "Informe uma senha." : value.length < 6 && "A senha precisa ter pelo menos 6 caracteres.";

// aceita só caminhos internos, para o ?next= não levar o usuário a outro site
export const safeNext = (value: string | null, fallback = "/conta") =>
  value && /^\/(?![\\/])/.test(value) ? value : fallback;

export function focusFirstError(form: HTMLFormElement, errors: Errors) {
  const first = Object.keys(errors)[0];
  const field = first && form.elements.namedItem(first);
  if (field instanceof HTMLElement) field.focus();
}
