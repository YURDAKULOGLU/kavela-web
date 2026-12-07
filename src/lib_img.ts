import type { ImageMetadata } from 'astro';

const files = import.meta.glob<{ default: ImageMetadata }>('./assets/img/*.{webp,jpg,png}', { eager: true });
const byName: Record<string, ImageMetadata> = {};
for (const [path, mod] of Object.entries(files)) {
  byName[path.split('/').pop()!.replace(/\.[a-z]+$/, '')] = mod.default;
}
export function img(name: string): ImageMetadata {
  const found = byName[name];
  if (!found) throw new Error(`image not found in src/assets/img: ${name}`);
  return found;
}
