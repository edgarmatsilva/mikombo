# Mikombo - Fases de desenvolvimento

Versão 1.6 · 14 de dezembro de 2026 · Edgar

> **Nome:** Mikombo (decidido a 11/11/2026).

Do protótipo atual ("Mesa Simples", no claude.ai) até à app instalável no endereço próprio e ao site no Carrd.

**Como ler:** em cada conversa, só a secção "Fase atual" (logo abaixo). O resto só na ronda de passagem ou quando for preciso. Fases fechadas (1 e 3) em `docs/arquivo/fases-fechadas.md`; decisões em `DECISOES.md`.

---

## Fase atual: Fase 2 - Repositório e endereço

**Ronda de passagem (14/12/2026):** o passo 1 já está feito (falta só o README); o teste de 21/11 não estava guardado e é refeito (Playwright, só no GitHub Actions); os ficheiros de áudio do teste são gerados pelo próprio teste ou CC0, nunca música com direitos; o Google Fonts fica até à fase 4; o `strings.js` fica para a fase 8; Pages ou Workers decide-se antes de ligar o alojamento. Ver `DECISOES.md`.

**Plano confirmado (14/12/2026), um pedido (pull request) por passo, cada um só depois do "Merge" do anterior:**
1. Documentação: `CLAUDE.md`, regra dos passos, README, reorganização para gastar pouco contexto. *(feito, 14/12)*
2. ~~DECISÃO Cloudflare Pages ou Workers~~ (decidido: Workers, 14/12); `wrangler.jsonc` e `.assetsignore`; ligar o repositório com builds de pré-visualização e `mix.mikombo.app`. *(feito, 14/12)*
3. Teste automático no GitHub Actions, que compara tudo com a v21, e regra que bloqueia o "Merge" enquanto falha. *(feito, 14/12)*
4. Separar o protótipo em `index.html`, `style.css`, `audio.js`, `controls.js`, `app.js` (até ~400 linhas cada), sem mudar nada. *(feito, 14/12)*
5. Tirar o cabeçalho que o claude.ai acrescentou ao `index.html`, num pedido à parte. *(feito, 15/12)*
6. Registo de erros: aviso que se toca (sem tapar controlos) e endereço `#log`; ecrã com COPY e CLOSE; só no aparelho. *(feito)*
7. Teste no CMF e no tablet, em `mix.mikombo.app`.

**Conteúdo (plano original)**
1. *(Feito a 14/12/2026: repositório criado com `LICENSE`; o README entra no pedido 1.)* Criar o repositório público `edgarmatsilva/mikombo`, com licença GPL-3.0 (confirmada a 13/12/2026): escolher "GNU General Public License v3.0" na lista do GitHub ao criar o repositório (cria o ficheiro `LICENSE`). O README diz: "Copyright (C) 2026 Edgar Silva. Licensed under GPL-3.0-or-later. The Mikombo name and logo are not covered by the code license." 
2. Pôr lá: o protótipo atual (a versão 21 publicada no claude.ai, de 21/11/2026, com a limpeza do código; não a cópia `mikombo-prototipo.html` anterior), renomeado `index.html`, `PRODUTO.md`, `FASES.md`, e um `CLAUDE.md` curto (menos de ~80 linhas) com as regras invioláveis, o mapa dos ficheiros, a fase atual e o que ler em cada conversa. A lista de regras que aqui estava passou para o próprio `CLAUDE.md`.
3. **Teste automático:** o teste de comparação usado na limpeza de 21/11 passa a ficar no repositório e a correr no GitHub em cada pedido (pitch, volume, knobs, crossfader, teclado, CUE sem split, split, PLAY, barra em modo fino, ficheiros reais para o volume e o silêncio; 5 tamanhos de ecrã). Os ficheiros de áudio são gerados pelo próprio teste (tons e silêncios sintetizados) ou CC0, nunca música com direitos.
4. Separar o protótipo em ficheiros (HTML, CSS, JS), sem mudar o comportamento. O teste automático confirma que nada mudou.
5. Decidir entre Cloudflare Pages e Workers (decidido: Workers) e ligar o repositório: cada pedido ganha um endereço de teste; o "Merge" publica a versão oficial.
6. **Registo de erros (antecipado da fase 7):** a app guarda no aparelho os últimos erros (com hora, aparelho e browser) e mostra-os num ecrã simples, aberto a partir do aviso de erro, com um botão para copiar o texto e colá-lo na conversa. Sem nenhum envio pela rede.
7. Testar a app no novo endereço, no CMF e no tablet.

