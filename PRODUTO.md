# Mikombo - Documento de produto

Versão 1.5 · 13 de dezembro de 2026 · Edgar

> **Nome:** Mikombo (decidido a 11/11/2026). Ver secção 9.

---

## 1. Numa frase

O Mikombo é uma mesa de mistura para DJ, mínima, que corre no browser do telemóvel, do tablet ou do computador: dois decks com pitch e nudge (− e +), equalizador de 3 bandas, um crossfader e pré-escuta nos auscultadores. Nada a mais.

**Tagline:** "Two decks and a crossfader."

**Nome:** Mikombo (ver secção 9).

---

## 2. Porque existe

As apps de DJ gratuitas para Android são de três tipos, e nenhum serve:

- **Comerciais** (edjing, Cross DJ, djay, rekordbox): carregadas de funcionalidades, com anúncios, e com o essencial, como a pré-escuta, atrás de subscrição.
- **Livres (FOSS)** (SideDeck, FLUX, Mixxx): feitas por DJs para DJs, complexas. O SideDeck bloqueou no CMF Phone 2 Pro e foi pouco intuitivo.
- **Clones genéricos**: cheios de anúncios ou abandonados.

Não existe uma mesa simples, livre, sem contas e ativa. O Mikombo preenche esse vazio.

---

## 3. Para quem

**Principal:** pessoas que gostam de música e a põem a tocar em jantares, festas em casa, encontros, mas que não são DJs. Querem passar de uma música para a outra sem silêncios nem cortes bruscos.

**Secundário:** quem quer aprender a misturar de ouvido sem comprar um controlador nem fazer um curso.

**Não é para:** DJs que precisam de sync automático, formas de onda, efeitos, quatro decks ou streaming. Para esses existem muitas apps.

---

## 4. Princípios

1. **Faz uma coisa, e fá-la muito bem:** passar de uma música para a outra sem que ninguém na sala note um tropeço.
2. **Nada escondido:** todos os controlos à vista, sem menus, sem gestos secretos, sem painel de definições.
3. **Cada controlo faz uma só coisa.**
4. **Nunca falha a meio de uma festa:** robustez acima de funcionalidades.
5. **Privada:** as músicas nunca saem do aparelho. Sem servidor, contas, estatísticas nem anúncios.
6. **Offline:** depois de instalada, funciona sem internet.
7. **Livre:** código aberto, licença GPL-3.0, grátis para sempre.
8. **Leve:** sem frameworks, sem dependências externas, sem passo de compilação.
9. **Honesta sobre os limites:** as limitações técnicas são o preço assumido da simplicidade. Todas as dificuldades possíveis e reais dos utilizadores estão escritas no site, com o porquê e a solução quando existe (ver 11.1). Melhor alguém saber antes do que desiludir-se numa festa.

**Critério para qualquer ideia nova:** ajuda a fazer uma transição melhor sem acrescentar um controlo? Se não, fica de fora.

---

## 5. Funcionalidades

### 5.1 Controlos (24, todos à vista)

