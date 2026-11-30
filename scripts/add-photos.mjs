#!/usr/bin/env node
/**
 * Adds photos to the website gallery.
 *
 *   1. Put original photos (JPG / PNG / WEBP / HEIC*) in  photos-inbox/
 *   2. Run:  npm run photos
 *   3. Edit content/gallery.json: write a description ("alt") for each new
 *      photo and set "approved": true once publishing is confirmed
 *      (including written consent from any client shown).
 *
 * Each photo is resized to max 1600px, converted to WebP, and stripped of
 * all metadata (EXIF, GPS location, camera details). Processed originals are
 * moved to photos-inbox/done/ so they are not processed twice.
 *
 * *HEIC support depends on the installed libvips build.
 */
import { readdir, mkdir, readFile, writeFile, rename } from "node:fs/promises";
import { existsSync } from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import sharp from "sharp";

const root = process.cwd();
const inbox = path.join(root, "photos-inbox");
const done = path.join(inbox, "done");
const outDir = path.join(root, "public", "images", "gallery");
const manifestPath = path.join(root, "content", "gallery.json");
const SUPPORTED = new Set([".jpg", ".jpeg", ".png", ".webp", ".heic", ".heif", ".avif"]);
const MAX_SIZE = 1600;

export function slugify(name) {
  return (
    name
      .normalize("NFKD")
      .replace(/[̀-ͯ]/g, "")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "")
      .slice(0, 60) || "photo"
  );
}

async function main() {
  if (!existsSync(inbox)) {
    await mkdir(inbox, { recursive: true });
    console.log("Created photos-inbox/. Put photos in it and run `npm run photos` again.");
    return;
  }
  await mkdir(outDir, { recursive: true });
  await mkdir(done, { recursive: true });

  const manifest = JSON.parse(await readFile(manifestPath, "utf8"));
  const used = new Set(manifest.map((p) => p.src));
  const files = (await readdir(inbox, { withFileTypes: true }))
    .filter((d) => d.isFile() && SUPPORTED.has(path.extname(d.name).toLowerCase()))
    .map((d) => d.name)
    .sort();

  if (files.length === 0) {
    console.log("No new photos in photos-inbox/.");
    return;
  }

  let added = 0;
  for (const file of files) {
    let base = slugify(path.parse(file).name);
    let src = `/images/gallery/${base}.webp`;
    for (let i = 2; used.has(src); i++) src = `/images/gallery/${base}-${i}.webp`;

    try {
      const info = await sharp(path.join(inbox, file))
        .rotate() // apply EXIF orientation before metadata is discarded
        .resize({ width: MAX_SIZE, height: MAX_SIZE, fit: "inside", withoutEnlargement: true })
        .webp({ quality: 82 })
        .toFile(path.join(root, "public", src)); // sharp drops metadata by default

      manifest.push({ src, alt: "", width: info.width, height: info.height, approved: false });
      used.add(src);
      await rename(path.join(inbox, file), path.join(done, file));
      added++;
      console.log(`✓ ${file} → public${src} (${info.width}×${info.height})`);
    } catch (err) {
      console.error(`✗ ${file}: ${err.message}`);
    }
  }

  await writeFile(manifestPath, JSON.stringify(manifest, null, 2) + "\n");
  console.log(
    `\nAdded ${added} photo(s). Next: open content/gallery.json, write an "alt" description for each, ` +
      `and set "approved": true for photos you have permission to publish.`,
  );
}

// Only run when executed directly (not when imported by tests).
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  main().catch((err) => {
    console.error(err);
    process.exit(1);
  });
}
