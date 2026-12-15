# Mikombo - Fases fechadas

Arquivo. Conteúdo movido sem alterações do `FASES.md` (fases 1 e 3 a 14/12/2026; fases 0 e 2 a 15/12/2026, com uma linha de estado no topo). Não é preciso ler em cada conversa.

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

## Fase 0 - Validar o protótipo

**Estado (15 dez.): fechada.** Feito: CMF no Ecosia e no Firefox, pré-escuta com auscultadores. O que faltava (tablet nas duas orientações, sessão de 1 hora, chamada com Não incomodar) passou para a ronda de passagem da fase 4 (decisão de 15/12/2026).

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

## Fase 2 - Repositório e endereço

**Estado (15 dez.): fechada.** Pedidos 1 a 6 feitos e no `main`; pedido 7 feito no CMF (`mix.mikombo.app`, 15/12, sem problemas). O teste no tablet passou para a ronda de passagem da fase 4 (decisão de 15/12/2026).

**Ronda de passagem (14/12/2026):** o passo 1 já está feito (falta só o README); o teste de 21/11 não estava guardado e é refeito (Playwright, só no GitHub Actions); os ficheiros de áudio do teste são gerados pelo próprio teste ou CC0, nunca música com direitos; o Google Fonts fica até à fase 4; o `strings.js` fica para a fase 8; Pages ou Workers decide-se antes de ligar o alojamento. Ver `DECISOES.md`.

**Plano confirmado (14/12/2026), um pedido (pull request) por passo, cada um só depois do "Merge" do anterior:**
1. Documentação: `CLAUDE.md`, regra dos passos, README, reorganização para gastar pouco contexto. *(feito, 14/12)*
2. ~~DECISÃO Cloudflare Pages ou Workers~~ (decidido: Workers, 14/12); `wrangler.jsonc` e `.assetsignore`; ligar o repositório com builds de pré-visualização e `mix.mikombo.app`. *(feito, 14/12)*
3. Teste automático no GitHub Actions, que compara tudo com a v21, e regra que bloqueia o "Merge" enquanto falha. *(feito, 14/12)*
4. Separar o protótipo em `index.html`, `style.css`, `audio.js`, `controls.js`, `app.js` (até ~400 linhas cada), sem mudar nada. *(feito, 14/12)*
5. Tirar o cabeçalho que o claude.ai acrescentou ao `index.html`, num pedido à parte. *(feito, 15/12)*
6. Registo de erros: aviso que se toca (sem tapar controlos) e endereço `#log`; ecrã com COPY e CLOSE; só no aparelho. *(feito, 15/12)*
7. Teste no CMF e no tablet, em `mix.mikombo.app`. *(CMF feito, 15/12; o tablet passou para a ronda de passagem da fase 4)*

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
