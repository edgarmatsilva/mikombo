# Mikombo - Fases de desenvolvimento

Versão 1.5 · 13 de dezembro de 2026 · Edgar

> **Nome:** Mikombo (decidido a 11/11/2026).

Do protótipo atual ("Mesa Simples", no claude.ai) até à app instalável no endereço próprio e ao site no Carrd.

---

## Como se trabalha

O método do Fokard em versão leve (decidido a 13/12/2026): fica o que lá funcionou (comunicação curta, memória escrita no repositório, testes antes de publicar, diagnóstico com dados) e fica de fora o que pesou (especificação exaustiva, mockups de tudo, calendário rígido, dois assistentes a escrever no repositório ao mesmo tempo).

### Em cada ronda

1. **O Edgar** descreve o que quer mudar ou o que correu mal, de preferência com captura de ecrã.
2. **O Claude** lê `CLAUDE.md` e `PRODUTO.md`, apresenta as opções (quando existem) num bloco DECISÃO e espera pela resposta.
3. **O Edgar** decide.
4. **O Claude** faz uma só alteração, pequena e testável, num pedido (pull request) com mensagem clara.
5. **O teste automático** corre no GitHub (menos de 1 min, browser simulado): mexe em todos os controlos em vários tamanhos de ecrã e carrega ficheiros reais. Se algo partir, o pedido fica parado e o Claude corrige antes de te pedir alguma coisa.
6. **O Cloudflare Pages** cria um endereço de teste só para esse pedido. A versão oficial não muda.
7. **O Edgar** abre o endereço de teste no telemóvel ou no tablet e experimenta.
8. **Se estiver bom,** o Edgar carrega em "Merge" no GitHub e a versão oficial é publicada em 1-2 minutos. Se não, diz o que falhou e volta-se ao passo 4.

### Blocos de fim de ronda

O Claude termina sempre com este bloco (uma só ação de cada vez):

```
━━ PARA O EDGAR ━━
Onde estamos: Fase X · o que está em curso
Feito: o que ficou feito nesta ronda.
Agora (1 coisa): a única ação do Edgar.
Depois diz: "a frase exata para responder"
Tempo: ~N min
A seguir: o que vem depois.
```

Quando há uma decisão, antes desse bloco:

```
━━ DECISÃO ━━
A pergunta, numa linha.
A) Opção (recomendo, porque …)
B) Opção
Responde só A ou B.
```

### Regras

- **Tudo com indicações claras e passo a passo (regra do Edgar, 14/12/2026):** qualquer coisa que o Edgar tenha de fazer, seja no GitHub, no Cloudflare, no Carrd, no telemóvel ou noutro sítio, vem em passos numerados, com: onde está (site ou app, menu, botão, pelo nome exato que aparece no ecrã), o que escrever ou escolher, e o que deve ver no fim para saber que correu bem. Nada se dá por sabido.
- Uma mudança de cada vez, testada no aparelho antes da seguinte. Decisões apresentadas uma de cada vez.
- Uma conversa por fase. A memória do projeto vive no repositório (`CLAUDE.md`, `PRODUTO.md`), não na conversa.
- **Ronda de passagem** no início de cada fase, sem código: "o que no plano desta fase já não faz sentido, depois do que o uso ensinou?" O resultado entra no `PRODUTO.md` antes de começar.
- **Diagnóstico com dados, não com palpites:** quando algo falha, primeiro lê-se o registo de erros da app; só depois se corrige.
- **Peso leve:** o protótipo é a especificação. Mockups só para ecrãs novos (por exemplo, a lista do set). Não se especifica o que o uso ainda não pediu.
- Depois do uso real, o que não foi usado sai, mesmo que tenha dado trabalho a fazer.
- Nada de bibliotecas, dependências ou pedidos de rede externos.
- Nenhum controlo novo sem passar o critério: "ajuda a fazer uma transição melhor sem acrescentar um controlo?"
- Se uma ronda falhar duas vezes seguidas na mesma coisa, pára-se e revê-se a abordagem em vez de insistir.
- Decisões novas ficam registadas na secção 13 de `PRODUTO.md`.
- Ao iniciar uma sessão nova com o Claude Code: indicar o repositório e pedir que leia `CLAUDE.md` e `PRODUTO.md` antes de qualquer alteração. `FASES.md` (este documento) só se lê na ronda de passagem.

### Ferramentas

