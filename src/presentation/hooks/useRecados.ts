'use client';

import { useCallback, useEffect, useState } from 'react';
import type { Recado } from '@/domain/recado';
import { carregarRecados, enviarRecado } from '@/presentation/clients/recados-api';
import { lerLocal, salvarLocal } from '@/presentation/clients/recados-local';

export type ModoRecados = 'carregando' | 'remoto' | 'local' | 'erro';
export type Aviso = { texto: string; erro: boolean };

type Dados = { nome: string; mensagem: string; sticker: string | null; isca: string };

/** Estado e ações do mural de um tópico: carrega, envia e cai para o modo local se preciso. */
export function useRecados(topico: string) {
  const [modo, setModo] = useState<ModoRecados>('carregando');
  const [itens, setItens] = useState<Recado[]>([]);
  const [enviando, setEnviando] = useState(false);
  const [aviso, setAviso] = useState<Aviso | null>(null);

  const carregar = useCallback(async () => {
    try {
      const resultado = await carregarRecados(topico);
      if (resultado.modo === 'local') {
        setModo('local');
        setItens(lerLocal(topico));
      } else {
        setModo('remoto');
        setItens(resultado.itens);
      }
    } catch {
      setModo('erro');
    }
  }, [topico]);

  useEffect(() => {
    void carregar();
  }, [carregar]);

  /** Devolve true quando o recado foi enviado (para o formulário limpar o texto). */
  async function enviar(dados: Dados): Promise<boolean> {
    const nome = dados.nome.trim();
    const mensagem = dados.mensagem.trim();
    if (!nome || !mensagem) {
      setAviso({ texto: 'Preencha o nome e o recado.', erro: true });
      return false;
    }

    setEnviando(true);
    setAviso(null);
    try {
      if (modo === 'local') {
        const ok = salvarLocal(topico, {
          nome,
          mensagem,
          sticker: dados.sticker,
          created_at: new Date().toISOString(),
        });
        if (!ok) throw new Error('local');
      } else {
        const resultado = await enviarRecado({
          topico,
          nome,
          mensagem,
          sticker: dados.sticker,
          website: dados.isca,
        });
        if (resultado === 'limite') {
          setAviso({
            texto: 'Calma! Muitos recados em pouco tempo. Tente de novo em instantes.',
            erro: true,
          });
          return false;
        }
      }
      setAviso({ texto: 'Recado enviado! Valeu pela visita.', erro: false });
      await carregar();
      return true;
    } catch {
      setAviso({ texto: 'Não consegui enviar agora. Tente de novo.', erro: true });
      return false;
    } finally {
      setEnviando(false);
    }
  }

  return { modo, itens, enviando, aviso, enviar };
}