| Controlo | Quantidade | O que faz |
|---|---|---|
| LOAD | 2 (1 por deck) | Abre a lista de músicas e carrega uma no deck. |
| PLAY | 2 | Toca e pausa. Aceso enquanto toca. |
| Barra de progresso | 2 | Toque ou arrasto escolhe o ponto. O salto acontece ao levantar o dedo, com micro-fade (sem estalos). Mostra tempo decorrido e restante. Ajuste fino: durante o arrasto, afastar o dedo da barra abranda o movimento (a mais de 48 px: ×¼; a mais de 120 px: ×1/10); junto ao dedo aparece o tempo com décimas e "FINE". **Ouve-se enquanto se arrasta:** com o dedo a mexer, pedaços de 240 ms sobrepostos a cada 120 ms (som contínuo e reconhecível); com o dedo parado 0,15 s, a música toca normalmente a partir desse ponto até o dedo voltar a mexer ou levantar. Passam pelo EQ, volume, crossfader e pré-escuta do deck (a preparar na pré-escuta, só se ouve nos auscultadores). Pré-audição em mono a 22 kHz (~25 MB por 5 min), disponível 1-3 s depois de carregar; ficheiros acima de 40 MB sem pré-audição. Com o deck a tocar, a música sai de cena durante o arrasto e salta para o ponto ao largar. |
| PITCH | 2 | Fader de velocidade, ±8%, muda também o tom (como um gira-discos). Prende ligeiramente no 0. |
| − e + (nudge) | 4 (2 por deck) | Enquanto carregas, abranda ou acelera: começa em 1% e cresce até 8% em 1 s. Toques rápidos = correções finas; carregar mais = correção grande. Ao largar, volta ao pitch definido em 0,15 s. |
| LOW · MID · HIGH | 6 (3 por deck) | Botões rotativos: para a direita reforça (até +10 dB), para a esquerda corta (até −40 dB, corte total). Prendem no centro. Anel colorido mostra a posição. |
| VOLUME | 2 | Fader de volume do deck, antes do crossfader. |
| CROSSFADER | 1 | Passa de A para B. Curva de potência constante (no meio ouvem-se as duas ao mesmo volume). Prende no centro. |
| CUE | 2 | Envia o deck para os auscultadores, antes do fader de volume. Só funciona com a pré-escuta ligada. |
| SPLIT CUE | 1 | Divide a saída: canal esquerdo = sala (mono), canal direito = auscultadores (mono). Tem de ser ligada antes do CUE, para que um toque por engano nunca mude o som da sala. Se tocares em CUE com ela desligada, o botão pisca com "TURN ON SPLIT CUE FIRST". A mensagem e a etiqueta "SPLIT CUE ON · L room · R headphones" são as mesmas com auscultadores diretos (L e R = ouvidos) ou com cabo divisor (L e R = as duas tomadas: coluna e auscultadores); o browser não consegue saber o que está ligado. O estado fica guardado entre sessões. |

**Master:** botões de volume do próprio aparelho. A saída tem um limitador para nunca distorcer.

### 5.2 Comportamentos invisíveis (sem controlos)

| Comportamento | Porquê |
|---|---|
| **Acerto automático de volume ao carregar.** O Mikombo mede o volume da faixa e ajusta-o, para que dois faders na mesma posição soem ao mesmo nível. | O erro mais comum de quem não é DJ: uma música entra muito mais alta do que a outra. |
| **Saltar o silêncio inicial.** Ao carregar, a faixa fica pronta no primeiro som. | PLAY e a música entra logo, sem buracos na transição. |
| **Aviso de fim.** Nos últimos 30 segundos, o tempo restante e a barra ficam vermelhos; nos últimos 15, o tempo pisca devagar. | Numa festa estás a conversar; o ecrã avisa a tempo, sem sons. |
| **Centro marcado.** Crossfader, knobs e pitch prendem-se no centro, mostram uma marca branca fora do controlo e vibram ao chegar lá (duplo toque curto: 25 ms, pausa de 60 ms, 25 ms). | O dedo tapa o controlo; o centro sente-se e vê-se à volta do dedo. |
| **Ecrã sempre ligado** enquanto algo toca. | O ecrã não apaga a meio da mistura. |
| **Retomar a sessão** ao reabrir: faixas carregadas, posições, faders e EQ. | Fechar a app por engano não estraga a noite. |
| **Batidas de exemplo** na primeira utilização (120 e 124 BPM, geradas pela app). | Dá para experimentar a mesa antes de carregar músicas. |

### 5.3 Biblioteca

- Importar uma seleção de músicas do aparelho uma vez; ficam guardadas no armazenamento da app e disponíveis sempre, mesmo offline.
- Pedido de armazenamento persistente ao browser, para não ser apagado automaticamente.
- Lista com pesquisa por título ou artista. LOAD abre esta lista.
- Remover músicas e ver o espaço ocupado.
- Nome do ficheiro "Artista - Título" é separado automaticamente.
- Formatos: os que o browser toca (MP3, M4A/AAC, OGG, WAV, FLAC na maioria dos browsers modernos).

### 5.4 Robustez

