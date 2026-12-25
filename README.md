# Mapa de pontos de medição

Aplicação de demonstração em **Vue 3 + TypeScript + Leaflet**. O utilizador clica num local do mapa, indica o nome e a dose medida, e o ponto é guardado numa API Laravel através de pedidos HTTP.

Foi feita como projecto pessoal de aprendizagem de Vue 3 e TypeScript, inspirado no sistema de monitorização de radiação que desenvolvi na licenciatura. Não substitui equipamento de medição certificado.

## Funcionalidades

- Mapa interactivo com marcadores coloridos conforme o nível de radiação (Normal, Elevado ou Perigo).
- Clique no mapa para preencher as coordenadas automaticamente.
- Validação de formulário em TypeScript (nome, latitude, longitude e dose).
- Lista de pontos com possibilidade de remoção.
- Pontos guardados na API Laravel (CRUD): listar, criar e remover.
- Mensagens de erro vindas do servidor, por exemplo quando a latitude é inválida.
- Testes unitários da validação, da classificação e da conversão de dados da API com Vitest.

## Como correr

Requisitos: Node.js 18 ou superior, e a API Laravel a correr (ver o projecto `api-pontos-laravel`).

Em dois terminais:

```bash
# Terminal 1: API Laravel (dentro da pasta do projecto Laravel)
php artisan serve

# Terminal 2: frontend (dentro desta pasta)
npm install
npm run dev       # http://localhost:5173
```

Outros comandos:

```bash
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
├── radiacao.ts              # Classificação da dose e cores
├── radiacao.test.ts         # Testes dos limites de classificação
├── api/
│   ├── pontos.ts            # Pedidos HTTP à API (listar, criar, remover)
│   └── pontos.test.ts       # Testes da conversão de dados
├── composables/
│   └── usePontos.ts         # Estado da lista de pontos e chamadas à API
└── components/
    ├── MapaPontos.vue       # Mapa Leaflet
    ├── FormularioPonto.vue  # Formulário de novo ponto
    └── ListaPontos.vue      # Lista com remoção
```

## Decisões técnicas

- **Validação separada da interface.** `validarPonto` é uma função pura, sem Vue nem DOM, o que permite testá-la directamente.
- **Tipos partilhados.** `NovoPonto` é `Ponto` sem o `id`, e o `id` é gerado apenas ao adicionar, para que o formulário não precise de conhecer identificadores.
- **Classificação num único sítio.** Os limites estão em `radiacao.ts` e são usados pelo mapa e pelos testes. Os valores são os do monitor do contador Geiger.
- **Marcadores `circleMarker`.** Evitam o problema habitual dos ícones padrão do Leaflet em bundlers como o Vite.
- **Texto escapado no popup.** O nome introduzido pelo utilizador é escapado antes de ser inserido em HTML.
- **Conversão entre a API e a aplicação.** O Laravel devolve `dose_usvh` como texto e `id` como número. A função `paraPonto` converte para os tipos usados na aplicação, e `paraPayload` faz o caminho inverso.
- **Proxy de desenvolvimento.** O Vite reencaminha `/api` para o Laravel, por isso não é preciso configurar CORS para testar.

## Limitações e próximos passos

- Não há edição de pontos existentes na interface, embora a API suporte `PUT`.
- Não há autenticação: qualquer pessoa com acesso à API pode alterar os dados.
- Os limites (0,5 e 1,0 µSv/h) são os do monitor do contador Geiger e não são normas oficiais de proteção radiológica.
- Testes apenas para a validação e a classificação. Faltam testes dos componentes.
