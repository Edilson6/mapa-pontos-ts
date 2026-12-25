# Mapa de pontos de medição

Aplicação de demonstração em **Vue 3 + TypeScript + Leaflet**. O utilizador clica num local do mapa, indica o nome e a dose medida, e o ponto fica guardado no navegador.

Foi feita como projecto pessoal de aprendizagem de Vue 3 e TypeScript, inspirado no sistema de monitorização de radiação que desenvolvi na licenciatura. Não substitui equipamento de medição certificado.

## Funcionalidades

- Mapa interactivo com marcadores coloridos conforme a dose (classificação ilustrativa).
- Clique no mapa para preencher as coordenadas automaticamente.
- Validação de formulário em TypeScript (nome, latitude, longitude e dose).
- Lista de pontos com possibilidade de remoção.
- Persistência em `localStorage`, com tratamento de dados corrompidos.
- Testes unitários da lógica de validação com Vitest.

## Como correr

Requisitos: Node.js 18 ou superior.

```bash
npm install
npm run dev       # servidor de desenvolvimento
npm test          # testes unitários
npm run build     # verificação de tipos e build de produção
```

## Estrutura

```
src/
├── App.vue                  # Composição da página
├── main.ts                  # Arranque da aplicação
├── types.ts                 # Tipos Ponto e NovoPonto
├── validation.ts            # Regras de validação (função pura, testável)
├── validation.test.ts       # Testes da validação
├── storage.ts               # Leitura e escrita no localStorage
├── composables/
│   └── usePontos.ts         # Estado da lista de pontos
└── components/
    ├── MapaPontos.vue       # Mapa Leaflet
    ├── FormularioPonto.vue  # Formulário de novo ponto
    └── ListaPontos.vue      # Lista com remoção
```

## Decisões técnicas

- **Validação separada da interface.** `validarPonto` é uma função pura, sem Vue nem DOM, o que permite testá-la directamente.
- **Tipos partilhados.** `NovoPonto` é `Ponto` sem o `id`, e o `id` é gerado apenas ao adicionar, para que o formulário não precise de conhecer identificadores.
- **Marcadores `circleMarker`.** Evitam o problema habitual dos ícones padrão do Leaflet em bundlers como o Vite.
- **Texto escapado no popup.** O nome introduzido pelo utilizador é escapado antes de ser inserido em HTML.
- **Dados externos tratados como não fiáveis.** Ao ler do `localStorage`, cada registo é verificado antes de ser usado.

## Limitações e próximos passos

- Os dados ficam só no navegador. Um passo seguinte seria um backend com API REST.
- Não há edição de pontos existentes.
- Os limites de cor (0,1 e 0,3 µSv/h) são ilustrativos e não correspondem a normas oficiais.
- Testes apenas para a validação. Faltam testes dos componentes.
