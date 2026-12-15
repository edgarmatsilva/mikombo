# Mikombo - instruções para o Claude

Mesa de mistura para DJ, mínima, que corre no browser (PWA de ficheiros estáticos). Código e textos da app em inglês; documentação em português.

**Fase atual: 4 - App instalável (PWA).** Começa pela ronda de passagem. Plano e estado na secção "Fase atual", no topo do `FASES.md`.

## O que ler (pouco contexto)

1. Este ficheiro, inteiro.
2. `FASES.md`: só a secção "Fase atual". O resto só na ronda de passagem ou se a tarefa o pedir.
3. `PRODUTO.md`: só a secção que a tarefa pede (mapa abaixo).
4. `DECISOES.md`: procurar o tema antes de propor algo; não ler inteiro.
5. `docs/arquivo/`: fases fechadas (0 a 3); só com motivo.

Secções do `PRODUTO.md`: 1 frase · 2 porque existe · 3 para quem · 4 princípios e critério · 5 funcionalidades (5.1 controlos, 5.2 invisíveis, 5.3 biblioteca, 5.4 robustez) · 6 o que não faz · 7 interface (7.1 layout, 7.2 cores e letras, 7.3 língua) · 8 técnica (8.1 compatibilidade, 8.2 pré-escuta) · 9 marca · 10 endereços · 11 site (11.1 limites) · 12 divulgação · 14 questões em aberto.

## Mapa dos ficheiros

| Ficheiro | O que é |
|---|---|
| `index.html` | Estrutura da página (do protótipo v21). |
| `log.js`, `style.css`, `audio.js`, `controls.js`, `app.js` | Registo de erros (só no aparelho; abre pelo aviso ou por `#log`); aspeto; som (decks, grafo, silêncio, nível); controlos (desenho, faders, knobs, barra, nudge); ligação de tudo, robustez e demos. Scripts clássicos, carregados por esta ordem, partilham os nomes de topo (não módulos, para correr de uma cópia local). |
| `strings.js`, `library.js`, `sw.js`, `manifest.webmanifest` | Fases 8, 5 e 4. |
| `icons/`, `brand/` | Ícones da app e logótipo (uso em `brand/README.md`). |
| `README.md`, `LICENSE` | Apresentação (inglês) e GPL-3.0 (o README diz "or later"). |
| `PRODUTO.md`, `FASES.md`, `DECISOES.md` | Produto, fases, decisões. |
| `tests/`, `.github/workflows/test.yml` | Teste de comparação (Playwright, só no GitHub e em desenvolvimento): os mesmos gestos na versão de referência (`tests/REFERENCE`, um commit) e na atual, em 5 tamanhos; compara ecrã, DOM, grafo de áudio e leitores. Correr: `cd tests && npm ci && npm test`; `npm run self` confirma que o teste é estável; `--ref <commit>` compara com outro commit (diagnóstico). |
| `wrangler.jsonc`, `.assetsignore` | Cloudflare Workers: configuração e ficheiros que ficam fora do site (documentos, testes, `brand/`). |

## Regras invioláveis

- Na app: sem dependências, frameworks, passo de compilação, pedidos de rede externos nem estatísticas. Exceção temporária: Google Fonts no protótipo, sai na fase 4. As ferramentas de teste correm só no GitHub Actions e nunca entram na app.
- Ficheiros pequenos e legíveis, até ~400 linhas.
- Textos da interface em inglês, todos num só ficheiro (`strings.js`, a partir da fase 8).
- Critério para controlos novos: "ajuda a fazer uma transição melhor sem acrescentar um controlo?" Se não, fica de fora.
- Nada chega à versão oficial sem passar no teste automático e sem o "Merge" do Edgar.
- Ficheiros do teste (áudio incluído): gerados pelo próprio teste ou CC0; nunca música com direitos (repositório público).

## Como trabalhar

- Uma mudança pequena e testável por pedido (pull request), com mensagem clara; testada no aparelho antes da seguinte. Uma decisão de cada vez.
- Uma conversa por fase. A memória vive no repositório, não na conversa. Cada facto num só sítio.
- Decisões registadas em `DECISOES.md` não se reabrem sem o Edgar pedir. Decisões novas entram lá (data e decisão).
- Ronda de passagem no início de cada fase, sem código: "o que no plano desta fase já não faz sentido, depois do que o uso ensinou?" O resultado entra na secção da fase e em `DECISOES.md` antes de começar.
- Diagnóstico com dados: primeiro o registo de erros da app, depois a correção.
- Peso leve: o protótipo é a especificação; mockups só para ecrãs novos; não se especifica o que o uso ainda não pediu. Depois do uso real, o que não foi usado sai.
- Se uma ronda falhar duas vezes seguidas na mesma coisa, pára-se e revê-se a abordagem.
- **Passos para o Edgar (regra de 14/12/2026):** o que o Edgar tiver de fazer vem em passos numerados, ao nível do que fazer e onde. Ele sabe usar o GitHub, o Claude e o Cloudflare: não detalhar ações básicas. Detalhar só configurações novas ou pouco evidentes. Se tiver uma dúvida específica, ele pergunta.

## Mudança de propósito na app: avançar a referência do teste

1. A descrição do pedido diz antes, para cada ponto de controlo que vai mudar: o quê (ecrã, DOM, áudio, leitores) e porquê.
2. Primeiro commit: a mudança, com `tests/REFERENCE` intacto. O teste falha e mostra as diferenças; qualquer diferença fora da lista é um erro, corrigido antes de pedir o OK.
3. Segundo commit, só depois do OK do Edgar: `tests/REFERENCE` passa a apontar para o primeiro commit.
4. A descrição fica autossuficiente (os artefactos do Actions expiram): a lista, o porquê e o resultado ("referência aprovada em DD/MM").
5. Nunca se apagam pontos de controlo nem se afrouxa a tolerância para fazer passar; gestos novos entram no fim do guião. Pedidos que não devem mudar a app nunca tocam na referência.

## Blocos de fim de ronda

Terminar sempre com este bloco (uma só ação de cada vez):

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
