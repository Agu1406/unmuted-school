import { existsSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';

const KEYS = ['nifAgustin', 'nieCristina', 'domicilio', 'cp', 'municipio'];

function parseSecrets(raw) {
  try {
    const value = JSON.parse(raw);
    if (!value || typeof value !== 'object') return null;
    return value;
  } catch {
    return null;
  }
}

function loadSecrets() {
  const fromEnv = process.env.LEGAL_JSON?.trim();
  if (fromEnv) return parseSecrets(fromEnv);
  const localPath = resolve('src/data/legal.local.json');
  if (existsSync(localPath)) return parseSecrets(readFileSync(localPath, 'utf8'));
  return null;
}

function missingKeys(secrets) {
  if (!secrets) return KEYS;
  return KEYS.filter((key) => typeof secrets[key] !== 'string' || !secrets[key].trim());
}

const secrets = loadSecrets();
const missing = missingKeys(secrets);
const strict = process.env.STRICT_LEGAL === '1';

if (missing.length === 0) {
  console.log('check-legal: LEGAL_JSON completo.');
  process.exit(0);
}

const detail = `faltan ${missing.join(', ')}`;
if (strict) {
  console.error(`check-legal: ${detail}. STRICT_LEGAL=1 exige el JSON.`);
  process.exit(1);
}

console.warn(
  `check-legal: ${detail}. El aviso muestra un hueco interno. Production no falla solo por VERCEL_ENV.`,
);
process.exit(0);
