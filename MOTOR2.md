# MOTOR 2 — vídeos "E se...?" com 3D de verdade (personagem 2D + mundo 3D)

> Este arquivo é a especificação completa para construir o **Motor 2** da página **@ofc_e_se**.
> Entregue este arquivo ao Claude Code (ou a qualquer pessoa/IA) e peça: *"Leia o MOTOR2.md e construa o motor seguindo as etapas"*.
> Ele **não substitui** o CLAUDE.md: as regras de formato, voz, capa e temas continuam lá. Aqui está o que muda no visual e como construir.

---

## 1. Objetivo

Chegar perto do visual do canal de referência **@sixse.ver** (Reels com 50 mil a 381 mil visualizações), **mantendo a identidade da página**:

| Fica igual (identidade @ofc_e_se) | Muda (vem da referência) |
|---|---|
| **Marcus é 2D** (desenho "bean", contorno escuro) | Mundo 3D com **luz realista**: sombras suaves, oclusão de ambiente, névoa, fumaça, profundidade de campo |
| Marcus muda de fantasia conforme a profissão | Cidades e cenários **em blocos (estilo voxel/low-poly)** com muitos detalhes (prédios com janelas, carros, árvores, pessoas ao fundo) |
| Legenda palavra por palavra embaixo | **Câmera de cinema**: tremor em impactos, câmera lenta, travelling, close dramático |
| Voz João Matheus (ElevenLabs) | **Efeitos grandes**: água subindo, onda, explosões com fumaça, pedaços caindo, fogo, poeira |
| Encerramento com Marcus acenando | **Contador fixo no topo** + frase curta por cena + grito grande + final com escolha |

**Regra de ouro: o personagem é SEMPRE 2D e o espaço é SEMPRE 3D.** Nunca transformar o Marcus em boneco 3D.

---

## 2. Que ferramenta usar (pesquisado em 10/12/2026)

Não existe hoje um conector do Claude que faça esse tipo de vídeo 3D sozinho. As opções reais:

### Opção A — Blender (RECOMENDADA para qualidade) ⭐
- **Gratuito**, faz exatamente esse visual (o canal de referência quase certamente usa Blender: blocos, luz suave, fumaça volumétrica, desfoque de fundo).
- Pode ser **100% controlado por código Python** (`blender -b arquivo.blend -P script.py`), então o Claude Code consegue montar as cenas sozinho.
- Existe também o **Blender MCP** (projeto de código aberto da comunidade, "blender-mcp"), que liga o Claude Desktop ao Blender aberto no computador. Útil para montar e testar cenas conversando; para produção automática, prefira scripts Python.
- Motor de render: **EEVEE** (rápido, parece jogo bonito — usar este) ou Cycles (mais realista e bem mais lento).
- Limitação: precisa de um **computador** (de preferência com placa de vídeo). As tarefas automáticas na nuvem não têm placa de vídeo; lá, a alternativa é instalar o pacote `bpy` (Blender como biblioteca Python) se a rede permitir, e renderizar com EEVEE/Cycles na CPU — funciona, mas é lento (contar minutos por segundo de vídeo).

### Opção B — three.js turbinado (RECOMENDADA para continuar automático na nuvem)
- É o motor atual, mas com: sombras suaves (`PCFSoftShadowMap`), materiais PBR (`MeshStandardMaterial`), oclusão de ambiente (SSAO/GTAO), brilho (`UnrealBloomPass`), profundidade de campo (`BokehPass`), névoa (`FogExp2`), partículas de fumaça/poeira, mapa de ambiente (HDRI ou `RoomEnvironment`).
- Vantagem: continua rodando nas tarefas automáticas de seg/qua/sex sem computador ligado.
- Desvantagem: fica ~70–80% do visual do Blender, e o render no navegador sem placa de vídeo (SwiftShader) fica mais lento com esses efeitos.

### Opção C — IA de vídeo (Kling, Veo, Runway, Seedance… inclusive pelo conector ElevenLabs)
- **Não recomendada como motor principal**: não mantém o Marcus 2D igual entre as cenas, não desenha contador/legendas com precisão, gasta muitos créditos (o plano grátis do ElevenLabs não aguenta 3 vídeos por semana) e às vezes inventa coisas cientificamente erradas.
- Pode servir só para **planos de fundo curtos** (ex.: 3 s de tsunami ao longe) que depois recebem o Marcus 2D por cima.

