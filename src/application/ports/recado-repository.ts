import type { NovoRecado, Recado } from '@/domain/recado';

/** Porta: onde os recados são guardados. Lança erro se o armazenamento falhar. */
export interface RecadoRepository {
  listarPorTopico(topico: string): Promise<Recado[]>;
  criar(recado: NovoRecado): Promise<void>;
}
