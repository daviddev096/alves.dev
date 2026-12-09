import { pareceRobo, topicoValido, validarNovoRecado } from '@/domain/recado';
import type { Recado } from '@/domain/recado';
import type { LimitadorDeTaxa } from '../ports/limitador-de-taxa';
import type { RecadoRepository } from '../ports/recado-repository';

export type ResultadoListar =
  | { tipo: 'ok'; itens: Recado[] }
  | { tipo: 'invalido'; erro: string }
  | { tipo: 'indisponivel' }
  | { tipo: 'falha' };

export type ResultadoCriar =
  | { tipo: 'criado' }
  | { tipo: 'descartado' }
  | { tipo: 'invalido'; erro: string }
  | { tipo: 'limite' }
  | { tipo: 'indisponivel' }
  | { tipo: 'falha' };

/**
 * `repositorio` é null quando o mural não está ligado a um banco de dados
 * ("modo local": o navegador guarda os recados por conta própria).
 */
export function criarRecadoService(
  repositorio: RecadoRepository | null,
  limitador: LimitadorDeTaxa,
) {
  return {
    async listar(topico: string): Promise<ResultadoListar> {
      if (!repositorio) return { tipo: 'indisponivel' };
      if (!topicoValido(topico)) return { tipo: 'invalido', erro: 'tópico inválido' };
      try {
        return { tipo: 'ok', itens: await repositorio.listarPorTopico(topico) };
      } catch {
        return { tipo: 'falha' };
      }
    },

    async criar(entrada: unknown, origem: string): Promise<ResultadoCriar> {
      if (!repositorio) return { tipo: 'indisponivel' };
      if (limitador.excedeu(origem)) return { tipo: 'limite' };

      if (typeof entrada !== 'object' || entrada === null || Array.isArray(entrada)) {
        return { tipo: 'invalido', erro: 'corpo inválido' };
      }
      const dados = entrada as Record<string, unknown>;
      if (pareceRobo(dados)) return { tipo: 'descartado' };

      const validacao = validarNovoRecado(dados);
      if (!validacao.ok) return { tipo: 'invalido', erro: validacao.erro };

      try {
        await repositorio.criar(validacao.recado);
        return { tipo: 'criado' };
      } catch {
        return { tipo: 'falha' };
      }
    },
  };
}

export type RecadoService = ReturnType<typeof criarRecadoService>;