### Decisão sugerida
1. **Agora:** Opção B (three.js turbinado) para não parar os vídeos automáticos.
2. **Quando tiver um computador disponível:** Opção A (Blender) com o mesmo "roteiro de cenas" (seção 6), para os vídeos mais importantes.
O formato do roteiro (seção 6) é **o mesmo nas duas opções**, então dá para trocar de motor sem reescrever os vídeos.

---

## 3. Arquitetura (as duas opções)

```
roteiro (tema.json) ──► 1. RENDER 3D (Blender ou three.js) ──► frames do fundo + dados da câmera por quadro
                                                                          │
voz (ElevenLabs mp3) ──► tempos das palavras ─────────────────────────────┤
                                                                          ▼
                      2. CAMADA 2D (canvas, igual ao motor atual): Marcus 2D + contador + frase + grito + legenda + escolha
                                                                          │
                      3. ÁUDIO: música + efeitos (-6 dB da voz) + voz ──► 4. FFMPEG (mp4 final) ──► 5. QA + capa
```

- **Por que separar 2D e 3D:** o Marcus continua sendo desenhado pela função `bean()` atual (mesmo traço, mesmas fantasias), em cima do fundo 3D. Assim a identidade nunca muda.
- **Encaixe do Marcus no mundo 3D:** o render 3D exporta, por quadro, a posição na tela de "âncoras" (ex.: o ponto do chão onde o Marcus está, a altura do horizonte, a escala por distância) num `camera.json`. A camada 2D usa isso para colocar o Marcus com o tamanho e a posição certos, e desenhar a **sombra dele no chão**.
- **Oclusão simples:** quando algo 3D tem que passar NA FRENTE do Marcus (onda, pedaço de rocha, fumaça), renderizar essa parte numa camada separada (`frente_XXXX.png` com transparência) e desenhar por cima do Marcus.
- **Luz no Marcus:** aplicar sobre o desenho 2D um tom de cor da cena (laranja em incêndio, azul na água, vermelho no impacto) e um brilho no contorno quando houver explosão — a função `bean()` já aceita `tint`/`hot`.

---

## 4. O personagem MARCUS (2D — não mudar)

- Desenho "bean": cabeça redonda, 3 fios de cabelo, olhos grandes, contorno `#190f26`, pele `#f2b27a`; sem fantasia: camisa `#e5483b`, calça `#2d4fa5`.
- Sempre se chama **Marcus**. A narração diz: "Hoje, você é Marcus, um [profissão]…".
- Função atual: `bean(x, y, escala, opções)`.
  - Expressões (`expr`): `smile`, `grin`, `neutral`, `hmm`, `sad`, `shock`, `pant`, `shiver`.
  - Braços (`arms`): `hang`, `wave`.
  - Outras opções: `look`, `lookY`, `lean`, `shake`, `sweat`, `tint`, `hot`, `sx`/`sy` (esticar/achatar), `blink`, `alpha`, `shadow`.
  - Fantasias: `roman`+`shield`, `teacher`+`chalk`, `safari`+`mapRoll`, `nemes`+`collar`+`crook`, `suit`+`helmet`, `zap`, `tunic`+`headcloth`+`sandals`+`mallet`/`plank`, cores `shirt`/`pants`/`band`/`stripe`.
- **Precisa ganhar no Motor 2** (a referência mostra o personagem fazendo muito mais coisas):
  - Poses de braço: `run` (correndo, braços alternando), `up` (mãos para cima, desespero), `cover` (protegendo a cabeça), `point` (apontando), `swim` (nadando), `kick` (chutando), `fall` (caindo/girando).
  - **Ciclo de corrida** (pernas alternando, corpo inclinado) e **ciclo de nado**.
  - Corpo inteiro girando (ser arremessado pela onda), quicando no chão, sendo arrastado.
  - Um **amigo coadjuvante 2D** opcional (outro "bean" com cor diferente), para reagir junto — a referência usa sempre dois personagens.
  - **Objeto da piada** que volta no final (callback): ex.: bola, martelo, mapa, celular.

---

## 5. Visual do mundo 3D (alvo, tirado da análise quadro a quadro da referência)

