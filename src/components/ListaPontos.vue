<script setup lang="ts">
import type { Ponto } from '../types';

defineProps<{ pontos: Ponto[] }>();
const emit = defineEmits<{ (e: 'remover', id: string): void }>();
</script>

<template>
  <section>
    <h2>Pontos ({{ pontos.length }})</h2>
    <p v-if="pontos.length === 0" class="vazio">Ainda não há pontos registados.</p>
    <ul v-else class="lista">
      <li v-for="p in pontos" :key="p.id">
        <div>
          <strong>{{ p.nome }}</strong>
          <small>{{ p.latitude.toFixed(4) }}, {{ p.longitude.toFixed(4) }} · {{ p.doseUsvH }} µSv/h</small>
        </div>
        <button type="button" class="secundario" @click="emit('remover', p.id)">Remover</button>
      </li>
    </ul>
  </section>
</template>
