import type { Ponto } from './types';

const CHAVE = 'mapa-pontos:v1';

function ehPonto(x: unknown): x is Ponto {
  if (typeof x !== 'object' || x === null) return false;
  const p = x as Record<string, unknown>;
  return (
    typeof p.id === 'string' &&
    typeof p.nome === 'string' &&
    typeof p.latitude === 'number' &&
    typeof p.longitude === 'number' &&
    typeof p.doseUsvH === 'number'
  );
}

/** Lê os pontos guardados. Dados corrompidos ou ausentes devolvem uma lista vazia. */
export function carregarPontos(): Ponto[] {
  try {
    const bruto = localStorage.getItem(CHAVE);
    if (!bruto) return [];
    const dados: unknown = JSON.parse(bruto);
    return Array.isArray(dados) ? dados.filter(ehPonto) : [];
  } catch {
    return [];
  }
}

export function guardarPontos(pontos: Ponto[]): void {
  try {
    localStorage.setItem(CHAVE, JSON.stringify(pontos));
  } catch {
    // Armazenamento cheio ou bloqueado: a app continua a funcionar sem persistir.
  }
}
