<script setup lang="ts">
import { ref } from 'vue';
import MapaPontos from './components/MapaPontos.vue';
import FormularioPonto from './components/FormularioPonto.vue';
import ListaPontos from './components/ListaPontos.vue';
import { usePontos } from './composables/usePontos';
import type { NovoPonto } from './types';

const { pontos, adicionar, remover } = usePontos();
const coordenadasSelecionadas = ref<{ latitude: number; longitude: number } | null>(null);

function onSubmeter(dados: NovoPonto): void {
  adicionar(dados);
  coordenadasSelecionadas.value = null;
}
</script>

<template>
  <header>
    <h1>Mapa de pontos de medição</h1>
    <p>Escolha um local no mapa e registe a dose medida.</p>
  </header>

  <main class="layout">
    <MapaPontos :pontos="pontos" @selecionar="coordenadasSelecionadas = $event" />
    <aside class="painel">
      <FormularioPonto :coordenadas-iniciais="coordenadasSelecionadas" @submeter="onSubmeter" />
      <ListaPontos :pontos="pontos" @remover="remover" />
    </aside>
  </main>
</template>
