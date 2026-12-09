import { ehSticker } from './sticker';

/** Recado como aparece no mural. */
export type Recado = {
  id?: number | string;
  nome: string;
  mensagem: string;
  sticker: string | null;
  created_at: string;
};

export type NovoRecado = {
  topico: string;
  nome: string;
  mensagem: string;
  sticker: string | null;
};

export const LIMITES = { nomeMax: 30, mensagemMax: 300 } as const;

const TOPICO = /^(mural|post:[a-z0-9-]{1,80})$/;

export const TOPICO_MURAL = 'mural';

export function topicoDoPost(slug: string): string {
  return `post:${slug}`;
}

export function topicoValido(topico: string): boolean {
  return TOPICO.test(topico);
}

/** Campo invisível do formulário: pessoas não preenchem, robôs sim. */
export function pareceRobo(entrada: Record<string, unknown>): boolean {
  return typeof entrada.website === 'string' && entrada.website.trim() !== '';
}

export type Validacao = { ok: true; recado: NovoRecado } | { ok: false; erro: string };

export function validarNovoRecado(entrada: Record<string, unknown>): Validacao {
  const topico = String(entrada.topico ?? '');
  const nome = String(entrada.nome ?? '').trim();
  const mensagem = String(entrada.mensagem ?? '').trim();
  const sticker = ehSticker(entrada.sticker) ? entrada.sticker : null;

  if (!topicoValido(topico)) return { ok: false, erro: 'tópico inválido' };
  if (nome.length < 1 || nome.length > LIMITES.nomeMax) {
    return { ok: false, erro: `nome deve ter de 1 a ${LIMITES.nomeMax} caracteres` };
  }
  if (mensagem.length < 1 || mensagem.length > LIMITES.mensagemMax) {
    return { ok: false, erro: `recado deve ter de 1 a ${LIMITES.mensagemMax} caracteres` };
  }
  return { ok: true, recado: { topico, nome, mensagem, sticker } };
}
