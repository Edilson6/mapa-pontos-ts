import { describe, it, expect } from 'vitest';
import { parseNumero, validarPonto, type CamposFormulario } from './validation';

const valido: CamposFormulario = {
  nome: '  Escola Central  ',
  latitude: '-25,9692',
  longitude: '32.5732',
  doseUsvH: '0,12',
};

describe('parseNumero', () => {
  it('aceita vírgula como separador decimal', () => {
    expect(parseNumero('0,12')).toBe(0.12);
  });

  it('devolve null para texto vazio ou inválido', () => {
    expect(parseNumero('')).toBeNull();
    expect(parseNumero('abc')).toBeNull();
  });
});

describe('validarPonto', () => {
  it('aceita um ponto válido e limpa o nome', () => {
    const r = validarPonto(valido);
    expect(r).toEqual({
      valido: true,
      dados: { nome: 'Escola Central', latitude: -25.9692, longitude: 32.5732, doseUsvH: 0.12 },
    });
  });

  it('rejeita nome vazio', () => {
    const r = validarPonto({ ...valido, nome: '   ' });
    expect(r.valido).toBe(false);
    if (!r.valido) expect(r.erros.nome).toBeDefined();
  });

  it('rejeita latitude fora do intervalo', () => {
    const r = validarPonto({ ...valido, latitude: '91' });
    expect(r.valido).toBe(false);
    if (!r.valido) expect(r.erros.latitude).toBeDefined();
  });

  it('rejeita dose negativa', () => {
    const r = validarPonto({ ...valido, doseUsvH: '-0.1' });
    expect(r.valido).toBe(false);
    if (!r.valido) expect(r.erros.doseUsvH).toBeDefined();
  });
});
