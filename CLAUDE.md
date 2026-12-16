# Projeto: página "E se...?" (@ofc_e_se)

Responda sempre em **português do Brasil**. O dono da página não é programador: explique de forma simples e direta.

## A página
- Instagram **@ofc_e_se**, Reels verticais de ~40–60 s sobre realidades alternativas (ciência, história, matemática, geografia e, de vez em quando, temas bíblicos/históricos com respeito).
- Bio atual: "🌌 E se você estivesse lá? / 🌀 Viaje para mundos alternativos em 40 segundos / 📅 Novo vídeo toda seg, qua e sex / 👉 Siga e escolha o próximo nos comentários".
- Meta atual: **50 seguidores até 06/01/2027** (eram 10 em 06/12/2026). Metas semanais: 20 (13/12), 30 (20/12), 40 (27/12), 50 (06/01). Mínimo aceitável: 30.
- Postagem: segunda, quarta e sexta. Sugestão: postar o mesmo vídeo também no TikTok e YouTube Shorts.

## Personagem: MARCUS
- Sempre se chama **Marcus**. Muda só a profissão e a fantasia conforme a história.
- Estilo 2D "bean": cabeça redonda, 3 fios de cabelo, olhos grandes, contorno escuro `#190f26`, pele `#f2b27a`, camisa vermelha `#e5483b` e calça azul `#2d4fa5` quando sem fantasia.
- Fantasias já prontas no motor (opções da função `bean()`): `roman` + `shield` (soldado romano), `teacher` + `chalk` (professor), `safari` + `mapRoll` (explorador), `nemes` + `collar` + `crook` (faraó), `suit` + `helmet` (astronauta), `zap` (choque elétrico), `tunic` + `headcloth` + `sandals` + `mallet`/`plank` (carpinteiro do séc. 1).
- Narração apresenta: "Hoje, você é Marcus, um [profissão]…". Na tela: selo "MARCUS" + profissão.

## Formato do vídeo (NOVO desde 10/12/2026 — inspirado no canal @sixse.ver, vídeos com 50–380 mil views)
Ideia central: **uma tragédia/situação que PIORA sem parar, vivida na pele pelo Marcus, com um CONTADOR no topo**.
1. **CONTADOR fixo no topo do 1º ao último quadro** — função `hud()` do motor. Um número ligado à hipótese que vai mudando
   até o clímax, com status embaixo mudando de cor (verde NORMAL → amarelo/laranja → vermelho IMPACTO).
   Ex.: "DISTÂNCIA DO ASTEROIDE 1.000.000 km → 0 km", "ALTURA DA ONDA 0 m → 300 m", "DURAÇÃO DO DIA 24 h → 2,4 h".
   O número tem que ser real/coerente (conferido na web).
2. **0–2 s gancho**: pergunta na tela (`frase()` grande) + contador já visível + Marcus fazendo algo normal; o problema começa já no 2º segundo.
3. "Hoje, você é Marcus, um [profissão]…" em UMA frase rápida (não mais 7 s de apresentação).
4. **Escalada**: cada cena 3–5 s PIOR que a anterior. Sem aula, sem explicação longa: mostrar acontecendo.
5. **Marcus vive a ação**: corre, cai, é arrastado, se esconde, reage com medo/humor. Gritos grandes com `shout()` ("AAAII!", "SOCORRO!") 2–3 vezes por vídeo. Uma piada/objeto que volta no final (callback).
6. **Texto curto**: uma frase por cena com `frase(l1,l2,...)` no alto (palavra-chave em amarelo na 2ª linha) + legenda embaixo palavra por palavra continua.
7. **Final com ESCOLHA + PROMESSA DO PRÓXIMO**: `escolha('E você, ia fugir','ou ia ficar?',s,t0,'UM METEORO NO ATLÂNTICO 🌊')` — pergunta de duas opções + "COMENTA ↓" + "SEGUE PRA VER O PRÓXIMO:" com o **tema do próximo vídeo da lista** (curto, em maiúsculas). A narração também fala: "Segue pra ver o próximo: [tema]". Depois o encerramento com Marcus acenando. A descrição do Instagram termina com a mesma promessa.
   (Motivo: o vídeo dos dinossauros, 11/12, teve 1.001 views e 28 curtidas em 12 h, mas quase nenhum seguidor novo.)
