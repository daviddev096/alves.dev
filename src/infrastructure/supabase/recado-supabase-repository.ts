import type { RecadoRepository } from '@/application/ports/recado-repository';
import type { Recado } from '@/domain/recado';
import type { ConfigSupabase } from '../config/env';

/** Guarda os recados na tabela `recados` do Supabase (API REST, chave só no servidor). */
export function criarRecadoSupabaseRepository(cfg: ConfigSupabase): RecadoRepository {
  const cabecalhos = { apikey: cfg.chave, Authorization: `Bearer ${cfg.chave}` };

  return {
    async listarPorTopico(topico) {
      const consulta = new URLSearchParams({
        select: 'id,nome,mensagem,sticker,created_at',
        topico: `eq.${topico}`,
        visivel: 'eq.true',
        order: 'created_at.desc',
        limit: '100',
      });
      const resposta = await fetch(`${cfg.url}/rest/v1/recados?${consulta.toString()}`, {
        headers: cabecalhos,
        cache: 'no-store',
      });
      if (!resposta.ok) throw new Error(`supabase respondeu ${resposta.status}`);
      return (await resposta.json()) as Recado[];
    },

    async criar(recado) {
      const resposta = await fetch(`${cfg.url}/rest/v1/recados`, {
        method: 'POST',
        headers: { ...cabecalhos, 'Content-Type': 'application/json', Prefer: 'return=minimal' },
        body: JSON.stringify(recado),
      });
      if (!resposta.ok) throw new Error(`supabase respondeu ${resposta.status}`);
    },
  };
}