- Não parar com o ecrã bloqueado ou com a app em segundo plano, dentro do que o browser permite.
- Pausar se os auscultadores forem desligados (evita que a pré-escuta passe a tocar na sala).
- Recuperar de chamadas e interrupções do sistema. Durante uma chamada, o Android fica com o som e nenhuma app o pode contrariar; a app avisa ("DECK A PAUSED BY THE PHONE") e a música volta quando a chamada acaba.
- **Dica para o site e para o utilizador:** numa festa, ligar o modo Não incomodar (ou o modo de avião, porque a música está no aparelho). Evita chamadas a parar a música e sons de notificação a sair pelas colunas.
- Avisos do telemóvel num único sítio (topo do ecrã, borda vermelha), só quando há um problema: pausa pelo sistema, som interrompido, bateria a 15% ou menos.
- Sem recarregar por acidente: puxar para baixo, duplo toque e pressão longa não fazem nada; fechar com música a tocar pede confirmação.
- Botões de auscultadores e Bluetooth ignorados, para um toque acidental não parar a sala.
- App instalada em ecrã inteiro no Android (sem barra de notificações nem de navegação); no iPhone, barra de estado transparente sobre o fundo escuro (o iOS não permite escondê-la na vertical).
- Instalação: botão INSTALL visível só enquanto a app não está instalada. No Chrome e derivados instala diretamente (com confirmação do sistema); no Firefox e no iPhone, onde as páginas não podem pedir a instalação, mostra o caminho no menu.
- Gesto "voltar" protegido: o primeiro fica retido com o aviso "SWIPE BACK AGAIN TO CLOSE"; só o segundo, logo a seguir, fecha a app.
- Faixas longas (mais de ~15 min): modo de leitura progressiva, para não esgotar a memória.
- Mensagens de erro claras, em linguagem simples ("This file can't play in this browser").
- Registo interno de erros, que se copia e cola para diagnóstico.

---

## 6. O que o Mikombo não faz (de propósito)

| Não tem | Porquê |
|---|---|
| Formas de onda | Pesadas, causa provável do bloqueio do SideDeck, e desnecessárias para misturar de ouvido. |
| Sync automático, deteção de BPM, beatgrid | Complexos, imperfeitos, e retiram o essencial: aprender a ouvir. |
| Efeitos, loops, samplers | Fora do trabalho principal. |
| Gravação da mistura | Fora do trabalho principal. |
| Automix, fila de músicas | É outro produto (um leitor), não uma mesa. |
| Painel de definições, temas | Tudo o que é configurável fica decidido com valores sensatos. |
| Streaming (YouTube, Spotify, Apple Music, SoundCloud, etc.) | As regras dos serviços proíbem modificar ou misturar o áudio (o Spotify proíbe explicitamente "misturar, remisturar ou sobrepor"); o áudio é protegido; obrigaria a internet, contas e rastreio. Onde existe DJ com streaming, é por acordo comercial entre empresas. |
| Contas, anúncios, estatísticas | Contrário aos princípios. |

**Frase para o site:** "Mikombo mixes files, not streams. That's what lets it work offline, without ads and without anyone watching."

**Fontes legítimas de música:** coleção própria (incluindo CDs copiados), música comprada em download (por exemplo no Bandcamp), música com licença livre (Free Music Archive, faixas descarregáveis no SoundCloud).

---

## 7. Interface

### 7.1 Layout

- **Um só ecrã.** Deck A à esquerda, deck B espelhado à direita, crossfader ao centro em baixo.
- **Por deck, de cima para baixo:** cabeçalho (letra, LOAD, título e artista) → barra de progresso e tempos → painel (pitch com nudge, EQ, volume).
- **Em baixo, ao alcance dos polegares:** PLAY e CUE de cada deck, SPLIT CUE e crossfader.
- **Tablet na horizontal:** layout completo.
- **Telemóvel na horizontal:** mesmo layout, compactado (EQ em linha, nudge ao lado do pitch, tempos ao lado da barra). Se não couber, a página faz scroll em vez de sobrepor controlos.
- **Telemóvel na vertical:** A por cima, B por baixo; em baixo, PLAY/CUE dos dois decks e o crossfader a toda a largura.
- **Tablet na vertical:** o mesmo arranjo do telemóvel na vertical, em tamanho grande (botões rotativos, faders e botões maiores).
- **Instalada (PWA):** ecrã inteiro, sem barras do browser.

### 7.2 Aspeto

- **Só tema escuro.** Razões: uso noturno (não encandeia nem chama a atenção na sala), bateria (ecrãs AMOLED), legibilidade das cores dos controlos. Não haverá tema claro.
- **Cores:**

| Papel | Valor |
|---|---|
| Fundo | `#111214` |
| Painéis | `#1a1c20` |
| Texto | `#f2f2f0` |
| Texto secundário | `#a3a7ad` |
| Deck A | `#5aa9ff` (azul) |
| Deck B | `#ff9f43` (laranja) |

