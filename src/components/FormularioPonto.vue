<script setup lang="ts">
import { reactive, ref, watch } from 'vue';
import { validarPonto, type Erros } from '../validation';
import type { NovoPonto } from '../types';

const props = defineProps<{
  coordenadasIniciais: { latitude: number; longitude: number } | null;
}>();
const emit = defineEmits<{ (e: 'submeter', dados: NovoPonto): void }>();

const campos = reactive({ nome: '', latitude: '', longitude: '', doseUsvH: '' });
const erros = ref<Erros>({});

watch(
  () => props.coordenadasIniciais,
  (c) => {
    if (!c) return;
    campos.latitude = c.latitude.toFixed(6);
    campos.longitude = c.longitude.toFixed(6);
  },
);

function submeter(): void {
  const resultado = validarPonto(campos);
  if (!resultado.valido) {
    erros.value = resultado.erros;
    return;
  }
  erros.value = {};
  emit('submeter', resultado.dados);
  campos.nome = '';
  campos.doseUsvH = '';
}
</script>

<template>
  <form class="formulario" novalidate @submit.prevent="submeter">
    <h2>Novo ponto</h2>

    <label>
      Nome
      <input v-model="campos.nome" maxlength="60" placeholder="Ex.: Mercado Central" />
    </label>
    <span v-if="erros.nome" class="erro">{{ erros.nome }}</span>

    <div class="linha">
      <label>
        Latitude
        <input v-model="campos.latitude" inputmode="decimal" placeholder="-25.9692" />
      </label>
      <label>
        Longitude
        <input v-model="campos.longitude" inputmode="decimal" placeholder="32.5732" />
      </label>
    </div>
    <span v-if="erros.latitude" class="erro">{{ erros.latitude }}</span>
    <span v-if="erros.longitude" class="erro">{{ erros.longitude }}</span>

    <label>
      Dose (µSv/h)
      <input v-model="campos.doseUsvH" inputmode="decimal" placeholder="0,12" />
    </label>
    <span v-if="erros.doseUsvH" class="erro">{{ erros.doseUsvH }}</span>

    <p class="dica">Clique no mapa para preencher as coordenadas.</p>
    <button type="submit">Adicionar ponto</button>
  </form>
</template>
