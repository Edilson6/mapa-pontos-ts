<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from 'vue';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import type { Ponto } from '../types';
import { classificarDose, corParaNivel } from '../radiacao';

const props = defineProps<{ pontos: Ponto[] }>();
const emit = defineEmits<{
  (e: 'selecionar', coordenadas: { latitude: number; longitude: number }): void;
}>();

const contentor = ref<HTMLDivElement | null>(null);
let mapa: L.Map | null = null;
let camada: L.LayerGroup | null = null;

function escapar(texto: string): string {
  return texto.replace(/[&<>"']/g, (c) =>
    ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c] as string,
  );
}

function desenhar(): void {
  if (!mapa || !camada) return;
  const grupo = camada;
  grupo.clearLayers();
  for (const p of props.pontos) {
    const nivel = classificarDose(p.doseUsvH);
    L.circleMarker([p.latitude, p.longitude], {
      radius: 8,
      color: '#333',
      weight: 1,
      fillColor: corParaNivel(nivel),
      fillOpacity: 0.9,
    })
      .bindPopup(`<strong>${escapar(p.nome)}</strong><br>${p.doseUsvH} µSv/h · ${nivel}`)
      .addTo(grupo);
  }
}

onMounted(() => {
  if (!contentor.value) return;
  mapa = L.map(contentor.value).setView([-25.9692, 32.5732], 12); // Maputo
  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 19,
    attribution: '&copy; OpenStreetMap',
  }).addTo(mapa);
  camada = L.layerGroup().addTo(mapa);
  mapa.on('click', (e: L.LeafletMouseEvent) => {
    emit('selecionar', { latitude: e.latlng.lat, longitude: e.latlng.lng });
  });
  desenhar();
});

watch(() => props.pontos, desenhar, { deep: true });

onBeforeUnmount(() => {
  mapa?.remove();
  mapa = null;
  camada = null;
});
</script>

<template>
  <div ref="contentor" class="mapa" />
</template>