- **Tipos de letra:** Inter (texto), Space Grotesk (letras A/B e logótipo).
- **Alvos de toque:** mínimo 44-48 px.
- **Acessibilidade:** controlos com nome para leitores de ecrã, operáveis por teclado no computador, contraste alto.

### 7.3 Língua

- **Só inglês**, na app e no site. Nenhuma palavra em português na interface.
- Termos de DJ standard: LOAD, PLAY, CUE, PITCH, LOW · MID · HIGH, VOLUME, CROSSFADER, SPLIT CUE.
- Mensagens curtas e diretas (exemplos: "TURN ON SPLIT CUE FIRST", "This file can't play in this browser", "Tap LOAD to choose one").

---

## 8. Técnica

| Área | Escolha |
|---|---|
| Tipo | PWA (aplicação web instalável), ficheiros estáticos |
| Linguagens | HTML, CSS e JavaScript simples |
| Áudio | Web Audio API: elementos de áudio → filtros biquad (graves 250 Hz shelf, médios 1 kHz peaking Q 0,8, agudos 3,5 kHz shelf) → ganho do deck → crossfader → limitador → saída; ramo de pré-escuta antes do fader com limitador próprio |
| Pitch | Velocidade de reprodução sem preservação do tom |
| Armazenamento | IndexedDB ou sistema de ficheiros privado do browser (músicas), localStorage (preferências pequenas) |
| Offline | Service worker com cache dos ficheiros da app |
| Ecrã ligado | Screen Wake Lock API |
| Dependências | Nenhuma. Sem frameworks, sem bibliotecas externas, sem pedidos de rede para fora do próprio endereço |
| Compilação | Nenhuma. O que está no repositório é o que é servido |
| Alojamento | Cloudflare Pages, plano gratuito, ligado ao repositório GitHub |
| Código | GitHub, repositório público |
| Licença | GPL-3.0 |
| Distribuição extra | ZIP nas Releases do GitHub, para correr localmente ou alojar noutro lado |

### 8.1 Compatibilidade

| Plataforma | Estado |
|---|---|
| Android, browsers Chromium (Chrome, Ecosia, Edge, Samsung Internet, Brave) | Alvo principal. Testado no CMF Phone 2 Pro (Ecosia). |
| Android, Firefox | Alvo principal. A testar. |
| Tablet Lenovo (Android 16) | Alvo principal. A testar. |
| Computador (Chrome, Edge, Firefox) | Funciona; Firefox no Linux não oferece instalação, mas abre offline pelo endereço. |
| iPhone/iPad (Safari) | Só se e quando a app for aberta ao público. Particularidades de áudio a resolver. |

### 8.2 Pré-escuta: hardware

A app tem uma só saída estéreo. Com SPLIT CUE ligado: canal esquerdo = sala (mono), canal direito = pré-escuta (mono).

| Montagem | O que acontece |
|---|---|
| Só auscultadores com fio | Ouvido esquerdo = sala, direito = pré-escuta. Bom para treinar sozinho. |
| **Festa (recomendado):** coluna por cabo na entrada AUX + **"DJ splitter cable"** / **"mono splitter cable"** (uma ficha 3,5 mm, duas tomadas; ex.: Traktor DJ Cable da Native Instruments) | Cada tomada recebe um canal em mono nos dois lados: a coluna toca só a mistura; os auscultadores só a música em preparação, **nos dois ouvidos**. Se ficar trocado, trocar as fichas. |
| Alternativa: cabo "stereo breakout" 3,5 mm TRS → 2× TS (ex.: Hosa YMM-152) | Funciona, mas cada saída fica só num lado: auscultadores num ouvido, coluna num lado (um adaptador mono→estéreo resolve). |
| Divisor de auscultadores comum ("para partilhar música") | **Não serve:** manda os dois canais para as duas saídas; a sala ouviria a pré-escuta. |
| Coluna por Bluetooth | Toca bem, com ~0,15-0,3 s de atraso (ouve-se cada gesto um instante depois; o encaixe entre as duas músicas mantém-se). **Sem pré-escuta:** a coluna recebe os dois canais e o Android só manda som para um sítio de cada vez. |
| Várias colunas | Só se forem da mesma marca e se ligarem entre si (ex.: JBL PartyBoost); o telemóvel vê uma só. |