- Duração 40–60 s (pode passar se a escalada segurar). Texto ~110–150 palavras, frases curtas.
- Fatos conferidos na web; o que é imaginação fica claro. Nada de exagero científico (o contador também).
- Temas preferidos: catástrofe, sobrevivência, espaço, natureza extrema. História só se tiver perigo/ação.
- Temas bíblicos: com respeito (sem polêmicas sobre Jesus ou Deus; não desenhar o rosto de Jesus). **REGRA DO DONO: Jerusalém (09/12) teve só 5 views. Se o próximo bíblico (Manuscritos do Mar Morto) também for mal, tirar todos os temas bíblicos da lista.**

## Visual (regras fixas)
- **MOTOR TURBINADO (obrigatório desde 10/12/2026)**: montar com `cat base.js extras.js turbo.js temas/<tema>.js > web/index.html`.
  - `turboScene(cena,{sol,nevoa,densidade,area})` em toda cena 3D (luz suave, sombras macias, névoa, materiais realistas, sem contorno preto no 3D).
  - Renderizar com `turboBlit(cena,cam,{s,bloom,blur,tremor,cor,corForca})` em vez de `blit` (brilho, fundo desfocado em closes com `blur` 4–8, tremor em impactos, cor da cena: azul na água, laranja no fogo, vermelho no impacto).
  - Efeitos prontos: `fumaca()`, `poeira()`, `destrocos()`, `agua()`, `onda()`, `cidadeBlocos({rua})`, `terraReal()` (usar no lugar do globo de desenho nas cenas de espaço). **O dono prefere a Terra com FOTO REAL** (como no vídeo da Holanda): se `motor/web/terra.jpg` não existir, baixe a NASA Blue Marble (domínio público, equiretangular 2:1, ~4096×2048) e, se der, as nuvens (`terra_nuvens.png`) e as luzes da noite (`terra_noite.jpg`) para `motor/web/` e faça commit — o `terraReal()` usa a foto sozinho; sem ela, cai na versão desenhada por código.
  - `marcusNoChao([x,0,z],cam,.5,10)` dá x, y e escala para o Marcus pisar no chão 3D.
  - Marcus ganhou poses: `arms:'run'` + `run:2.4` (correndo, pernas e corpo), `arms:'cover'`, `'point'`, `'swim'`, `'brace'`, `kick:1` (chute). Use `lean` para queda/giro.
  - Exemplo completo: `motor/temas/demo_turbo.js` (cidade, onda, Marcus correndo, Terra realista, contador).
  - Velocidade: ~0,4 s por quadro na nuvem (50 s de vídeo ≈ 10 min de render).
- **Personagem 2D + cenário 3D** (three.js r160). Chão de grama/areia/pedra, nunca azul parecendo mar.
- Um cenário/ângulo novo a cada 3–5 s, close-ups nos momentos fortes, **câmera sempre em movimento**.
- **Legenda palavra por palavra** embaixo (y≈1780; y≈1480 nas cenas de espaço), palavra falada em amarelo `#ffd23f`, contorno preto. Tempos tirados das pausas da voz (`silencedetect` -36 dB, d=0.09) e divididos por número de vogais.
- **PROIBIDO quadro preto ou congelado**. Sem fade para preto no fim. QA obrigatório:
  `ffmpeg -i video.mp4 -vf "freezedetect=n=-60dB:d=0.5,blackdetect=d=0.1:pix_th=0.10" -an -f null -` não pode acusar nada.

## Áudio
- Voz: ElevenLabs, voice_id `xKvjc3Nd3YFOegnOuntg` (João Matheus, masculina, pt-BR), modelo `eleven_multilingual_v2`, sempre a mesma. Plano grátis (~10 mil créditos/mês; sem uso comercial). Se acabar, o dono grava no TTSMaker e manda o mp3.
- Música e efeitos a **-6 dB da voz** (50% do RMS), pico dos efeitos ≤ 0,7× o da voz.
- Final: -14 LUFS, `alimiter=limit=0.70`, libx264 crf 17, aac 192k, 1080x1920, 30 fps, duração exata da voz.

