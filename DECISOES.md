# Mikombo - Decisões tomadas

Registo de todas as decisões (antes secção 13 do `PRODUTO.md`). Decisão registada não se reabre sem o Edgar pedir. Não é preciso ler inteiro: procurar o tema.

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
| 14/12/2026 | **Ronda de passagem da fase 2.** O repositório já existe (com `LICENSE`, `icons/`, `brand/` e o protótipo v21); falta o README. O teste automático de 21/11 não estava guardado e é refeito no repositório, com Playwright a correr só no GitHub Actions (ferramenta de teste, nunca entra na app nem é dependência dela). As letras do Google Fonts ficam até à fase 4, como previsto. O `strings.js` fica para a fase 8: a separação em ficheiros só move código. |
| 14/12/2026 | Antes de ligar o alojamento, decidir entre Cloudflare Pages e Cloudflare Workers (escolha adiada para a fase 2). |
| 14/12/2026 | Ficheiros do teste automático, incluindo o áudio: gerados pelo próprio teste (tons e silêncios sintetizados) ou CC0. Nunca música com direitos, porque o repositório é público. |
| 14/12/2026 | Documentação otimizada para gastar pouco contexto: `CLAUDE.md` com menos de ~80 linhas (regras, mapa dos ficheiros, fase atual, o que ler); `FASES.md` com a fase atual no topo e as fases fechadas em `docs/arquivo/`; decisões neste ficheiro (`DECISOES.md`), fora do `PRODUTO.md`. |
| 14/12/2026 | Passos para o Edgar: numerados, ao nível do que fazer e onde, sem detalhar ações básicas no GitHub, no Claude e no Cloudflare; detalhe só para configurações novas ou pouco evidentes. Substitui a regra "tudo com indicações claras e passo a passo" do mesmo dia. |
| 14/12/2026 | **Alojamento: Cloudflare Workers** com ficheiros estáticos, em vez do Pages: é o caminho que o Cloudflare recomenda para projetos novos, o `.assetsignore` deixa documentos e testes fora do site, e o custo é um ficheiro de configuração (`wrangler.jsonc`). O Workers Builds comenta o endereço de pré-visualização em cada pedido, com as builds de ramos fora de produção ativadas. |
| 14/12/2026 | **Teste automático: comparação com uma versão de referência**, sem imagens guardadas. Em cada pedido, os mesmos gestos (pitch, nudge, volume, EQ, crossfader, teclado, CUE sem e com SPLIT CUE, barra em modo fino, PLAY, ficheiros sintetizados para o nível e o silêncio, ficheiro estragado) correm na referência (`tests/REFERENCE`, hoje a v21) e na versão do pedido, em 5 tamanhos de ecrã. Compara-se o ecrã (tolerância de 8/255 por canal, só para o ruído de suavização das bordas), o DOM, o grafo de áudio (nós, ligações, último valor pedido a cada parâmetro) e os leitores. O teste bloqueia as letras externas e qualquer rede. Uma mudança visível de propósito atualiza `tests/REFERENCE` no mesmo pedido, dito na descrição. |
| 14/12/2026 | **Avançar a referência do teste** (mudança de propósito na app): lista prévia na descrição do pedido (pontos de controlo, o quê, porquê); primeiro commit com a mudança e a referência intacta (o teste falha e mostra as diferenças); segundo commit com a nova referência só depois do OK do Edgar; descrição autossuficiente, porque os artefactos do Actions expiram, com o resultado ("referência aprovada em DD/MM"); o guião e a tolerância não se afrouxam para fazer passar. Regra completa no `CLAUDE.md`. |
| 14/12/2026 | **Separação do protótipo:** `style.css` e três scripts clássicos (`audio.js`, `controls.js`, `app.js`), cortados nos limites das secções e pela ordem original, a partilhar os nomes de topo. Não módulos ES, porque estes não correm a partir de uma cópia local (`file://`), que o ZIP das Releases precisa. Três scripts em vez de dois para cada ficheiro ficar abaixo de ~400 linhas. |
| 14/12/2026 | Vibração do centro: o primeiro arrasto depois de abrir não vibra (confirmado pelo Edgar no CMF). É uma regra do browser (vibrar só depois de um toque completo), não um erro; fica como limite conhecido na secção 11.1 do `PRODUTO.md`, sem mudança no código. |
| 14/12/2026 | **Cabeçalho do claude.ai retirado** do `index.html`. As regras dele que tinham efeito passam para o `style.css`: margens a zero, texto a 14 px, afastamento do entalhe e da barra de gestos (área segura), `hidden` que esconde sempre. As que já não tinham efeito (tema claro, fundo branco, imagens, meta do claude.ai) saem. O `index.html` ganha `<head>` próprio e `lang="en"`. |
| 14/12/2026 | Vibração do centro e Não incomodar: no CMF, com Não incomodar ligado, nenhuma página vibra (oficial e pedido 5 testados lado a lado). Fica como limite conhecido na secção 11.1 do `PRODUTO.md`, com a marca branca e o modo de avião como alternativa; sem mudança no código. |
