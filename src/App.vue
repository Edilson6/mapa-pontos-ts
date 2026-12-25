<script setup lang="ts">
import { onMounted, ref } from 'vue';
import MapaPontos from './components/MapaPontos.vue';
import FormularioPonto from './components/FormularioPonto.vue';
import ListaPontos from './components/ListaPontos.vue';
import { usePontos } from './composables/usePontos';
import type { NovoPonto } from './types';

const { pontos, aCarregar, erro, carregar, adicionar, remover } = usePontos();
const coordenadasSelecionadas = ref<{ latitude: number; longitude: number } | null>(null);

onMounted(carregar);

async function onSubmeter(dados: NovoPonto): Promise<void> {
  const guardado = await adicionar(dados);
  if (guardado) coordenadasSelecionadas.value = null;
}
</script>

<template>
  <header>
    <h1>Mapa de pontos de medição</h1>
    <p>Escolha um local no mapa e registe a dose medida.</p>
  </header>

  <p v-if="erro" class="erro-geral">{{ erro }}</p>
  <p v-if="aCarregar" class="vazio">A carregar pontos...</p>

  <main class="layout">
    <MapaPontos :pontos="pontos" @selecionar="coordenadasSelecionadas = $event" />
    <aside class="painel">
      <FormularioPonto :coordenadas-iniciais="coordenadasSelecionadas" @submeter="onSubmeter" />
      <ListaPontos :pontos="pontos" @remover="remover" />
    </aside>
  </main>
</template>