No telemóvel, o cabo pode precisar de um adaptador USB-C → 3,5 mm **com DAC**.

**Como reconhecer o cabo certo numa loja online** (os vendedores misturam os nomes): tomadas de **cores diferentes** (preta/vermelha ou branca/vermelha) ou marcadas **L e R**; palavras "breakout", "mono", "TS", "estéreo para 2 mono". O errado tem **duas tomadas iguais** e fala em "headphone splitter" ou "partilhar". Exemplo testado na pesquisa: Hosa YMM-261 (preta = esquerda = coluna; vermelha = direita = auscultadores).

## 9. Marca

| Elemento | Definição |
|---|---|
| Nome | **Mikombo.** Lê-se mi-KOM-bo, igual em PT e EN. Esconde *mi combo* ("o meu conjunto" em espanhol; combo é banda na cumbia e no jazz, e par de músicas que liga bem no mundo DJ); o "k" vem do kuduro (Angola, onde o Edgar nasceu). No site: o Edgar escolheria cumbia, semba e kuduro para qualquer festa. Verificado a 11/11/2026: nenhuma marca no TMview (inclui INPI), nenhuma app no Google Play nem no F-Droid, nenhum artista; mikombo.app livre; @mikombo ocupado no Instagram (conta sem atividade visível). |
| Logótipo | Aprovado a 13 dez. e exportado (pastas `icons/` e `brand/`): dois anéis sobrepostos, azul (A) e laranja (B), com ponto ao centro, como dois discos; a palavra "mikombo" em Space Grotesk 700 com os dois "o" desenhados como esses anéis. Sem ponto nos tamanhos pequenos. |
| Tom | Direto, humano, simples. Sem jargão técnico, sem infantilidade. |
| Língua | Inglês: app, site, README e código. |

---

## 10. Endereços

| O quê | Onde |
|---|---|
| App (PWA) | `mix.mikombo.app` (Cloudflare Pages; endereço técnico `mikombo.pages.dev`) |
| Site | `mikombo.app` (Carrd) |
| Código | `github.com/edgarmatsilva/mikombo` |
| Domínio | `mikombo.app`, na Cloudflare Registrar (~8 USD no 1.º ano, ~14 USD/ano depois). `.app` obriga a HTTPS, que a PWA já exige. |
| Redes | Instagram: @mikombo ocupado; usar @mikombo.app ou @mikomboapp. Mastodon: a verificar. |

**Atenção:** o browser guarda a biblioteca de músicas por endereço. Mudar a app de endereço obriga a importar as músicas outra vez. Por isso convém fixar o endereço definitivo cedo (ver fase 2).

---

## 11. Site

- **Ferramenta:** Carrd (conta Pro Plus existente).
- **Língua:** inglês.
- **Direção visual:** inspirada no Vegga, sem o copiar e sem chocar com a app. Papel claro, faixas pretas com etiquetas em Space Mono, títulos em Space Grotesk pesado e em maiúsculas, as cores A e B no lugar do lima e do vermelho, botões com cantos arredondados (como os da app), em vez de sombras duras. A mesa aparece numa faixa escura, como ponte para a app.
- **Estrutura:**
  1. Topo: o logótipo (ícone e palavra, versão horizontal) e "SAY MI-KOM-BO".
  2. Título: "Mix music from A to B." com os realces A e B.
  3. Público ("For dinners and house parties. For people who love music but aren't DJs."), subtítulo ("for your own music files. On your phone, tablet or computer.") e botões: OPEN THE MIXER · INSTALL · NO APP STORE.
  4. A mesa (captura de ecrã real).
  5. Os controlos: linhas numeradas com contador, que abrem e fecham.
  6. O resto: porquê Mikombo, como instalar, numa festa, colunas e auscultadores, que browser, o que não faz e porquê (11.1), controlador (só se a fase 9 o validar), privacidade, código aberto (GPL-3.0-or-later; nome e logótipo fora da licença).
  7. "Something broken?" com botão para reportar.
  8. Rodapé assinado.
- **Técnica:** elementos nativos do Carrd, mais um embed HTML/CSS para as linhas que abrem e fecham (elemento nativo `details`, sem JavaScript, sem widgets de terceiros). Alternativa sem embed: explicações sempre abertas.

### 11.1 Limites conhecidos (no site: "WHAT IT CAN'T DO, AND WHY")

