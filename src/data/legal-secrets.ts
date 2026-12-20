import { existsSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';

export type LegalSecrets = {
  nifAgustin: string;
  nieCristina: string;
  domicilio: string;
  cp: string;
  municipio: string;
};

const EMPTY: LegalSecrets = {
  nifAgustin: '',
  nieCristina: '',
  domicilio: '',
  cp: '',
  municipio: '',
};

function asSecrets(value: unknown): LegalSecrets {
  if (!value || typeof value !== 'object') return EMPTY;
  const record = value as Record<string, unknown>;
  const pick = (key: keyof LegalSecrets) =>
    typeof record[key] === 'string' ? record[key].trim() : '';
  return {
    nifAgustin: pick('nifAgustin'),
    nieCristina: pick('nieCristina'),
    domicilio: pick('domicilio'),
    cp: pick('cp'),
    municipio: pick('municipio'),
  };
}

function fromJson(raw: string): LegalSecrets {
  try {
    return asSecrets(JSON.parse(raw));
  } catch {
    return EMPTY;
  }
}

/** Valores LSSI fuera de git: LEGAL_JSON o src/data/legal.local.json. */
export function loadLegalSecrets(): LegalSecrets {
  const fromEnv = process.env.LEGAL_JSON?.trim();
  if (fromEnv) return fromJson(fromEnv);

  const localPath = resolve('src/data/legal.local.json');
  if (existsSync(localPath)) {
    return fromJson(readFileSync(localPath, 'utf8'));
  }
  return EMPTY;
}

export function legalSecretsComplete(secrets: LegalSecrets = loadLegalSecrets()): boolean {
  return Boolean(
    secrets.nifAgustin &&
      secrets.nieCristina &&
      secrets.domicilio &&
      secrets.cp &&
      secrets.municipio,
  );
}
