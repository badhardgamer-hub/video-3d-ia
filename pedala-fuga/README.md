# Pedala Fuga

Jogo de corrida infinita de bicicleta para celular (em pé, 9:16). Feito com Three.js e Vite. Todos os modelos, desenhos e sons são gerados por código.

## Como rodar no computador
1. Instale o Node.js (versão 20 ou mais nova).
2. Nesta pasta, rode `npm install` (só na primeira vez).
3. Rode `npm run dev` e abra o endereço que aparecer (ex.: http://localhost:5173).

## Como publicar
- `npm run publicar` gera o site pronto na pasta `docs/` da raiz do repositório (é ela que o GitHub Pages mostra).

## Onde mexer
- `src/config.js`: velocidade, altura do pulo, pontos por moeda.
- `src/shop.js`: cores e preços da loja.
- `src/world.js`: como os obstáculos e moedas aparecem.
- `src/scenery.js`: cenário da cidade (muro grafitado, estação, feira, avenida).
- `src/audio.js`: música e efeitos sonoros.

## Controles
- Celular: deslize para os lados (trocar de faixa), para cima (pular) e para baixo (abaixar).
- Computador: setas ou W A S D; espaço pula; P pausa.
