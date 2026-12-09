import { STICKERS } from '@/domain/sticker';

type Props = {
  id: string;
  size?: number;
  /** "linha": só contorno (usa a cor do texto). "cor": preenchida, para os comentários. */
  variant?: 'linha' | 'cor';
  animar?: boolean;
};

const PREENCHIMENTO: Record<string, string> = {
  estrela: '#FFB020',
  coracao: '#FF5CA8',
  disquete: '#6D5BFF',
  raio: '#2EE6A6',
  carinha: '#FFB020',
  cafe: '#FFFFFF',
};

export function Sticker({ id, size = 28, variant = 'linha', animar = true }: Props) {
  const definicao = STICKERS.find((s) => s.id === id);
  if (!definicao) return null;

  const colorido = variant === 'cor';
  const preenchimento = colorido ? (PREENCHIMENTO[id] ?? 'none') : 'none';
  const traco = colorido ? '#12122B' : 'currentColor';

  return (
    <svg
      className={`block ${animar ? `anim-${definicao.anim}` : ''}`}
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      stroke={traco}
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {id === 'estrela' && (
        <path
          d="M16 3l3.8 8.2 8.9 1-6.6 6 1.9 8.8L16 22.5 8 27l1.9-8.8-6.6-6 8.9-1z"
          fill={preenchimento}
        />
      )}
      {id === 'coracao' && (
        <path
          d="M16 28S4 20.5 4 12.5A6.5 6.5 0 0 1 16 9a6.5 6.5 0 0 1 12 3.5C28 20.5 16 28 16 28z"
          fill={preenchimento}
        />
      )}
      {id === 'disquete' && (
        <>
          <path d="M5 5h18l4 4v18H5z" fill={preenchimento} />
          <path d="M10 5v8h11V5M10 27v-8h12v8" />
        </>
      )}
      {id === 'raio' && <path d="M18 3L6 18h8l-2 11 12-15h-8z" fill={preenchimento} />}
      {id === 'carinha' && (
        <>
          <circle cx="16" cy="16" r="12" fill={preenchimento} />
          <path d="M11.5 13.5v.1M20.5 13.5v.1M10 19c1.5 3.5 10.5 3.5 12 0" />
        </>
      )}
      {id === 'cafe' && (
        <>
          <path d="M6 11h17v9a6 6 0 0 1-6 6h-5a6 6 0 0 1-6-6z" fill={preenchimento} />
          <path d="M23 13h2.5a3 3 0 0 1 0 6H23M11 3c-1.5 2 1.5 3 0 5M16 3c-1.5 2 1.5 3 0 5" />
        </>
      )}
    </svg>
  );
}
