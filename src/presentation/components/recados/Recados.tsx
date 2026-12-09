'use client';

import { useId, useState } from 'react';
import type { FormEvent } from 'react';
import { LIMITES } from '@/domain/recado';
import { STICKERS } from '@/domain/sticker';
import { Sticker } from '@/presentation/components/ui/Sticker';
import { useRecados } from '@/presentation/hooks/useRecados';

function formatarQuando(iso: string): string {
  const data = new Date(iso);
  if (Number.isNaN(data.getTime())) return '';
  return new Intl.DateTimeFormat('pt-BR', { dateStyle: 'medium', timeStyle: 'short' }).format(data);
}

export function Recados({ topico, titulo }: { topico: string; titulo: string }) {
  const uid = useId();
  const { modo, itens, enviando, aviso, enviar } = useRecados(topico);
  const [nome, setNome] = useState('');
  const [mensagem, setMensagem] = useState('');
  const [sticker, setSticker] = useState<string | null>('estrela');
  const [isca, setIsca] = useState(''); // campo invisível: robôs preenchem, pessoas não

  async function aoEnviar(evento: FormEvent<HTMLFormElement>) {
    evento.preventDefault();
    const enviado = await enviar({ nome, mensagem, sticker, isca });
    if (enviado) setMensagem('');
  }

  const campo =
    'w-full border-0 border-b border-rule bg-transparent py-2.5 text-base text-fg outline-none placeholder:text-mut focus:border-acc';
  const rotulo = 'mb-1.5 block font-mono text-xs text-mut';

  return (
    <section aria-label={titulo} className="pt-8">
      {modo === 'local' && (
        <p className="mb-8 rounded-xl border border-line bg-soft p-4 text-sm text-body">
          O mural ainda não está ligado a um banco de dados. Por enquanto, o que você escrever fica
          salvo só neste navegador.
        </p>
      )}

      <div className="flex flex-wrap items-start gap-x-12 gap-y-10">
        <form onSubmit={aoEnviar} className="flex min-w-0 flex-1 basis-72 flex-col gap-6">
          <div>
            <label htmlFor={`${uid}-nome`} className={rotulo}>
              nome
            </label>
            <input
              id={`${uid}-nome`}
              type="text"
              required
              maxLength={LIMITES.nomeMax}
              autoComplete="nickname"
              value={nome}
              onChange={(e) => setNome(e.target.value)}
              placeholder="Como quer ser chamado(a)?"
              className={campo}
            />
          </div>

          <div>
            <label htmlFor={`${uid}-msg`} className={rotulo}>
              recado
            </label>
            <textarea
              id={`${uid}-msg`}
              required
              maxLength={LIMITES.mensagemMax}
              rows={3}
              value={mensagem}
              onChange={(e) => setMensagem(e.target.value)}
              placeholder="Escreva sua mensagem"
              className={`${campo} min-h-[88px] resize-y`}
            />
            <span className="mt-1 block text-right font-mono text-xs text-mut">
              {mensagem.length}/{LIMITES.mensagemMax}
            </span>
          </div>

          <fieldset>
            <legend className={rotulo}>figurinha</legend>
            <div className="flex flex-wrap gap-1">
              {STICKERS.map((s) => {
                const ativo = sticker === s.id;
                return (
                  <button
                    key={s.id}
                    type="button"
                    aria-pressed={ativo}
                    aria-label={s.nome}
                    title={s.nome}
                    onClick={() => setSticker(ativo ? null : s.id)}
                    className={`grid size-12 cursor-pointer place-items-center rounded-full border text-acc transition-colors ${
                      ativo ? 'border-acc bg-soft' : 'border-line hover:border-fg'
                    }`}
                  >
                    <Sticker id={s.id} size={24} />
                  </button>
                );
              })}
            </div>
          </fieldset>

          {/* isca anti-robô: fora da tela e fora da ordem de tabulação */}
          <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
            <label>
              Não preencha este campo
              <input
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={isca}
                onChange={(e) => setIsca(e.target.value)}
              />
            </label>
          </div>

          <button
            type="submit"
            disabled={enviando || modo === 'carregando' || modo === 'erro'}
            className="min-h-12 cursor-pointer self-start rounded-full bg-btn px-7 font-display text-base font-bold text-btnfg transition-colors hover:bg-btnh disabled:cursor-not-allowed disabled:opacity-50"
          >
            {enviando ? 'Enviando...' : 'Assinar o mural'}
          </button>

          <p
            role="status"
            aria-live="polite"
            className={`min-h-5 text-sm ${aviso?.erro ? 'text-[#d1275a] dark:text-[#ff7aa8]' : 'text-body'}`}
          >
            {aviso?.texto}
          </p>
        </form>

        <div className="min-w-0 flex-1 basis-72">
          {modo === 'carregando' && <p className="text-mut">Carregando recados...</p>}
          {modo === 'erro' && (
            <p className="text-body">Não consegui carregar os recados agora. Tente de novo mais tarde.</p>
          )}
          {(modo === 'remoto' || modo === 'local') && itens.length === 0 && (
            <p className="text-body">Ninguém assinou ainda. Seja a primeira pessoa!</p>
          )}
          <ul className="m-0 list-none p-0">
            {itens.map((r, i) => (
              <li
                key={r.id ?? `${r.created_at}-${i}`}
                className="flex gap-4 border-b border-line py-5 first:pt-0"
              >
                <div className="grid size-10 shrink-0 place-items-center">
                  {r.sticker ? <Sticker id={r.sticker} size={28} variant="cor" /> : null}
                </div>
                <div className="min-w-0">
                  <b className="text-[15px] font-semibold">{r.nome}</b>
                  <small className="ml-2 text-xs text-mut">{formatarQuando(r.created_at)}</small>
                  <p className="mt-1 whitespace-pre-wrap break-words leading-relaxed text-body">
                    {r.mensagem}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