**Decisão importante: o endereço definitivo**
O browser guarda por endereço a app instalada e a licença para ler a pasta do set (fase 5). Se a app mudar de endereço, é preciso reinstalar e voltar a escolher a pasta.

| Opção | Custo | Consequência |
|---|---|---|
| A. Comprar o domínio já e usar `mix.mikombo.app` desde o início (recomendado) | Preço do domínio (~1 ano) | Endereço definitivo; nunca há reimportação. |
| B. Começar em `mikombo.pages.dev` (grátis) e mudar na fase 11 | Zero até à fase 11 | Uma reimportação das músicas (só tu, nessa altura). |

**Recomendação:** B, se ainda houver dúvida sobre abrir ao público; A, se já tiveres a certeza. Para uso pessoal, reimportar uma vez é um incómodo pequeno.

**Decidido (14/12/2026): A.** A fase 2 só começa depois de comprado o mikombo.app; a app fica em `mix.mikombo.app` desde o início.

**Entregável:** app a funcionar no endereço próprio, com publicação automática.

```
PARA O EDGAR
- Rever e fazer "Merge" de cada pedido; ligar o Cloudflare e o domínio quando chegar o passo 2.
```

---

## Estado atual

- **Fase 2 (14/12):** em curso. Pedidos 1 (documentação) e 2 (Cloudflare Workers, app em mix.mikombo.app) feitos; pedido 3 (teste automático, com regra no GitHub) feito; pedido 4 (separar em ficheiros) feito; pedido 5 (tirar o cabeçalho do claude.ai) feito; pedido 6 (registo de erros) feito, referência do teste aprovada a 15/12.
- **Domínio (14/12):** mikombo.app comprado no Cloudflare. Fase 2 desbloqueada.
- **Método (13/12):** o do Fokard em versão leve (ver "Como se trabalha"), a montar na fase 2.
- **Fase 0:** quase fechada. Feito: CMF no Ecosia e no Firefox, pré-escuta com auscultadores. Falta: tablet nas duas orientações, sessão de 1 hora, chamada com Não incomodar.
- **Fase 1:** fechada. Nome Mikombo; mikombo.app comprado a 14/12.
- **Fase 3:** fechada a 13/12. Logótipo A + 2 aprovado e exportado (`mikombo-logo.zip`, para `icons/` e `brand/` no repositório).
- **Fases 6 e 7:** adiantadas no protótipo, porque não dependem do nome.
- **Por fazer em código:** fase 4 (instalável), fase 5 (sets e géneros), resto da fase 7 (retomar a sessão, teste de 2 horas), fase 8 (textos num só ficheiro) e o MIDI da fase 9.
- Protótipo: "Mikombo" publicado no claude.ai, versão 21 (21/11/2026, código limpo sem mudanças visíveis). É a base do código da fase 2.
- Mockups do site: canvas "Mikombo - site" no claude.ai.

```
PRÓXIMO PASSO
- Fase 2: pedido 6 (registo de erros), depois pedido 7 (teste no CMF e no tablet).
- Em paralelo: fechar a fase 0 (tablet, sessão de 1 hora, chamada com Não incomodar).
```

---

## Como se trabalha

O método do Fokard em versão leve (decidido a 13/12/2026): fica o que lá funcionou (comunicação curta, memória escrita no repositório, testes antes de publicar, diagnóstico com dados) e fica de fora o que pesou (especificação exaustiva, mockups de tudo, calendário rígido, dois assistentes a escrever no repositório ao mesmo tempo).

### Em cada ronda

