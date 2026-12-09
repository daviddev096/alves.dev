import type { Recado } from '@/domain/recado';

// "Modo local": sem banco de dados, o recado fica guardado só neste navegador.
const CHAVE_LOCAL = 'alves-dev:recados';

type RecadoLocal = Recado & { topico: string };

function lerTodos(): RecadoLocal[] {
  const bruto = localStorage.getItem(CHAVE_LOCAL);
  return bruto ? (JSON.parse(bruto) as RecadoLocal[]) : [];
}

export function lerLocal(topico: string): Recado[] {
  try {
    return lerTodos()
      .filter((r) => r.topico === topico)
      .reverse();
  } catch {
    return [];
  }
}

export function salvarLocal(topico: string, recado: Recado): boolean {
  try {
    const todos = lerTodos();
    todos.push({ ...recado, topico });
    localStorage.setItem(CHAVE_LOCAL, JSON.stringify(todos.slice(-300)));
    return true;
  } catch {
    return false;
  }
}
