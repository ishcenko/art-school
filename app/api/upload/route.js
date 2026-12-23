import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { randomUUID } from 'node:crypto';
import sharp from 'sharp';
import { fail, handle, json, requireAdmin } from '@/lib/api';

const MAX = 8 * 1024 * 1024;

export const POST = handle(async (req) => {
  const { error } = await requireAdmin();
  if (error) return error;
  if (Number(req.headers.get('content-length')) > MAX + 10_000) return fail('Файл більший за 8 МБ', 413);
  const file = (await req.formData().catch(() => null))?.get('file');
  if (!file || typeof file === 'string') return fail('Файл не передано');
  if (file.size > MAX) return fail('Файл більший за 8 МБ', 413);

  let buf = Buffer.from(await file.arrayBuffer());
  let ext;
  if (buf.subarray(0, 5).toString() === '%PDF-') ext = 'pdf';
  else {
    try {
      const img = sharp(buf);
      const { format } = await img.metadata();
      if (!['jpeg', 'png', 'webp', 'gif'].includes(format)) return fail('Дозволені JPG, PNG, WEBP, GIF та PDF');
      // Оптимізація: не ширше 1600px, формат WebP
      buf = await img.rotate().resize({ width: 1600, height: 1600, fit: 'inside', withoutEnlargement: true }).webp({ quality: 80 }).toBuffer();
      ext = 'webp';
    } catch { return fail('Дозволені JPG, PNG, WEBP, GIF та PDF'); }
  }
  const dir = path.join(process.cwd(), 'uploads');
  await mkdir(dir, { recursive: true });
  const name = `${randomUUID()}.${ext}`;
  await writeFile(path.join(dir, name), buf);
  return json({ url: `/uploads/${name}` }, 201);
});