1. **O Edgar** descreve o que quer mudar ou o que correu mal, de preferência com captura de ecrã.
2. **O Claude** lê `CLAUDE.md` (e só as secções de `PRODUTO.md` e `FASES.md` que a tarefa pede), apresenta as opções (quando existem) num bloco DECISÃO e espera pela resposta.
3. **O Edgar** decide.
4. **O Claude** faz uma só alteração, pequena e testável, num pedido (pull request) com mensagem clara.
5. **O teste automático** corre no GitHub (menos de 1 min, browser simulado): mexe em todos os controlos em vários tamanhos de ecrã e carrega ficheiros reais. Se algo partir, o pedido fica parado e o Claude corrige antes de te pedir alguma coisa.
6. **O Cloudflare Workers** cria um endereço de teste só para esse pedido e comenta-o no pedido. A versão oficial não muda.
7. **O Edgar** abre o endereço de teste no telemóvel ou no tablet e experimenta.
8. **Se estiver bom,** o Edgar carrega em "Merge" no GitHub e a versão oficial é publicada em 1-2 minutos. Se não, diz o que falhou e volta-se ao passo 4.

### Blocos, regras e passos para o Edgar

Estão no `CLAUDE.md` (lido em cada conversa).

### Como abrir uma conversa

- **Ronda normal:** "Mikombo, fase N. Lê o CLAUDE.md." e depois o pedido (com captura de ecrã, se houver).
- **Início de uma fase:** "Mikombo, fase N, ronda de passagem. Lê o CLAUDE.md." O Claude lê então a secção dessa fase no `FASES.md` inteira e propõe o plano antes de qualquer código.

### Ferramentas

| Para quê | Ferramenta |
|---|---|
| Escrever código | Claude Code (sessão na cloud ligada ao repositório, como no Fokard) |
| Código | GitHub (conta `edgarmatsilva`) |
| Alojamento da app | Cloudflare Workers, ficheiros estáticos (gratuito) |
| Site | Carrd (conta Pro Plus) |
| Testes | CMF Phone 2 Pro, tablet Lenovo, ThinkPad (Firefox) |
| Diagnóstico (opcional) | `sudo apt install adb` no ThinkPad, e depuração remota do Firefox para Android (about:debugging) |

---

## Resumo das fases

| # | Fase | Horas (Claude + Edgar) | Ponto de decisão |
|---|---|---|---|
| 0 | Validar o protótipo | 1-2 | Continuar? |
| 1 | Nome novo, marca e domínio (fechada, arquivo) | 2-3 | Nome final e terminação do domínio |
| 2 | Repositório e endereço | 2-3 | Workers (decidido); domínio comprado |
| 3 | Logótipo (fechada, arquivo) | 2-4 | Escolha entre 3 direções |
| 4 | App instalável (PWA) | 2-4 | - |
| 5 | Sets e géneros (a pasta é a pen) | 3-5 | - |
| 6 | Qualidade da transição | 4-6 | - |
| 7 | Robustez | 3-5 | - |
| 8 | Textos em inglês | 1 | Termos e mensagens |
| 9 | Uso real | 4-8 (em 2 semanas) | Abrir ao público? |
| 10 | Preparar a publicação | 2-3 | - |
| 11 | Site no Carrd e domínio | 3-5 | Texto final do site |
| 12 | Divulgação (opcional) | 5-6 (em 2-3 semanas) | - |
| - | Manutenção | contínua | - |

**Total até ao site publicado (fases 0-11):** cerca de 30-50 h. Com margem para imprevistos (aparelhos, browsers, formatos de ficheiro, regras do Android), conta com até ~60 h.

**Calendário realista:** a 6-10 h por semana, 5 a 8 semanas até ao site, incluindo as duas semanas de uso real.

---

## Fase 0 - Validar o protótipo

**Onde estamos.** O protótipo "Mesa Simples" funciona no CMF (Ecosia): som, pitch, nudge, EQ, faders, crossfader e pré-escuta.

**Conteúdo**
- Testar no tablet Lenovo, na horizontal e na vertical (e anotar o modelo exato e a versão do Android).
- Testar no Firefox para Android.
- Testar a pré-escuta com auscultadores com fio e, se possível, com cabo Y e coluna.
- Uma sessão de uma hora: estabilidade, aquecimento, bateria.

**Entregável:** lista curta do que correu bem e mal em cada aparelho e browser.

**Ponto de decisão:** o som e a ergonomia convencem nos dois aparelhos? Se sim, fase 1. Se não, corrigir no protótipo antes de avançar.

```
PARA O EDGAR
- Abrir a Mesa Simples no tablet e no Firefox do CMF, e anotar o que notares.
```

