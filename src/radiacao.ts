import type { NivelRadiacao } from './types';

// Limites do monitor do contador Geiger (dados.php).
// Até 0,5 µSv/h: Normal. Até 1,0 µSv/h: Elevado. Acima: Perigo.
export const LIMITE_NORMAL = 0.5;
export const LIMITE_ELEVADO = 1.0;

export function classificarDose(doseUsvH: number): NivelRadiacao {
  if (doseUsvH <= LIMITE_NORMAL) return 'Normal';
  if (doseUsvH <= LIMITE_ELEVADO) return 'Elevado';
  return 'Perigo';
}

// Record obriga a definir uma cor para cada nível. Se faltar um, o TypeScript avisa.
const CORES: Record<NivelRadiacao, string> = {
  Normal: '#2e7d32',
  Elevado: '#f9a825',
  Perigo: '#c62828',
};

export function corParaNivel(nivel: NivelRadiacao): string {
  return CORES[nivel];
}
