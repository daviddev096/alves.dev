/** Porta: freio contra envios em excesso. */
export interface LimitadorDeTaxa {
  /** Registra uma tentativa e diz se a chave passou do limite. */
  excedeu(chave: string): boolean;
}