O Mikombo assume limitações técnicas como preço da simplicidade. Cada limitação possível e real fica escrita no site, com o porquê e a solução quando existe. Lista atual (a rever na fase 11 e sempre que surgir uma nova):

| Limite | Porquê | Solução, se existir |
|---|---|---|
| Só ficheiros de música próprios; sem Spotify, YouTube ou outro streaming | A música dos serviços de streaming é protegida (DRM) e não pode ser misturada por uma app web | Usar ficheiros comprados (por exemplo, Bandcamp) ou digitalizados |
| iPhone e iPad funcionam pior | No iPhone todos os browsers usam o motor do Safari: pré-escuta menos fiável, sem ecrã inteiro, som que pára mais facilmente em segundo plano, armazenamento que pode ser apagado ao fim de semanas sem uso | Android ou computador |
| Controlador só em Chrome e derivados | Firefox para Android e Safari não suportam MIDI; Firefox no computador exige um complemento | Chrome, Edge, Ecosia, Samsung Internet |
| Pré-escuta exige um cabo próprio; colunas Bluetooth sem pré-escuta | O telemóvel tem uma só saída de som: a app divide-a em esquerda (sala) e direita (auscultadores) | Cabo "stereo breakout"; coluna por cabo |
| Sets só no Chrome e derivados | Ler uma pasta inteira é uma função que só esses browsers têm | Nos outros, carregar as músicas uma a uma |
| Sem sync, BPM nem formas de onda | De propósito: menos controlos, menos para aprender | Acertar o ritmo de ouvido, ou transições por fade |
| Chamadas param a música | O Android não deixa tocar música por cima de uma chamada | Modo de avião ou Não incomodar durante a festa |
| Telemóveis fracos podem fechar a app | Pouca memória: o Android fecha apps para a libertar | Menos músicas carregadas ao mesmo tempo; reportar com o ecrã de erros |
| Funciona offline só depois de aberta uma vez com internet | A app guarda-se no aparelho na primeira visita | Instalar em casa, antes da festa |
| Projeto de uma pessoa, sem prazos | Feito e mantido por um autor, nos tempos livres | Reportar pelo GitHub; as correções chegam quando houver tempo |

---

## 12. Divulgação (opcional, zero custo)

