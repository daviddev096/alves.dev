/**
 * Raiz de composição: o único lugar que escolhe qual implementação usar para cada porta.
 * Só as rotas e páginas (`src/app`) importam este arquivo, e só no servidor.
 */
import { criarPostService } from '@/application/services/post-service';
import { criarRecadoService } from '@/application/services/recado-service';
import { lerConfigSupabase } from './config/env';
import { criarPostFsRepository } from './filesystem/post-fs-repository';
import { criarLimitadorEmMemoria } from './memory/limitador-em-memoria';
import { criarRecadoSupabaseRepository } from './supabase/recado-supabase-repository';

const configSupabase = lerConfigSupabase();

export const postService = criarPostService(criarPostFsRepository());

export const recadoService = criarRecadoService(
  configSupabase ? criarRecadoSupabaseRepository(configSupabase) : null,
  criarLimitadorEmMemoria(),
);
