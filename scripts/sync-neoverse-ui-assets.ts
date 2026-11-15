import { spawnSync } from 'node:child_process';
import { copyFile, mkdir, readFile } from 'node:fs/promises';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const repositoryRoot = fileURLToPath(new URL('../', import.meta.url));
const manifest = JSON.parse(await readFile(join(repositoryRoot, 'package.json'), 'utf8'));
const hasLocalUi = Object.entries({ ...manifest.dependencies, ...manifest.overrides }).some(
  ([name, version]) =>
    name.startsWith('@neoverse-ui/') && typeof version === 'string' && version.startsWith('file:'),
);
if (hasLocalUi) {
  // Reuse the UI-owned synchronizer for local candidate builds and nested copies.
  // 本地候选与嵌套副本统一委托 UI 仓库维护的同步器。
  const synchronizer = resolve(repositoryRoot, '../Neoverse-UI/scripts/sync-consumer.ts');
  const result = spawnSync(process.execPath, [synchronizer, '--consumer', repositoryRoot], {
    cwd: repositoryRoot,
    stdio: 'inherit',
  });
  if (result.error) throw result.error;
  if (result.status !== 0) throw new Error('Local Neoverse UI synchronization failed.');
}

const publicDirectory = join(repositoryRoot, 'public');
const themes = [
  ['@neoverse-ui/giscus-theme/light.css', 'giscus-light.css'],
  ['@neoverse-ui/giscus-theme/dark.css', 'giscus-dark.css'],
] as const;

await mkdir(publicDirectory, { recursive: true });

await Promise.all(
  themes.map(async ([specifier, fileName]) => {
    const source = fileURLToPath(import.meta.resolve(specifier));
    await copyFile(source, join(publicDirectory, fileName));
  }),
);

console.log(`Synced ${themes.length} Neoverse UI public asset(s).`);