- **Estilo:** blocos/low-poly com cantos levemente arredondados ("bevel"), cores saturadas mas suaves, texturas simples (janelas em grade nos prédios).
- **Luz:** sol direcional forte + luz de céu suave; sombras macias; oclusão de ambiente nos cantos; leve brilho (bloom) em fogo, lava, explosão e na Lua.
- **Atmosfera:** névoa de distância sempre ligada; fumaça volumétrica em catástrofes; poeira/partículas no ar.
- **Câmera:**
  - Sempre em movimento (regra da página: nada congelado).
  - Lentes: grande-angular (24–28 mm) nas cenas de destruição, tele (85 mm) com fundo desfocado nos closes do Marcus.
  - Tremor de câmera em impactos e gritos.
  - Câmera lenta em 1–2 momentos (pedaço caindo, onda quebrando).
  - Plano de baixo para cima mostrando a ameaça enorme no céu (Lua, onda, asteroide).
- **Cenários reutilizáveis (biblioteca, fazer uma vez):** cidade grande, praia/orla, deserto, floresta, montanha/vulcão, oceano aberto, espaço com a Terra realista (nuvens, oceano brilhante), interior (casa, laboratório, nave), cidade antiga (Roma/Egito/Jerusalém).
- **Efeitos reutilizáveis:** água subindo e alagando, onda gigante, explosão com fumaça, chuva de pedaços/meteoros, fogo, rachadura no chão, cinzas caindo, raio/tempestade, céu mudando de cor.
- **Terra vista do espaço:** realista (oceano azul, nuvens brancas, lado noturno com luzes), não mais o globo de desenho.
- **Proibido:** chão azul que pareça mar quando não é; quadro preto; quadro congelado; fade para preto no fim.

---

## 6. Roteiro de cenas (`temas/<tema>.json`) — formato comum às duas opções

```json
{
  "titulo": "E se o asteroide tivesse errado a Terra?",
  "profissao": "paleontólogo",
  "fantasia": {"safari": true, "mapRoll": true},
  "objeto_piada": "pincel de escavação",
  "voz": "voz.mp3",
  "contador": [
    {"t0": 0,  "t1": 12, "label": "DISTÂNCIA DO ASTEROIDE", "de": 1000000, "ate": 12000, "unid": "km", "status": "NORMAL",  "cor": "verde"},
    {"t0": 12, "t1": 20, "label": "DISTÂNCIA DO ASTEROIDE", "de": 12000,   "ate": 0,     "unid": "km", "status": "CAINDO",  "cor": "laranja"},
    {"t0": 20, "t1": 45, "label": "ANOS DESDE O ASTEROIDE",  "valor": "66 MILHÕES", "status": "ERROU!", "cor": "vermelho"}
  ],
  "cenas": [
    {"t0": 0, "t1": 3.5, "cenario": "deserto_escavacao", "camera": "baixo_para_cima", "efeitos": ["poeira"],
     "marcus": {"pos": "chao_centro", "expr": "smile", "arms": "hang", "acao": "escavando"},
     "frase": ["E se o asteroide", "tivesse errado a Terra?"], "grito": null},
    {"t0": 3.5, "t1": 7, "cenario": "ceu_asteroide", "camera": "tele_close", "efeitos": ["tremor"],
     "marcus": {"pos": "chao_esquerda", "expr": "shock", "arms": "up"}, "frase": ["Ele passa", "raspando."], "grito": "AAAII!"}
  ],
  "final": {"pergunta": ["E você, ia estudar", "ou ia fugir?"], "t0": 40}
}
```

- O Claude Code escreve esse JSON a partir do roteiro narrado; o motor lê e gera tudo.
- `t0`/`t1` em segundos, alinhados à voz (tempos das palavras pelas pausas — `silencedetect` -36 dB, d=0.09 — divididos por vogais, como hoje).

---

## 7. Camada 2D (aproveitar o motor atual)

Funções já prontas em `motor/base.js` (manter e reutilizar):
- `hud(s, {label, from, to, t0, t1, unit, status, color, value})` — **contador fixo no topo** (caixa escura, rótulo pequeno, número grande, status embaixo; verde `#5fe08a` → laranja `#ffb03a` → vermelho `#ff5a4a`).
- `frase(l1, l2, s, t0, t1)` — frase curta no alto, 2ª linha amarela `#ffd23f`.
- `shout(texto, x, y, s, t0)` — grito grande amarelo com estalo e tremor ("AAAII!", "SOCORRO!").
- `escolha(p1, p2, s, t0)` — pergunta final de duas opções + "COMENTA ↓" + "Segue @ofc_e_se pro próximo E se".
- `captions(s, y)` — legenda palavra por palavra (blocos de até 3 palavras, palavra falada em amarelo, contorno preto), y≈1780.
- `pill()`, `txt()` — selos e textos (fonte DejaVu Sans peso 800–900, contorno `#190f26`).
- Encerramento (2,5 s): Terra girando, "SEGUE PRO / PRÓXIMO E SE", seta vermelha, Marcus acenando com a fantasia do episódio, selo `@ofc_e_se`.