## Capa (uma por vídeo)
- JPG 1080x1920 de um quadro limpo (sem selos/legendas): Marcus fantasiado + cenário marcante.
- No alto: selo vermelho "E SE…?" e título curto em 2 linhas (linha 1 branca, linha 2 amarela, contorno preto grosso), ex.: "SEM / ZERO?", "ROMA NUNCA / CAIU?". Tudo dentro da faixa y 240–1680 (o grid do Instagram corta em 3:4). Cada capa com cor/cenário diferentes.

## Motor (pasta `motor/`)
- `base.js` (funções; elementos novos: `hud()` contador, `shout()` grito, `frase()` frase curta, `escolha()` final com pergunta de duas opções, espaço 3D, Terra, personagem `bean()` e fantasias), `extras.js` (céu dinâmico), `shots.js` (cenas do último vídeo, "zero"), `exemplo_roma_shots.js` (vídeo de Roma, formato história).
- Montar a página: `cat base.js extras.js shots.js > web/index.html` (com `three.min.js` em `web/`).
- Renderizar: `node render.mjs <pasta> "0-N"` (Playwright Chromium com `--use-angle=swiftshader`; ajuste o caminho do index.html dentro do arquivo). Cada quadro sai de `window.renderFrame(f)`.
- `audio.py`: gera música + efeitos e mixa com a voz.
- Codificar: `ffmpeg -framerate 30 -i frames/f%05d.jpg -i mix.wav ... -c:v libx264 -crf 17 -pix_fmt yuv420p -c:a aac -b:a 192k`.

## Vídeos já feitos
Terra parasse de girar · Sol sumisse · Terra com anéis · Gelo derretesse · Gravidade metade · Terra sem inclinação · Oxigênio 35% · Ar sumisse 5 s · Terra 10× mais rápida · Buraco atravessando a Terra · Duas Luas · Egito com eletricidade · Pangeia · Roma nunca caiu · Zero não existisse · Brasil holandês · Jerusalém no tempo de Jesus · Dinossauros não extintos · Meteoro no Atlântico · Manuscritos do Mar Morto.
O histórico com datas fica em `progresso.md`; as cenas de cada vídeo ficam em `motor/temas/`.

## Próximos temas (em ordem) — sempre com contador
1. Dinossauros não extintos (o asteroide errou) – paleontólogo – contador "DISTÂNCIA DO ASTEROIDE" passando reto, depois "ANOS DESDE 66 MI"
2. Meteoro de 1 km caindo no Atlântico – surfista – "ALTURA DA ONDA" (valores de estudos reais)
3. Manuscritos do Mar Morto nunca encontrados – pastor de ovelhas – (TESTE dos temas bíblicos; contador "ANOS ESCONDIDOS")
4. Supervulcão de Yellowstone entrando em erupção – guarda-florestal – "CINZAS CAINDO (cm)" / "TEMPERATURA GLOBAL"
5. Tempestade solar como a de 1859 hoje – eletricista – "APARELHOS FUNCIONANDO %"
6. Terra perdendo o campo magnético – piloto de avião – "PROTEÇÃO MAGNÉTICA %"
7. Você caindo num buraco negro – astronauta – "DISTÂNCIA DO HORIZONTE DE EVENTOS"
8. Internet desligada por uma semana – gamer – "HORAS SEM INTERNET"
Depois: criar 10 ideias novas no mesmo estilo (catástrofe/sobrevivência com contador).

## Formato "Conselho" para decisões
Quando o dono fizer uma pergunta de decisão ("Faço isso?"), responda como um conselho de 5 conselheiros, sem concordar só para agradar:
- **Etapa 1** (5–8 linhas cada): 1/5 O do contra (riscos, % de chance de dar errado) · 2/5 Primeiros princípios (verdades básicas; a pergunta está certa?) · 3/5 O expansionista (maior potencial) · 4/5 O de fora (o que um iniciante notaria) · 5/5 O executor (passo concreto hoje/semana/mês).
- **Etapa 2 – revisão às cegas**: respostas embaralhadas A–E; cada um avalia as outras (mais forte, ponto cego, o que mudaria).
- **Etapa 3 – veredito**: SIM / NÃO / SIM, MAS…; confiança 0–100%; 3 motivos; maior risco e como reduzir; próximo passo em uma frase.
