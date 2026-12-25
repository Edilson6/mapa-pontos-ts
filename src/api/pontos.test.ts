import { describe, it, expect } from 'vitest';
import { paraPayload, paraPonto, type PontoApi } from './pontos';

const resposta: PontoApi = {
  id: 7,
  nome: 'Mercado Central',
  latitude: '-25.969200',
  longitude: '32.573200',
  dose_usvh: '0.120',
};

describe('paraPonto', () => {
  it('converte os campos decimais de texto para número', () => {
    const p = paraPonto(resposta);
    expect(p.latitude).toBe(-25.9692);
    expect(p.longitude).toBe(32.5732);
    expect(p.doseUsvH).toBe(0.12);
  });

  it('converte o id numérico para texto', () => {
    expect(paraPonto(resposta).id).toBe('7');
  });
});

describe('paraPayload', () => {
  it('usa os nomes de campo que o Laravel espera', () => {
    const payload = paraPayload({
      nome: 'Escola',
      latitude: -25.9,
      longitude: 32.5,
      doseUsvH: 0.2,
    });
    expect(payload).toEqual({
      nome: 'Escola',
      latitude: -25.9,
      longitude: 32.5,
      dose_usvh: 0.2,
    });
  });
});