| Para quê | Ferramenta |
|---|---|
| Escrever código | Claude Code (sessão na cloud ligada ao repositório, como no Fokard) |
| Código | GitHub (conta `edgarmatsilva`) |
| Alojamento da app | Cloudflare Pages (gratuito) |
| Site | Carrd (conta Pro Plus) |
| Testes | CMF Phone 2 Pro, tablet Lenovo, ThinkPad (Firefox) |
| Diagnóstico (opcional) | `sudo apt install adb` no ThinkPad, e depuração remota do Firefox para Android (about:debugging) |

---

## Resumo das fases

| # | Fase | Horas (Claude + Edgar) | Ponto de decisão |
|---|---|---|---|
| 0 | Validar o protótipo | 1-2 | Continuar? |
| 1 | Nome novo, marca e domínio | 2-3 | Nome final e terminação do domínio |
| 2 | Repositório e endereço | 2-3 | Comprar o domínio já ou depois |
| 3 | Logótipo | 2-4 | Escolha entre 3 direções |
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

## Fase 1 - Nome novo, marca e domínio

**Estado: nome decidido (11 nov.): Mikombo.** TMview limpo, sem apps no Google Play nem no F-Droid, mikombo.app livre, @mikombo ocupado no Instagram. Domínio mikombo.app comprado a 14/12/2026 (Cloudflare Registrar).

**Ponto de partida:** o nome Fadek está ocupado no mesmo mundo da app (DJ Fadek, ativo) e soa igual a FADEC (aviação). É preciso um nome novo, em inglês, antes do domínio, do logótipo e do repositório.

**Conteúdo**
0. **Lista curta de nomes** (3-5), com o significado de cada um e uma primeira pesquisa na web, no GitHub e nas lojas de apps. A pesquisa inclui redes sociais e artistas, onde o DJ Fadek apareceu.
1. **Marcas registadas:** pesquisar o nome no TMview (marcas da UE e nacionais), na base do INPI (Portugal) e na WIPO Global Brand Database, nas classes de software e música (9, 41, 42).
2. **Apps:** Google Play, F-Droid, App Store.
3. **Código:** GitHub (repositórios e organizações com o nome).
4. **Redes onde vais divulgar:** Mastodon, Reddit (nome de utilizador ou comunidade).
5. **Domínios:** disponibilidade e preço em `.app`, `.eu` e `.pt`.
   - `.app` obriga a HTTPS (sem problema com o Cloudflare) e lê-se bem para uma app.
   - `.eu` foi a escolha barata no Vegga.
   - `.pt` é mais local; para um projeto só em inglês, pouco indicado.
   - Comprar onde for mais barato a longo prazo (atenção ao preço de renovação, não só ao do primeiro ano). O Cloudflare Registrar vende ao preço de custo, se tiver a terminação escolhida.

**O Claude faz:** as pesquisas possíveis, uma tabela com resultados e preços, e uma recomendação.

**Entregável:** nome confirmado, terminação escolhida, preço anual conhecido.

**Ponto de decisão:** nome final e terminação.

```
PARA O EDGAR
- Confirmar o nome e escolher a terminação do domínio a partir da tabela.
```

---

## Fase 2 - Repositório e endereço

**Conteúdo**
1. Criar o repositório público `edgarmatsilva/mikombo`, com licença GPL-3.0 (confirmada a 13/12/2026): escolher "GNU General Public License v3.0" na lista do GitHub ao criar o repositório (cria o ficheiro `LICENSE`). O README diz: "Copyright (C) 2026 Edgar Silva. Licensed under GPL-3.0-or-later. The Mikombo name and logo are not covered by the code license." 
2. Pôr lá: o protótipo atual (a versão 21 publicada no claude.ai, de 21/11/2026, com a limpeza do código; não a cópia `mikombo-prototipo.html` anterior), renomeado `index.html`, `PRODUTO.md`, `FASES.md`, e um `CLAUDE.md` curto (~20 linhas) com as regras invioláveis:
   - sem dependências, sem frameworks, sem pedidos de rede externos, sem estatísticas;
   - ficheiros pequenos e legíveis (até ~400 linhas): `index.html`, `style.css`, `app.js`, `audio.js`, `library.js`, `strings.js`, `sw.js`, `manifest.webmanifest`, `icons/`;
   - todos os textos da interface num só ficheiro (`strings.js`), em inglês;
   - o critério para controlos novos;
   - blocos de fim de ronda (PARA O EDGAR e DECISÃO, ver "Como se trabalha");
   - tudo o que o Edgar tiver de fazer vem passo a passo, numerado, com o nome exato dos botões e o que deve ver no fim;
   - ler sempre `PRODUTO.md`; `FASES.md` só na ronda de passagem; cada facto num só sítio; decisões registadas não se reabrem sem o Edgar pedir;
   - nada chega à versão oficial sem passar no teste automático e sem o "Merge" do Edgar.
