import fs from 'fs';
import path from 'path';
import { pages, projects, type Section } from '../../seo';

export const dynamic = 'force-static';
export const dynamicParams = false;

export function generateStaticParams() {
  return [...Object.keys(pages), ...projects.map((p) => p.slug)].map((id) => ({ id }));
}

export function GET(_: Request, { params: { id } }: { params: { id: string } }) {
  const valid =
    projects.some((p) => p.slug === id) ||
    Object.prototype.hasOwnProperty.call(pages, id as Section);
  if (!valid) return new Response(null, { status: 404 });

  const filePath = path.join(process.cwd(), 'public', 'share-cards', `${id}.png`);
  if (!fs.existsSync(filePath)) return new Response(null, { status: 404 });

  const buffer = fs.readFileSync(filePath);
  return new Response(buffer, {
    headers: {
      'Content-Type': 'image/png',
      'Cache-Control': 'public, max-age=31536000, immutable',
    },
  });
}
