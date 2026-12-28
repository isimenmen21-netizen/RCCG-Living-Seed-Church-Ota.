/**
 * Fixes a Next.js static-export quirk when `next build` runs on Windows.
 *
 * Next's client router prefetches segment payloads from paths such as
 * `/about/__next.about.__PAGE__.txt`, but on Windows the exporter writes that
 * file as `out/about/__next.about/__PAGE__.txt` (a folder plus file) because
 * `path.relative` returns backslashes. This script moves those files to the
 * flat name the browser requests.
 *
 * On macOS/Linux the files are already flat, so this script does nothing.
 * It only touches generated files inside `out/`.
 */
import { promises as fs } from "node:fs";
import path from "node:path";

const outDir = path.resolve(process.cwd(), "out");

async function flattenSegmentDirectories(directory) {
  let entries;
  try {
    entries = await fs.readdir(directory, { withFileTypes: true });
  } catch {
    return;
  }

  for (const entry of entries) {
    if (!entry.isDirectory()) continue;

    const fullPath = path.join(directory, entry.name);

    // Preserve Next's own asset folders and normal route folders.
    if (entry.name === "_next" || !entry.name.startsWith("__next.")) {
      await flattenSegmentDirectories(fullPath);
      continue;
    }

    const children = await fs.readdir(fullPath, { withFileTypes: true });
    for (const child of children) {
      if (!child.isFile() || !child.name.endsWith(".txt")) continue;
      const source = path.join(fullPath, child.name);
      const target = path.join(directory, `${entry.name}.${child.name}`);
      await fs.rename(source, target);
    }

    const remaining = await fs.readdir(fullPath);
    if (remaining.length === 0) {
      await fs.rmdir(fullPath);
    }
  }
}

await flattenSegmentDirectories(outDir);
