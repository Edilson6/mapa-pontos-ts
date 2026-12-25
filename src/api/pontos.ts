import type { NovoPonto, Ponto } from '../types';

const BASE = '/api/pontos';

// Forma dos dados tal como o Laravel os devolve.
// Os campos decimais chegam como texto, por isso são convertidos em paraPonto.
export interface PontoApi {
  id: number;
  nome: string;
  latitude: string;
  longitude: string;
  dose_usvh: string;
}

// Forma dos dados tal como o Laravel os espera (snake_case).
export interface PontoPayload {
  nome: string;
  latitude: number;
  longitude: number;
  dose_usvh: number;
}

export function paraPonto(p: PontoApi): Ponto {
  return {
    id: String(p.id),
    nome: p.nome,
    latitude: Number(p.latitude),
    longitude: Number(p.longitude),
    doseUsvH: Number(p.dose_usvh),
  };
}

export function paraPayload(p: NovoPonto): PontoPayload {
  return {
    nome: p.nome,
    latitude: p.latitude,
    longitude: p.longitude,
    dose_usvh: p.doseUsvH,
  };
}

async function mensagemErro(resposta: Response): Promise<string> {
  try {
    const dados = (await resposta.json()) as { message?: string };
    if (dados.message) return dados.message;
  } catch {
    // Resposta sem JSON: usa a mensagem genérica abaixo.
  }
  return `Erro ${resposta.status} ao comunicar com o servidor`;
}

async function pedido<T>(url: string, init?: RequestInit): Promise<T | null> {
  const resposta = await fetch(url, {
    ...init,
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
  });
  if (!resposta.ok) {
    throw new Error(await mensagemErro(resposta));
  }
  if (resposta.status === 204) return null;
  return (await resposta.json()) as T;
}

export async function listarPontos(): Promise<Ponto[]> {
  const dados = await pedido<PontoApi[]>(BASE);
  return (dados ?? []).map(paraPonto);
}

export async function criarPonto(novo: NovoPonto): Promise<Ponto> {
  const dados = await pedido<PontoApi>(BASE, {
    method: 'POST',
    body: JSON.stringify(paraPayload(novo)),
  });
  if (!dados) throw new Error('O servidor não devolveu o ponto criado');
  return paraPonto(dados);
}

export async function removerPonto(id: string): Promise<void> {
  await pedido<null>(`${BASE}/${id}`, { method: 'DELETE' });
}
