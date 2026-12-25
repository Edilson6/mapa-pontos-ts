import { describe, it, expect } from 'vitest';
import { classificarDose } from './radiacao';
import type { NivelRadiacao } from './types';

// Os valores de fronteira são onde os erros costumam aparecer, por isso são testados explicitamente.
const casos: Array<[number, NivelRadiacao]> = [
  [0, 'Normal'],
  [0.5, 'Normal'],
  [0.51, 'Elevado'],
  [1.0, 'Elevado'],
  [1.01, 'Perigo'],
];

describe('classificarDose', () => {
  for (const [dose, esperado] of casos) {
    it(`dose ${dose} µSv/h deve ser ${esperado}`, () => {
      expect(classificarDose(dose)).toBe(esperado);
    });
  }
});
