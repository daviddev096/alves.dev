export const STICKERS = [
  { id: 'estrela', nome: 'Estrela girando', anim: 'spin' },
  { id: 'coracao', nome: 'Coração', anim: 'pulse' },
  { id: 'disquete', nome: 'Disquete', anim: 'bob' },
  { id: 'raio', nome: 'Raio', anim: 'pulse' },
  { id: 'carinha', nome: 'Carinha', anim: 'wig' },
  { id: 'cafe', nome: 'Café', anim: 'bob' },
] as const;

export const STICKER_IDS: readonly string[] = STICKERS.map((s) => s.id);

export function ehSticker(valor: unknown): valor is string {
  return typeof valor === 'string' && STICKER_IDS.includes(valor);
}
