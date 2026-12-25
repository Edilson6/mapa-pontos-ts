import { ref } from 'vue';
import type { NovoPonto, Ponto } from '../types';
import { criarPonto, listarPontos, removerPonto } from '../api/pontos';

function mensagem(e: unknown): string {
  return e instanceof Error ? e.message : 'Erro inesperado';
}

export function usePontos() {
  const pontos = ref<Ponto[]>([]);
  const aCarregar = ref(false);
  const erro = ref<string | null>(null);

  async function carregar(): Promise<void> {
    aCarregar.value = true;
    erro.value = null;
    try {
      pontos.value = await listarPontos();
    } catch (e) {
      erro.value = mensagem(e);
    } finally {
      aCarregar.value = false;
    }
  }

  // Devolve true se o ponto foi guardado, para a interface saber se deve limpar a seleção.
  async function adicionar(novo: NovoPonto): Promise<boolean> {
    erro.value = null;
    try {
      pontos.value.push(await criarPonto(novo));
      return true;
    } catch (e) {
      erro.value = mensagem(e);
      return false;
    }
  }

  async function remover(id: string): Promise<void> {
    erro.value = null;
    try {
      await removerPonto(id);
      pontos.value = pontos.value.filter((p) => p.id !== id);
    } catch (e) {
      erro.value = mensagem(e);
    }
  }

  return { pontos, aCarregar, erro, carregar, adicionar, remover };
}