---

## Fase 4 - App instalável (PWA)

**Referência (14/12/2026):** o Vibes (MIT) tem service worker e manifesto para funcionar offline; ver como resolveu antes de escrever o do Mikombo. Código aproveitado fica com a nota em `THIRD-PARTY.md`.

**Conteúdo**
1. **Manifesto:** nome, ícones da fase 3, cor de fundo `#111214`, ecrã inteiro, orientação livre.
2. **Service worker:** guarda os ficheiros da app para funcionar offline; atualiza-se quando há versão nova (com aviso discreto "Nova versão. Recarregar?", para nunca recarregar a meio de uma mistura).
3. **Instalação:** testar "Instalar" / "Adicionar ao ecrã inicial" no CMF e no tablet.
   - **Botão INSTALL na app**, só enquanto a app corre no browser (desaparece de vez depois de instalada; não é um controlo da mesa).
     - **Chrome e derivados** (Ecosia, Edge, Brave, Samsung Internet): a app guarda o evento `beforeinstallprompt` e, ao tocar em INSTALL, abre a janela de instalação do sistema (toque + confirmar "Instalar"). Exige endereço próprio com HTTPS e manifesto.
     - **Se o utilizador recusou** e o Chrome ainda não deixa pedir de novo: o botão mostra o caminho pelo menu (⋮ › Install app), nunca fica sem resposta.
     - **Firefox Android e iPhone/iPad:** os browsers não permitem que a página peça a instalação; o botão mostra 2 linhas com o caminho (Firefox: ⋮ › Add to Home screen; iPhone: Share › Add to Home Screen).
     - Se a app já estiver instalada, o botão não aparece.
   - **No site:** segundo botão no topo, "INSTALL · NO APP STORE", ao lado de OPEN THE MIXER, que abre o item HOW TO INSTALL (primeiro "tap INSTALL at the top", depois os caminhos pelo menu para Chrome, Firefox e iPhone; instalar em casa, com internet, antes da festa).
4. **Ecrã inteiro:**
   - **Android:** manifesto com `"display": "fullscreen"` (e `"display_override"` com `"standalone"` como alternativa). Esconde a barra de notificações e a de navegação; aparecem ao deslizar da borda e voltam a esconder-se. Confirmar no Chrome/Ecosia e no Firefox.
   - **iPhone/iPad:** o iOS não aceita ecrã inteiro em apps web. Usar `apple-mobile-web-app-capable` e a barra de estado `black-translucent`, com a app a desenhar-se por baixo (respeitando as margens seguras), para a barra se fundir com o fundo escuro. Na horizontal, o iOS esconde-a sozinho.
   - Confirmar que o modo horizontal no telemóvel ganha o espaço que faltava.
   - **Proteção contra o gesto "voltar" (Android):** na app instalada, o gesto de voltar a partir da borda fecha a app. O Mikombo regista um passo no histórico ao abrir; o primeiro "voltar" é apanhado e mostra no sítio dos avisos "SWIPE BACK AGAIN TO CLOSE" durante ~3 s; só um segundo gesto nesse intervalo fecha a app. Testar com música a tocar.
5. **Offline:** modo de avião, abrir pelo ícone, misturar.
   - **Letras dentro da app:** Inter e Space Grotesk passam a ficheiros no repositório (sem Google Fonts), acompanhados do ficheiro da licença delas (OFL), como essa licença exige. Sem isto a app não fica igual offline, e o Google veria o IP de quem a abre.
   - **Regra para o site:** "works offline" só se publica depois de este teste passar no CMF e no tablet.
   - A app não contacta nenhum servidor depois de instalada (sem estatísticas dentro da app).

**Entregável:** Mikombo instalado nos dois aparelhos, com ícone, em ecrã inteiro, offline.

```
PARA O EDGAR
- Instalar no CMF e no tablet, pôr em modo de avião e misturar 10 minutos.
```

---

## Fase 5 - Sets e géneros ("a pasta é a pen")

**Decidido a 14/12/2026 (A + C):** em vez de uma biblioteca com cópias no browser, cada set é uma pasta (no telemóvel, no computador ou numa pen USB), como o DJ que separa os vinis ou enche a pen. A preparação faz-se fora do Mikombo; o Mikombo só lê e mostra. O carregamento uma a uma (como no protótipo) fica sempre.

