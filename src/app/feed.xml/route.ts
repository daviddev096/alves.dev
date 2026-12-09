import { SITE } from '@/config/site';
import { postService } from '@/infrastructure/container';

export const dynamic = 'force-static';

function escapar(texto: string): string {
  return texto
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export async function GET() {
  const itens = (await postService.listar())
    .map((p) => {
      const link = `${SITE.url}/artigos/${p.slug}`;
      return `    <item>
      <title>${escapar(p.title)}</title>
      <link>${link}</link>
      <guid isPermaLink="true">${link}</guid>
      <pubDate>${new Date(`${p.date}T12:00:00Z`).toUTCString()}</pubDate>
      <description>${escapar(p.summary)}</description>
    </item>`;
    })
    .join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
  <channel>
    <title>${escapar(SITE.name)}</title>
    <link>${SITE.url}</link>
    <description>${escapar(SITE.description)}</description>
    <language>pt-BR</language>
${itens}
  </channel>
</rss>
`;

  return new Response(xml, {
    headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' },
  });
}
