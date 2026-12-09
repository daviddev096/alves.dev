export type ConfigSupabase = { url: string; chave: string };

/**
 * Lê as chaves do Supabase (só existem no servidor).
 * Sem elas, o mural funciona em "modo local" e esta função devolve null.
 */
export function lerConfigSupabase(): ConfigSupabase | null {
  const url = process.env.SUPABASE_URL;
  const chave = process.env.SUPABASE_SERVICE_ROLE_KEY;
  return url && chave ? { url: url.replace(/\/$/, ''), chave } : null;
}
