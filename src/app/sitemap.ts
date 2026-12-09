import type { MetadataRoute } from 'next';
import { SITE } from '@/config/site';
import { postService } from '@/infrastructure/container';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const posts = await postService.listar();

  return [
    { url: SITE.url, lastModified: posts[0]?.date },
    { url: `${SITE.url}/artigos`, lastModified: posts[0]?.date },
    { url: `${SITE.url}/mural` },
    { url: `${SITE.url}/sobre` },
    ...posts.map((p) => ({ url: `${SITE.url}/artigos/${p.slug}`, lastModified: p.date })),
  ];
}
