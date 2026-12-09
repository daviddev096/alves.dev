/** "2026-12-04" -> "04/12/2026" */
export function formatDate(date: string): string {
  const [ano, mes, dia] = date.split('-');
  return ano && mes && dia ? `${dia}/${mes}/${ano}` : date;
}

/** "2026-12" -> "dezembro de 2026" */
export function mesAno(chave: string): string {
  const data = new Date(`${chave}-15T12:00:00`);
  if (Number.isNaN(data.getTime())) return chave;
  return new Intl.DateTimeFormat('pt-BR', { month: 'long', year: 'numeric' }).format(data);
}
