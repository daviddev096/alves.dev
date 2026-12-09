import type { LimitadorDeTaxa } from '@/application/ports/limitador-de-taxa';

/**
 * Limite simples guardado na memória do servidor: serve como freio básico,
 * não como proteção completa (cada instância tem a sua contagem).
 */
export function criarLimitadorEmMemoria(maximo = 5, janelaMs = 60_000): LimitadorDeTaxa {
  const tentativas = new Map<string, { n: number; desde: number }>();

  return {
    excedeu(chave) {
      const agora = Date.now();
      const registro = tentativas.get(chave);
      if (!registro || agora - registro.desde > janelaMs) {
        tentativas.set(chave, { n: 1, desde: agora });
        return false;
      }
      registro.n += 1;
      return registro.n > maximo;
    },
  };
}
