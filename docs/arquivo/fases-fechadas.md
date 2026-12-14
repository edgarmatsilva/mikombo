# Mikombo - Fases fechadas

Arquivo. Conteúdo movido sem alterações do `FASES.md` (14/12/2026). Não é preciso ler em cada conversa.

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
