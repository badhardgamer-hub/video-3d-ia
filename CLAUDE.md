# Projeto: página "E se...?" (@ofc_e_se)

Responda sempre em **português do Brasil**. O dono da página não é programador: explique de forma simples e direta.

## A página
- Instagram **@ofc_e_se**, Reels verticais de ~35–45 s sobre realidades alternativas (ciência, história, matemática, geografia e, de vez em quando, temas bíblicos/históricos com respeito).
- Bio atual: "🌌 E se você estivesse lá? / 🌀 Viaje para mundos alternativos em 40 segundos / 📅 Novo vídeo toda seg, qua e sex / 👉 Siga e escolha o próximo nos comentários".
- Meta atual: **50 seguidores até 06/01/2027** (eram 10 em 06/12/2026). Metas semanais: 20 (13/12), 30 (20/12), 40 (27/12), 50 (06/01). Mínimo aceitável: 30.
- Postagem: segunda, quarta e sexta. Sugestão: postar o mesmo vídeo também no TikTok e YouTube Shorts.

## Personagem: MARCUS
- Sempre se chama **Marcus**. Muda só a profissão e a fantasia conforme a história.
- Estilo 2D "bean": cabeça redonda, 3 fios de cabelo, olhos grandes, contorno escuro `#190f26`, pele `#f2b27a`, camisa vermelha `#e5483b` e calça azul `#2d4fa5` quando sem fantasia.
- Fantasias já prontas no motor (opções da função `bean()`): `roman` + `shield` (soldado romano), `teacher` + `chalk` (professor), `safari` + `mapRoll` (explorador), `nemes` + `collar` + `crook` (faraó), `suit` + `helmet` (astronauta), `zap` (choque elétrico), `tunic` + `headcloth` + `sandals` + `mallet`/`plank` (carpinteiro do séc. 1).
- Narração apresenta: "Hoje, você é Marcus, um [profissão]…". Na tela: selo "MARCUS" + profissão.

## Formato do vídeo ("E se você estivesse lá?")
1. **0–3 s gancho**: pergunta na tela desde o 1º quadro (Terra 3D no espaço).
2. **~7 s cenário**: "Hoje, você é Marcus…".
3. **~15 s história e problemas**.
4. **Frase de SUSPENSE** antes da revelação (ex.: "Mas um homem mudou tudo… e quase ninguém lembra o nome dele.").
5. **~8 s revelação** surpreendente.
6. **Pergunta final + convite**: "Segue a página pro próximo E se!" com selo "SEGUE PRO PRÓXIMO E SE" e Marcus acenando.
- Texto com ~85–100 palavras. Fatos conferidos na web; o que é imaginação fica claro ("neste mundo", "imagine"). Nada de exagero científico.
- Temas bíblicos: com respeito, mostrando história/arqueologia/cotidiano; sem polêmicas sobre Jesus ou Deus; não desenhar o rosto de Jesus.

## Visual (regras fixas)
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
- `base.js` (funções, espaço 3D, Terra, personagem `bean()` e fantasias), `extras.js` (céu dinâmico), `shots.js` (cenas do último vídeo, "zero"), `exemplo_roma_shots.js` (vídeo de Roma, formato história).
- Montar a página: `cat base.js extras.js shots.js > web/index.html` (com `three.min.js` em `web/`).
- Renderizar: `node render.mjs <pasta> "0-N"` (Playwright Chromium com `--use-angle=swiftshader`; ajuste o caminho do index.html dentro do arquivo). Cada quadro sai de `window.renderFrame(f)`.
- `audio.py`: gera música + efeitos e mixa com a voz.
- Codificar: `ffmpeg -framerate 30 -i frames/f%05d.jpg -i mix.wav ... -c:v libx264 -crf 17 -pix_fmt yuv420p -c:a aac -b:a 192k`.

## Vídeos já feitos
Terra parasse de girar · Sol sumisse · Terra com anéis · Gelo derretesse · Gravidade metade · Terra sem inclinação · Oxigênio 35% · Ar sumisse 5 s · Terra 10× mais rápida · Buraco atravessando a Terra · Duas Luas · Egito com eletricidade · Pangeia · Roma nunca caiu · Zero não existisse · Brasil holandês · Jerusalém no tempo de Jesus.
O histórico com datas fica em `progresso.md`; as cenas de cada vídeo ficam em `motor/temas/`.

## Próximos temas (em ordem)
1. Brasil colonizado pela Holanda – navegador holandês do séc. 17
2. Jerusalém no tempo de Jesus – carpinteiro do séc. 1
3. Dinossauros não extintos – paleontólogo
4. O mundo inteiro com a mesma língua – turista
5. Manuscritos do Mar Morto nunca encontrados – pastor de ovelhas
6. Dinheiro não existisse – feirante
7. Internet desligada por uma semana – gamer
Depois: criar 10 ideias novas no mesmo estilo (um tema bíblico/histórico respeitoso a cada 4–5 vídeos).

## Formato "Conselho" para decisões
Quando o dono fizer uma pergunta de decisão ("Faço isso?"), responda como um conselho de 5 conselheiros, sem concordar só para agradar:
- **Etapa 1** (5–8 linhas cada): 1/5 O do contra (riscos, % de chance de dar errado) · 2/5 Primeiros princípios (verdades básicas; a pergunta está certa?) · 3/5 O expansionista (maior potencial) · 4/5 O de fora (o que um iniciante notaria) · 5/5 O executor (passo concreto hoje/semana/mês).
- **Etapa 2 – revisão às cegas**: respostas embaralhadas A–E; cada um avalia as outras (mais forte, ponto cego, o que mudaria).
- **Etapa 3 – veredito**: SIM / NÃO / SIM, MAS…; confiança 0–100%; 3 motivos; maior risco e como reduzir; próximo passo em uma frase.