3. **Teste automático:** o teste de comparação usado na limpeza de 21/11 passa a ficar no repositório e a correr no GitHub em cada pedido (pitch, volume, knobs, crossfader, teclado, CUE sem split, split, PLAY, barra em modo fino, ficheiros reais para o volume e o silêncio; 5 tamanhos de ecrã).
4. Separar o protótipo em ficheiros (HTML, CSS, JS), sem mudar o comportamento. O teste automático confirma que nada mudou.
5. Ligar o repositório ao Cloudflare Pages: cada pedido ganha um endereço de teste; o "Merge" publica a versão oficial.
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
- Criar o repositório no GitHub (o Claude guia passo a passo) e escolher A ou B.
```

---

## Fase 3 - Logótipo

**Estado (13 dez.): fechada.** Direção 03 "Palavra e anéis", combinação A + 2, aprovada a 13/12/2026 depois da correção dos pontos. Ficheiros exportados em `mikombo-logo.zip`, que entra no repositório na fase 2: `icons/` (ícones da app, favicon, Apple, imagem de partilha) e `brand/` (SVG do logótipo, README com o uso e os scripts que os geram).
- **Ícone (A):** dois anéis sobrepostos, azul (A) e laranja (B, por cima), cada um com um ponto ao centro - lêem-se como dois discos com o eixo do prato. Placa #111214 com cantos arredondados.
- **Palavra (2):** "mikombo" em Space Grotesk 700; os dois "o" são os mesmos anéis do ícone, com o tamanho e a grossura exatos do "o" da fonte.
- **Regra de tamanhos:** com ponto a partir de 96 px (ícone) e de 40 px (palavra); abaixo disso, sem ponto. A 32 e 16 px, anéis mais grossos e afastados.
- **Ponto proposto:** r7 (em 192), em vez do r5 da ronda 1, para se ver ao tamanho real do telemóvel.
- **Correção de 13/12:** com o ponto r7, o ponto azul tocava no anel laranja e o laranja no azul. Os anéis afastaram-se um pouco (centros em x 70 e 122, em vez de 72 e 120, num ícone de 192): fica uma folga de 2 px entre cada ponto e o anel do outro disco, em todos os tamanhos com ponto.
- **Uma cor:** o disco da frente tapa o de trás, com uma folga, para os dois não se fundirem.
- **Porquê:** o ponto transforma o anel em disco (comunica "DJ, dois decks"); sem ponto (variante D) era mais limpo mas ambíguo (elos, óculos, infinito). A palavra 2 repete os discos no próprio nome. A versão sem ponto continua a existir nos tamanhos pequenos.
- **Rejeitadas:** monograma A B (01), crossfader (02), anéis entrelaçados (B), traço fino (C), palavra com "o" só colorido (1).

**Conteúdo**
1. **Direções (3 propostas num canvas de design):**
   - **Monograma A B:** os dois quadrados das cores dos decks, com contorno preto e cantos arredondados como os botões da app.
   - **Crossfader:** um traço horizontal com a pega ao centro, entre um ponto azul e um ponto laranja.
   - **Palavra:** "mikombo" em Space Grotesk, com um detalhe (por exemplo, os dois "o" com as cores A/B, como dois pratos).
2. **Testes de cada direção:** a 48 px (ícone no ecrã inicial), a 16 px (separador do browser), sobre fundo escuro (app) e claro (site), a preto e branco.
3. **Refinar a direção escolhida** (1-2 rondas).
4. **Exportar:**
   - SVG principal (logótipo completo e símbolo);
   - ícones da app: 192 × 192 e 512 × 512 px, versão "maskable" (com margem de segurança para o Android recortar em círculo ou quadrado), versão monocromática (ícones temáticos do Android);
   - favicon (32 e 16 px) e ícone Apple (180 px);
   - imagem para partilhas (1200 × 630 px), usada quando o link aparece em redes e mensagens.
5. Pôr os ficheiros em `icons/` no repositório.

**Nota:** Space Grotesk tem licença livre (OFL), pode ser usada no logótipo.

**Entregável:** logótipo e todos os ícones no repositório.

**Ponto de decisão:** escolha entre as três direções.

```
PARA O EDGAR
- Escolher uma das 3 direções (ou pedir mistura de duas).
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
   - `mix.mikombo.app` → app no Cloudflare Pages;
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

---

## Estado atual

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
- Fase 2, numa conversa nova: repositório edgarmatsilva/mikombo, teste automático, Cloudflare Pages em mix.mikombo.app, endereço de teste por pedido, registo de erros.
- Em paralelo: fechar a fase 0 (tablet, sessão de 1 hora, chamada com Não incomodar).
```
