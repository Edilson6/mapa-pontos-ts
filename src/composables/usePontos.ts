import { ref, watch } from 'vue';
import type { NovoPonto, Ponto } from '../types';
import { carregarPontos, guardarPontos } from '../storage';

export function usePontos() {
  const pontos = ref<Ponto[]>(carregarPontos());

  watch(pontos, (valor) => guardarPontos(valor), { deep: true });

  function adicionar(novo: NovoPonto): void {
    pontos.value.push({ id: crypto.randomUUID(), ...novo });
  }

  function remover(id: string): void {
    pontos.value = pontos.value.filter((p) => p.id !== id);
  }

  return { pontos, adicionar, remover };
}