**Referências (14/12/2026):** ver como o Vibes (MIT) guarda dados em IndexedDB; ver como o WebMixer (MIT) lê artista e título com o jsMediatags (e a sua exportação da lista para ficheiro), e preferir um leitor de etiquetas próprio e pequeno a acrescentar a biblioteca (princípio "Leve"). Código aproveitado fica com a nota de autoria em `THIRD-PARTY.md`.

**Ronda de passagem:** teste da pasta no CMF (~30 min, página pequena): escolher uma pasta, fechar o browser, reabrir, ver se as músicas abrem e quantas vezes o browser pede licença (aceitável: uma vez por sessão para a pasta toda). Testar também uma pen USB pelo adaptador USB-C.

**Conteúdo (se o teste passar)**
1. **Escolher a pasta do set:** botão na lista; o Mikombo lembra a última pasta (API de acesso a ficheiros, Chrome e derivados).
2. **Lista do set:** LOAD abre a lista dessa pasta; artista, título e género lidos das etiquetas dos ficheiros (ID3 e equivalentes); sem etiquetas, "Artista - Título" pelo nome do ficheiro.
3. **Género:** botões de filtro com os géneros que existem no set; género mostrado ao lado de cada música. Os géneros podem ser também momentos da noite ("aperitivo", "jantar", "dança"): o Mikombo mostra a etiqueta que lá estiver.
4. **Editar etiquetas:** fora do Mikombo, numa app de etiquetas; os dados ficam no ficheiro e servem em qualquer leitor. O Edgar usa o Ear Tag no ThinkPad (FOSS, Flathub, edita várias músicas de uma vez; para preparar sets) e o Musicolet no telemóvel (sem permissão de internet, sem anúncios; para correções na hora). Kid3 posto de parte por não ser intuitivo; Vinyl e Metro por estarem parados desde 2024 e 2023.
5. **"OTHER FILE…":** no fundo da lista, abre o seletor do sistema para uma música fora do set (pedido de um convidado).
6. **Sem pasta, ou browser sem suporte (Firefox, iPhone), ou teste falhado:** LOAD abre o seletor diretamente, como hoje.
7. **Faixas longas:** acima de ~15 min, leitura progressiva para poupar memória.
8. **Teste:** pasta com 50 músicas, fechar a app, reabrir offline, filtrar por género e carregar.

**Para depois, só se o uso real o pedir:** marcar as músicas já tocadas; biblioteca dentro do Mikombo (cópias, edição, sets com estrelas), com exportação para ficheiro. Passar do A para a biblioteca não perde nada: a lista, o filtro e a leitura de etiquetas servem às duas.

**Entregável:** sets preparados como pastas, com lista e filtro por género, sem nada importante guardado no browser.

```
PARA O EDGAR
- Preparar uma pasta de set real (30-50 músicas, com géneros) e usá-la numa mistura.
```

---

## Fase 6 - Qualidade da transição

**Estado: feita no protótipo (11 nov.).** Volume igualado (medição tipo LUFS, alvo −12, corte até −12 dB, subida até +6 dB limitada pelo pico a −1 dB, ficheiros até 40 MB), salto de silêncio (limiar −50 dB, mínimo 0,3 s, 50 ms de margem), aviso de fim (30 s vermelho, 15 s a piscar). Falta o teste 4 em uso real.

**Conteúdo**
1. **Acerto automático de volume:** ao carregar, medir o volume da faixa e ajustar o ganho para um nível comum. Invisível. Os faders continuam a ser a mão do DJ.
2. **Saltar o silêncio inicial:** ao carregar, posicionar no primeiro som (com limiar prudente, para não cortar introduções suaves).
3. **Aviso de fim:** nos últimos 30 s, o tempo restante muda de cor.
4. **Teste:** misturar faixas de épocas e estilos muito diferentes (gravações antigas, masters atuais altos).

**Entregável:** transições sem saltos de volume nem silêncios.

```
PARA O EDGAR
- Misturar 5 pares de músicas com volumes muito diferentes e ouvir se entram ao mesmo nível.
```

---

## Fase 7 - Robustez

