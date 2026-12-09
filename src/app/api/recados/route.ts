import { NextResponse } from 'next/server';
import { recadoService } from '@/infrastructure/container';

// Mural de recados: esta rota só traduz a requisição HTTP e chama o serviço.
// As regras ficam em domain/recado.ts e application/services/recado-service.ts;
// as chaves do Supabase ficam só no servidor (infrastructure/config/env.ts).

export async function GET(req: Request) {
  const topico = new URL(req.url).searchParams.get('topico') ?? '';
  const resultado = await recadoService.listar(topico);

  switch (resultado.tipo) {
    case 'ok':
      return NextResponse.json({ mode: 'remote', items: resultado.itens });
    case 'indisponivel':
      return NextResponse.json({ mode: 'local' });
    case 'invalido':
      return NextResponse.json({ error: resultado.erro }, { status: 400 });
    case 'falha':
      return NextResponse.json({ error: 'falha ao carregar' }, { status: 502 });
  }
}

export async function POST(req: Request) {
  const origem = (req.headers.get('x-forwarded-for') ?? 'desconhecido').split(',')[0].trim();

  let corpo: unknown = null;
  try {
    corpo = await req.json();
  } catch {
    /* corpo ilegível: o serviço responde "inválido" */
  }

  const resultado = await recadoService.criar(corpo, origem);

  switch (resultado.tipo) {
    case 'criado':
    case 'descartado': // robô: finge que deu certo
      return NextResponse.json({ ok: true }, { status: 201 });
    case 'indisponivel':
      return NextResponse.json({ error: 'mural em modo local' }, { status: 503 });
    case 'limite':
      return NextResponse.json({ error: 'muitos recados em pouco tempo' }, { status: 429 });
    case 'invalido':
      return NextResponse.json({ error: resultado.erro }, { status: 400 });
    case 'falha':
      return NextResponse.json({ error: 'falha ao salvar' }, { status: 502 });
  }
}
