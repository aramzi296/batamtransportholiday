import { cpSync, existsSync, rmSync } from 'node:fs';
import path from 'node:path';

const standaloneDir = path.join('.next', 'standalone');
const staticDir = path.join('.next', 'static');

if (!existsSync(path.join(standaloneDir, 'server.js'))) {
  throw new Error('Next.js standalone server was not generated.');
}

cpSync('public', path.join(standaloneDir, 'public'), { recursive: true });
cpSync(staticDir, path.join(standaloneDir, '.next', 'static'), {
  recursive: true,
});
rmSync(path.join(standaloneDir, '.env'), { force: true });