Zonas seguras (1080×1920): contador y 90–270; frase y 330–450; Marcus e ação no meio; legenda y≈1780 (≈1480 em cenas de espaço); tudo importante para a capa entre y 240–1680 (o grid do Instagram corta em 3:4).

---

## 8. Formato do vídeo (resumo do CLAUDE.md, obrigatório)

1. Contador no topo do 1º ao último quadro, com número real/coerente.
2. 0–2 s: pergunta na tela + contador + Marcus fazendo algo normal; o problema começa no 2º segundo.
3. "Hoje, você é Marcus, um [profissão]…" em uma frase rápida.
4. Escalada: cada cena (3–5 s) pior que a anterior; mostrar, não explicar.
5. Marcus vive a ação; 2–3 gritos; objeto da piada volta no final.
6. Final com escolha + "COMENTA ↓" + encerramento.
- 40–60 s, ~110–150 palavras, fatos conferidos na web, sem exagero científico.
- Temas: catástrofe, sobrevivência, espaço, natureza extrema (lista no CLAUDE.md).

---

## 9. Áudio (igual ao atual)

- Voz: ElevenLabs, voice_id `xKvjc3Nd3YFOegnOuntg` (João Matheus), modelo `eleven_multilingual_v2`, uma geração por vídeo. Se acabarem os créditos, o dono grava no TTSMaker.
- Música e efeitos a -6 dB da voz (50% do RMS); pico dos efeitos ≤ 0,7× o da voz.
- Efeitos novos para o Motor 2: estrondo grave em impactos, "whoosh" em movimentos de câmera, água/onda, explosão, vento, alarme; um "plim" no contador quando muda de status.
- Final: -14 LUFS, `alimiter=limit=0.70`.

---

## 10. Saída e checagem

- Vídeo: 1080×1920, 30 fps, libx264 crf 17, yuv420p, aac 192k, `+faststart`.
- QA obrigatório (não pode acusar nada):
  `ffmpeg -i video.mp4 -vf "freezedetect=n=-60dB:d=0.5,blackdetect=d=0.1:pix_th=0.10" -an -f null -`
- Conferir uma folha de quadros (1 quadro a cada 2 s) antes de entregar.
- Capa: JPG 1080×1920 de um quadro limpo, selo vermelho "E SE…?", título em 2 linhas (branca/amarela, contorno preto grosso), contador visível se couber, tudo entre y 240–1680.
- Descrição para o Instagram com no máximo 5 hashtags, terminando com a pergunta de escolha e "Segue @ofc_e_se".

---

## 11. Etapas para construir (ordem sugerida)

1. **Biblioteca de cenários 3D** (cidade, praia, deserto, espaço com Terra realista) com luz, névoa e sombras no padrão da seção 5. Testar 1 quadro de cada.
2. **Exportação de câmera/âncoras** por quadro (`camera.json`) e camada "frente" com transparência.
3. **Marcus 2D novo**: poses `run`, `up`, `cover`, `point`, `swim`, `kick`, `fall`, ciclos de corrida/nado, amigo coadjuvante. Testar sobre os fundos.
4. **Leitor do roteiro JSON** (seção 6) que junta tudo: fundo 3D + Marcus + contador + frase + grito + legenda + escolha + encerramento.
5. **Efeitos** (água subindo, onda, explosão/fumaça, chuva de pedaços, fogo, rachadura, cinzas).
6. **Vídeo de teste**: refazer "E se a Lua caísse na Terra?" ou o tema da vez e comparar lado a lado com a referência.
7. Ajustar o **tempo de render**: meta de até ~1 h por vídeo de 50 s na nuvem (three.js) ou no computador (Blender EEVEE).
8. Atualizar o CLAUDE.md e a tarefa automática para usar o Motor 2.

---

## 12. O que NÃO copiar da referência

- O "67" no moletom, o nome do personagem e as piadas/memes do canal (são a marca dele).
- O personagem 3D: o nosso continua **2D**.
- Palavrões ou títulos apelativos que possam prejudicar a credibilidade da página.
