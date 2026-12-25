export interface Ponto {
  id: string;
  nome: string;
  latitude: number;
  longitude: number;
  doseUsvH: number;
}

export type NovoPonto = Omit<Ponto, 'id'>;

export type NivelRadiacao = 'Normal' | 'Elevado' | 'Perigo';
