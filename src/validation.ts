import type { NovoPonto } from './types';

export type Erros = Partial<Record<keyof NovoPonto, string>>;

export interface CamposFormulario {
  nome: string;
  latitude: string;
  longitude: string;
  doseUsvH: string;
}

export type ResultadoValidacao =
  | { valido: true; dados: NovoPonto }
  | { valido: false; erros: Erros };

/** Converte texto em número. Aceita vírgula decimal. Devolve null se não for válido. */
export function parseNumero(texto: string): number | null {
  const limpo = texto.trim().replace(',', '.');
  if (limpo === '') return null;
  const n = Number(limpo);
  return Number.isFinite(n) ? n : null;
}

export function validarPonto(campos: CamposFormulario): ResultadoValidacao {
  const erros: Erros = {};

  const nome = campos.nome.trim();
  if (nome === '') {
    erros.nome = 'Indique um nome para o ponto.';
  } else if (nome.length > 60) {
    erros.nome = 'O nome pode ter no máximo 60 caracteres.';
  }

  const latitude = parseNumero(campos.latitude);
  if (latitude === null || latitude < -90 || latitude > 90) {
    erros.latitude = 'A latitude tem de estar entre -90 e 90.';
  }

  const longitude = parseNumero(campos.longitude);
  if (longitude === null || longitude < -180 || longitude > 180) {
    erros.longitude = 'A longitude tem de estar entre -180 e 180.';
  }

  const doseUsvH = parseNumero(campos.doseUsvH);
  if (doseUsvH === null || doseUsvH < 0) {
    erros.doseUsvH = 'A dose tem de ser um número igual ou superior a 0.';
  }

  if (Object.keys(erros).length > 0 || latitude === null || longitude === null || doseUsvH === null) {
    return { valido: false, erros };
  }

  return { valido: true, dados: { nome, latitude, longitude, doseUsvH } };
}