**Estado: parte feita no protótipo (11 nov.).** Feito: avisos de pausa pelo telemóvel, som interrompido e bateria fraca; retoma do som ao tocar no ecrã ou ao voltar à app; sem puxar-para-recarregar, duplo toque ou menu de pressão longa; confirmação ao fechar; botões de auscultadores ignorados. Confirmado no CMF: chamada pausa e a música volta quando acaba (o Android não deixa tocar por cima de uma chamada). Falta: 1 (as faixas só se reabrem sozinhas se vierem da pasta do set, fase 5; carregadas uma a uma, é preciso voltar a escolhê-las) e 7. O 6 (registo de erros) passou para a fase 2 (decisão de 13/12/2026).

**Conteúdo**
1. **Retomar a sessão:** faixas carregadas, posições, faders, EQ.
2. **Auscultadores desligados:** pausar os decks.
3. **Chamadas e interrupções:** comportamento previsível ao voltar.
4. **Ecrã bloqueado e segundo plano:** verificar até onde o Android e cada browser deixam tocar.
5. **Ficheiros problemáticos:** corrompidos, formatos não suportados, nomes estranhos; mensagens claras.
6. **Registo de erros:** ecrã simples, acessível sem esconder controlos da mesa (por exemplo, a partir do aviso de erro), com texto para copiar e colar na conversa.
7. **Teste de esforço:** sessão de 2 horas.

**Entregável:** uma app que não falha a meio de uma festa.

```
PARA O EDGAR
- Sessão de 2 horas com interrupções de propósito (chamada, bloquear ecrã, desligar auscultadores).
```

---

## Fase 8 - Textos em inglês

**Conteúdo**
1. Rever todos os textos da app num só ficheiro (`strings.js`): botões, mensagens de erro, avisos e descrições para leitores de ecrã.
2. Confirmar os termos de DJ standard: LOAD, PLAY, CUE, PITCH, LOW · MID · HIGH, VOLUME, CROSSFADER, SPLIT CUE.
3. Tom: curto, direto, sem jargão técnico ("This file can't play in this browser", "Tap LOAD to choose one").
4. Confirmar que não sobra nenhuma palavra em português.

**Entregável:** app coerente, toda em inglês.

**Ponto de decisão:** termos e mensagens.

```
PARA O EDGAR
- Rever a lista de textos e aprovar.
```

---

## Fase 9 - Uso real

**Referências para o controlador (14/12/2026):** WebMixer (MIT) para a saída de som por deck no computador (sala e auscultadores em placas diferentes); Mixxx (GPL-2.0-or-later, confirmar) para os dois mapas do nanoKONTROL2, as luzes e a soft takeover. Do Mixxx aproveitam-se as soluções, não o código: os mapas dele falam com o motor do Mixxx, não com o browser.