Por ordem de impacto: vídeo de 20-30 s do ecrã → README claro e etiquetas no GitHub → Show HN → AlternativeTo (alternativa a djay, edjing, Cross DJ) → Mastodon (#FOSS #DJ #WebAudio #SmallWeb) → Reddit (r/Beatmatch, r/opensource) → texto no blog linho → listas "awesome" no GitHub. Espalhado por duas a três semanas.

Evitar: Product Hunt, redes de algoritmo, publicar tudo no mesmo dia.

---

## 13. Decisões tomadas

| Data | Decisão |
|---|---|
| 10/11/2026 | App web (PWA) em vez de app Android nativa: metade do trabalho, sem risco de motor de áudio, um só código para todos os aparelhos. |
| 10/11/2026 | Versão mínima com controlos à vista e uma função cada. |
| 10/11/2026 | Pré-escuta incluída (fundamental). |
| 11/11/2026 | Pré-escuta tem de ser ligada antes do CUE. |
| 11/11/2026 | Nome provisório: Fadek. |
| 11/11/2026 | Código público, GPL-3.0, GitHub + Cloudflare Pages, site em Carrd. |
| 11/11/2026 | App e site só em inglês. |
| 11/11/2026 | Só tema escuro. |
| 11/11/2026 | Sem streaming de qualquer serviço. |
| 11/11/2026 | Acrescentar: acerto automático de volume, saltar silêncio inicial, aviso de fim, robustez. |
| 11/11/2026 | Site: direção inspirada no Vegga, adaptada à app. |
| 11/11/2026 | Tablet com modo vertical, além do horizontal. |
| 11/11/2026 | Nome Fadek abandonado: já em uso por um DJ ativo. |
| 11/11/2026 | Rejeitados: Baremix (@ ocupado), Tablemix (empresa portuguesa homónima), Simplemix e Minimix (descritivos), Phonemix (lê-se "phoneme"), Mixoka (x lê-se ch em PT), Kizo (rapper), Kaombo (projeto petrolífero em Angola), Dekamba (soa a dicamba, herbicida), Dekombo ("combo" lê-se menu). |
| 11/11/2026 | **Nome: Mikombo.** Domínio mikombo.app; app em mix.mikombo.app, site em mikombo.app. |
| 11/11/2026 | Puxar-para-recarregar desativado (evita recarregar por acidente a meio de uma festa). |
| 15/11/2026 | Logótipo: direção 03 "Palavra e anéis", ícone A (anéis sobrepostos com ponto) + palavra 2 ("o" desenhados como anéis); sem ponto nos tamanhos pequenos. |
| 21/11/2026 | Limpeza do código (versão 21): repetições juntas e estilos mortos removidos, sem mudança visível nem de comportamento, confirmada por teste automático em 5 tamanhos de ecrã. |
| 13/12/2026 | Logótipo aprovado e exportado, depois de afastar os anéis (centros em x 70 e 122 num ícone de 192) para os pontos não tocarem no outro disco. Letras convertidas em contornos (sem depender da fonte). |
| 14/12/2026 | Domínio mikombo.app comprado no Cloudflare Registrar. |
| 14/12/2026 | **Sets e géneros: "a pasta é a pen" (A + C).** Cada set é uma pasta (telemóvel, computador ou pen USB); o Mikombo lê artista, título e género das etiquetas dos ficheiros e filtra por género; editar só no ficheiro, com uma app de etiquetas (Ear Tag no computador, Musicolet no telemóvel). O carregamento uma a uma fica sempre ("OTHER FILE…", browsers sem suporte, teste falhado). Sem biblioteca com cópias no browser; fica como evolução possível, sem perda, se o uso real a pedir. |
| 14/12/2026 | Site diz o público logo a seguir ao título ("For dinners and house parties. For people who love music but aren't DJs."), e o limite das funções ausentes acaba em "Not made for club sets." |
| 14/12/2026 | SoundCloud fica fora do Mikombo: o leitor oficial só deixa tocar, saltar e mudar o volume (sem pré-escuta, EQ nem pitch), a API exige assinatura paga e servidor e as regras proíbem captar o som; e contrariaria os princípios Offline e Privada. O site não muda. |
| 14/12/2026 | Projetos FOSS semelhantes (Vibes, WebMixer, Mixxx) ficam como referências nas fases 4, 5 e 9, não como código copiado; o que for aproveitado leva a nota de autoria em `THIRD-PARTY.md`. |
| 14/12/2026 | Princípio 9, honesta sobre os limites: todas as dificuldades possíveis e reais dos utilizadores ficam escritas no site, com o porquê e a solução quando existe (secção 11.1). As limitações são o preço assumido da simplicidade. |
| 14/12/2026 | Biblioteca: na ronda de passagem da fase 5, decidir entre cópias no browser e referência aos ficheiros originais, com um teste no CMF; e avisar no site e na app onde vivem as músicas. |
| 14/12/2026 | Fase 2 espera pelo domínio: a app nasce já em mix.mikombo.app, sem passar por mikombo.pages.dev. |
| 14/12/2026 | Licença na forma "GPL-3.0 or later" (recomendação da FSF; compatível com versões futuras da GPL). Sem registo nem autorização de ninguém: basta o ficheiro LICENSE e a nota no README. |
| 13/12/2026 | Licença: mantém-se GPL-3.0 (não MIT). Quem distribuir uma versão alterada tem de a publicar com o código aberto; assim uma cópia com anúncios ou rastreio não fica escondida, e as melhorias de outros voltam a ser abertas. O nome e o logótipo Mikombo ficam fora da licença do código (dito no README). |
| 13/12/2026 | **Método: o do Fokard em versão leve.** Blocos PARA O EDGAR e DECISÃO novos; `CLAUDE.md` curto e `PRODUTO.md` como documento único lido em cada sessão; cada mudança passa por teste automático e endereço de teste antes do "Merge" do Edgar; registo de erros antecipado para a fase 2. Fica de fora o peso que cansou no Fokard: especificação exaustiva, mockups de tudo, calendário rígido. |

---

## 14. Questões em aberto

- Comprar mikombo.app.
- Nome nas redes (@mikombo ocupado no Instagram).
- Significado de "mikombo" em suaíli (provavelmente banal; confirmar com um falante, se possível).
- Modelo exato do tablet Lenovo.
- Abrir ao público: decisão no fim da fase 9.
