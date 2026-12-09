import type { Recado } from '@/domain/recado';

export type RecadosCarregados =
  | { modo: 'local' }
  | { modo: 'remoto'; itens: Recado[] };

/** Pede os recados de um tópico à API do site. Lança erro se não conseguir. */
export async function carregarRecados(topico: string): Promise<RecadosCarregados> {
  const resposta = await fetch(`/api/recados?topico=${encodeURIComponent(topico)}`, {
    cache: 'no-store',
  });
  if (!resposta.ok) throw new Error('falha ao carregar');
  const dados = (await resposta.json()) as { mode: 'local' | 'remote'; items?: Recado[] };
  return dados.mode === 'local' ? { modo: 'local' } : { modo: 'remoto', itens: dados.items ?? [] };
}

export type EnvioRecado = {
  topico: string;
  nome: string;
  mensagem: string;
  sticker: string | null;
  /** campo-isca anti-robô */
  website: string;
};

/** Envia um recado. Devolve 'limite' quando o servidor pede calma; lança erro nas demais falhas. */
export async function enviarRecado(envio: EnvioRecado): Promise<'ok' | 'limite'> {
  const resposta = await fetch('/api/recados', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(envio),
  });
  if (resposta.status === 429) return 'limite';
  if (!resposta.ok) throw new Error('falha ao enviar');
  return 'ok';
}