**Conteúdo**
- Duas semanas a usar em situações reais: jantares, festas, sozinho a treinar.
- Anotar tudo o que incomoda, sem corrigir logo (exceto falhas graves).
- No fim, uma ronda de afinações: sensibilidade dos faders e dos botões rotativos, tamanhos, cores, curva do crossfader.
- **Controlador físico (decidido: Korg nanoKONTROL2, ~60 €):** 8 faders, 8 knobs, 24 botões, 32,5×8,3 cm, sem soldar. Suporte por Web MIDI (só Chrome e derivados; precisa de endereço próprio, não funciona dentro do claude.ai). Mapa fixo para este modelo, sem modo "aprender". Mapa definido (ficheiro `mikombo-nanokontrol2.html` e página "Mikombo nanoKONTROL2 Map" no claude.ai): faixa 1 = HIGH A (knob, CC16), + A (S, CC32), − A (M, CC48), PITCH A (fader, CC0); faixa 2 = MID A (CC17); faixa 3 = LOW A (CC18), CUE A (M, CC50), PLAY A (R, CC66), VOLUME A (CC2); faixa 4 = CROSSFADER (fader, CC3; baixo = A, cima = B); faixa 5 = SPLIT CUE (R, CC68); faixa 6 = LOW B (CC21), CUE B (M, CC53), PLAY B (R, CC69), VOLUME B (CC5); faixa 7 = MID B (CC22); faixa 8 = HIGH B (CC23), + B (S, CC39), − B (M, CC55), PITCH B (CC7). Secção da esquerda (TRACK, CYCLE, MARKER, transporte) sem uso: LOAD precisa do seletor de ficheiros. Configuração no Korg Kontrol Editor: modo CC, canal 1, LED Mode External, botões S/M/R Momentary. CC de fábrica a confirmar no aparelho. Na app: faders físicos só assumem depois de passar pelo valor do ecrã (sem saltos); íman do centro também no MIDI. Encontrar o centro sem clique físico: (1) íman no centro também para o MIDI (pitch, crossfader e EQ ficam exatamente no centro quando o controlo passa perto); (2) luzes de centro em botões livres: R da faixa 1 (CC64) acende com PITCH A a 0, M da faixa 4 (CC51) com o crossfader a meio, R da faixa 8 (CC71) com PITCH B a 0 (exige LED Mode External); (3) etiquetas com linha branca a meio do curso dos faders de pitch e crossfader e traço às 12 h nos knobs do EQ; (4) opcional: pontos táteis transparentes a meio do curso. Os faders de volume não precisam de centro. O mapa fica numa tabela própria por modelo (um ficheiro de dados), para que um modelo novo ou sucessor seja só mais uma tabela. Guardar uma cópia do instalador do Korg Kontrol Editor. Etiquetas autocolantes: PDF A4 à escala 1:1, feito pelo Claude depois de o Edgar medir 3-4 distâncias no controlador real; régua de 50 mm para confirmar a escala numa impressão de teste. Papel autocolante branco vinílico mate (de preferência removível); fundo de cada etiqueta impresso no quase-preto do Mikombo (#111214) com letras deixadas em branco (as impressoras não imprimem branco); barra ou ponto azul (A) / laranja (B) para o deck. Space Grotesk negrito, maiúsculas: 9-10 pt faders, 7-8 pt knobs e botões, 10-12 pt para + e −. Etiquetas na superfície ao lado dos controlos, nunca sobre os botões S/M/R (têm luz). Alternativa: rotuladora com fita preta e letra branca. Testar primeiro no ThinkPad; no telemóvel exige hub USB-C com saída de áudio (a única porta do CMF é partilhada com o som). O nanoKONTROL2 usa cabo mini-USB. Alternativa futura: controlador feito de raiz com potenciómetros de clique no centro (lista de peças na conversa de 11/11/2026).
- **Ideia a avaliar (computador):** escolher a saída de som. No Chrome para computador, a app pode mandar a sala para uma saída (ex.: coluna Bluetooth) e a pré-escuta para outra (ex.: auscultadores do portátil), sem cabo divisor. No telemóvel o browser não o permite. Implica um controlo novo (escolher as saídas), por isso só entra se o uso real mostrar que faz falta.

**Entregável:** lista de afinações feitas e lista do que fica para depois.

**Ponto de decisão:** o Mikombo fica pessoal ou abre-se ao público? Se fica pessoal, o trabalho termina aqui (com manutenção). Se abre, fases 10-12.

```
PARA O EDGAR
- Usar o Mikombo em pelo menos duas ocasiões reais e trazer as notas.
```

---

## Fase 10 - Preparar a publicação

**Conteúdo**
1. **README em inglês:** uma frase, captura de ecrã, link para abrir, como instalar, o que tem e o que não tem, privacidade, licença, como reportar problemas.
2. **Capturas de ecrã reais:** telemóvel e tablet, horizontal e vertical, e computador.
3. **Vídeo de 20-30 s:** gravação do ecrã a passar de uma música para outra (com música de licença livre, para poder ser partilhado).
4. **Etiquetas do repositório:** dj, mixer, pwa, web-audio, offline, android.
5. **Versão 1.0.0** nas Releases, com o ZIP.
6. **Modelo de relato de problemas** no GitHub (aparelho, browser, o que aconteceu).
7. **Safari (iPhone/iPad):** testar se possível; se não funcionar bem, dizê-lo no README.

**Entregável:** projeto apresentável a quem chega pelo GitHub.

```
PARA O EDGAR
- Gravar o vídeo de 20-30 s no CMF.
```

---

## Fase 11 - Site no Carrd e domínio

**Conteúdo**
1. **Domínio:** já comprado (14/12/2026).
2. **Endereços:**
   - `mikombo.app` → site no Carrd;
   - `mix.mikombo.app` → app no Cloudflare Workers;
   - se a app estava em `mikombo.pages.dev`, reimportar as músicas no novo endereço.
3. **DNS:** configurar no Cloudflare (o Claude guia registo a registo).
4. **Texto do site em inglês**, com o tom definido: direto, humano, sem infantilidade. O Claude escreve, o Edgar revê.
5. **Montar no Carrd** a direção inspirada no Vegga (ver `PRODUTO.md`, secção 11):
   - elementos nativos para quase tudo;
   - um embed HTML/CSS para as linhas que abrem e fecham (o Claude entrega o código pronto a colar);
   - A e B com contorno preto e cantos arredondados (imagem ou embed curto).
6. **Imagem de partilha e favicon** da fase 3.
7. **Estatísticas anónimas só no site:** Umami (sem cookies, sem dados pessoais, sem aviso de cookies), colado no Carrd. Medir visitas, origem e toques em OPEN THE MIXER e INSTALL. Nada dentro da app.
8. **Capturas finais:** batidas de demonstração, mesa em uso, sem artistas reais; a vertical com margem por baixo do crossfader; e uma num portátil, para o site mostrar que funciona também no computador.
9. **Controlador (só se a fase 9 o validar):** item fechado "PHYSICAL CONTROLLER (OPTIONAL)" em THE REST: qual (nanoKONTROL2) e porquê, o que é preciso (browser Chrome e derivados, cabo, hub USB-C no telemóvel; não funciona no iPhone nem no Firefox Android), os 4 ajustes no Korg Kontrol Editor, o esquema com as funções e uma folha de etiquetas para imprimir (PDF). Nada de programação para o utilizador: o Mikombo reconhece o controlador sozinho. Texto da justificação (aprovado): "Why only this one? Every controller sends its signals differently, so each model needs its own map. We picked the nanoKONTROL2 because it's cheap, slim, needs no drivers, and has a physical control for every Mikombo function, and we tested it at real parties. Other controllers aren't supported." (sem "for now").
10. **Limites e porquê** (princípio 9, `PRODUTO.md` 11.1): item "WHAT IT CAN'T DO, AND WHY" no site, com cada limite, a razão e a solução quando existe. Rever a lista com o que a fase 9 mostrou antes de publicar.
11. **Verificar:** telemóvel, tablet, computador; links; botão "Open" leva à app; peso da página.

**Entregável:** site público e app no endereço definitivo.

```
PARA O EDGAR
- Criar o site no Carrd em mikombo.app (o Claude guia elemento a elemento).
```

---

## Fase 12 - Divulgação (opcional)

**Conteúdo, espalhado por 2-3 semanas, uma publicação de cada vez:**
1. Show HN (Hacker News).
2. AlternativeTo: como alternativa a djay, edjing e Cross DJ.
3. Mastodon, com o vídeo: #FOSS #DJ #WebAudio #SmallWeb.
4. Reddit: r/Beatmatch, r/opensource (ler as regras de cada comunidade antes).
5. Texto no blog linho: porque fizeste o Mikombo.
6. Pedido de inclusão em listas "awesome" no GitHub (PWAs, áudio livre).
7. Responder aos comentários e relatos nos primeiros dias de cada publicação.

**Custo:** zero euros, ~5-6 h no total.

```
PARA O EDGAR
- Escolher a primeira publicação e a data.
```

---

## Manutenção (contínua)

| Origem | O que fazer |
|---|---|
| Relatos de problemas | Uma ronda por relato, quando houver tempo. Sem obrigação de prazo (dizê-lo no README). |
| Pedidos de funcionalidades | Aplicar o critério. A maioria fica de fora, com resposta educada a explicar porquê. |
| Novas versões de browsers e do Android | Normalmente nada. Testar quando houver mudanças nas regras de áudio ou de PWA. |
| Limite novo descoberto (uso, relatos) | Acrescentar à lista do site (`PRODUTO.md` 11.1) com o porquê e a solução, na mesma ronda em que é confirmado. |
| Domínio | Renovação anual. Ativar renovação automática. |
| Versões | Etiqueta `vX.Y.Z` e ZIP nas Releases a cada conjunto de alterações. |
