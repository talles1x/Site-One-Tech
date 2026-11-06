# One Tech Films · Site

Site da One Tech Films, produtora audiovisual e agência criativa. Feito para o link da bio do Instagram e para crescer em buscas orgânicas.

HTML, CSS e JavaScript puros: **sem build e sem dependências**.

🔗 **No ar:** https://site-one-tech.vercel.app/

Espelho no GitHub Pages: https://talles1x.github.io/Site-One-Tech/

## Rodar localmente

Abrir o `index.html` direto no navegador já funciona. Para testar como no servidor (caminhos, vídeo, cache), use qualquer servidor estático na raiz do projeto:

```bash
npx serve .            # ou: python -m http.server 8000
```

## Publicar

O site é publicado pela **Vercel** em https://site-one-tech.vercel.app/, ligada a este repositório: qualquer `git push` na `main` gera um novo deploy automaticamente, em poucos segundos. Não há build: a Vercel serve os arquivos como estão.

O GitHub Pages também publica a `main` em https://talles1x.github.io/Site-One-Tech/.

## Seções da página

1. **Topo:** chamada principal, visor de câmera com vídeo e provas reais (views, frentes de serviço).
2. **Serviços:** 6 frentes, cada uma abre o WhatsApp com mensagem própria.
3. **Trabalhos:** os 4 primeiros projetos em destaque na grade e os demais no carrossel "Mais trabalhos", com botões "Quero um projeto assim" (WhatsApp) e "Ver no Instagram".
4. **Sobre:** manifesto, quem somos, história (se preenchida) e diferenciais.
5. **Galeria** e **Depoimentos:** aparecem só quando houver conteúdo real.
6. **Processo:** etapas do roteiro à postagem.
7. **Contato:** formulário que monta a mensagem e abre o WhatsApp, com dicas por serviço marcado.

## Estrutura

```
Site-One-Tech/
├── index.html            # estrutura semântica da página, seção por seção
├── 404.html              # página de erro com a identidade da marca
├── robots.txt            # regras para buscadores
├── sitemap.xml           # mapa do site
├── site.webmanifest      # ícones e cores para "adicionar à tela inicial"
└── assets/
    ├── css/
    │   ├── base.css        # tokens da marca, reset, acessibilidade, animações de entrada
    │   ├── components.css  # intro, nav, menu mobile, botões, formulário, lightbox, cursor
    │   └── sections.css    # cada seção na ordem da página, com o próprio responsivo
    ├── js/
    │   ├── inicio.js       # roda antes da pintura: classe .js e intro 1x por sessão
    │   ├── config.js       # ✏️ CONTEÚDO EDITÁVEL: contatos, serviços, trabalhos, galeria, depoimentos
    │   ├── utils.js        # helpers ($, $$, esc, picture, ícones)
    │   ├── render.js       # monta o conteúdo a partir do config.js
    │   └── main.js         # interações (uma função por recurso)
    ├── img/                # imagens em .jpg + .webp (mesmo nome), favicon, og-image, textura
    └── video/
```

O `inicio.js` roda primeiro, sem `defer`. Os demais usam `defer` e rodam nesta ordem: `config` → `utils` → `render` → `main`.

## Editar o conteúdo

Quase tudo fica em **`assets/js/config.js`**:

| Campo | O que é |
| --- | --- |
| `CONFIG.whatsapp` | 55 + DDD + número, só números |
| `CONFIG.instagram` | @ sem o arroba |
| `CONFIG.email` / `CONFIG.cidade` | vazio = não aparece |
| `CONFIG.historia` | parágrafos de "Como tudo começou" (vazio = não aparece) |
| `SERVICOS` | título, descrição, entregas; `msg` (WhatsApp ao tocar no serviço), `dica` (aparece no formulário ao marcar o serviço) e `frase` (entra na mensagem gerada pelo formulário) |
| `SERVICO_INDECISO` | a opção "Ainda não sei" do formulário, com `dica` e `frase` próprias |
| `TRABALHOS` | portfólio: os 4 primeiros vão para a grade e do 5º em diante para o carrossel; `msg` = mensagem do botão "Quero um projeto assim"; `instagram` = link do post (botão "Ver no Instagram"); `destaque` só com números comprovados |
| `GALERIA` | fotos extras (vazia = seção oculta) |
| `DEPOIMENTOS` | só depoimentos reais e autorizados (vazio = seção oculta) |

> **Regra do conteúdo:** só publique clientes, números e depoimentos reais.

## Imagens

Cada imagem tem duas versões com o mesmo nome: `.jpg` (compatibilidade) e `.webp` (mais leve). No `config.js`, informe o caminho **sem extensão** e o tamanho real (`w`, `h`), o que evita "pulos" de layout durante o carregamento.

## Domínio

URLs absolutas (canonical, Open Graph, sitemap, robots, dados estruturados) apontam para `https://talles1x.github.io/Site-One-Tech/`. Ao usar um domínio próprio, troque esse endereço no `index.html`, `sitemap.xml`, `robots.txt` e nos links do `404.html`.

## Qualidade

- Acessibilidade: navegação por teclado com foco visível, link "pular para o conteúdo", menu com Esc e `inert`, contraste AA e respeito a `prefers-reduced-motion`.
- Performance: imagens WebP com dimensões, lazy loading, vídeo pausado fora da tela, intro só uma vez por sessão e nenhuma dependência externa além das fontes.
- SEO: title e description, canonical, Open Graph 1200×630, dados estruturados (Organization), sitemap e robots.
- Segurança: ver a seção abaixo.
- Lighthouse (desktop): Performance 97 · Acessibilidade 96 · Boas práticas 100 · SEO 100.

## Segurança

O site é estático: não tem login, banco de dados nem servidor próprio, e o formulário não envia dados para lugar nenhum (só monta a mensagem e abre o WhatsApp). Mesmo assim, ele tem o básico:

- **Content Security Policy** (`<meta>` no `index.html` e no `404.html`): o navegador só carrega scripts, imagens e vídeos do próprio site, e fontes do Google Fonts. Não há script inline (o de início fica em `assets/js/inicio.js`), então código injetado não roda.
- **Nada de texto vira código:** todo conteúdo do `config.js` passa por `esc()` antes de entrar no HTML, e os links passam por `urlSegura()`, que só aceita `https://` ou caminhos do próprio site (bloqueia `javascript:` e `data:`).
- **Links externos** abrem com `rel="noopener"`, e a janela do WhatsApp é aberta sem acesso à página de origem.
- **Referrer Policy** `strict-origin-when-cross-origin`: sites externos só veem o domínio de onde o visitante veio, não a URL completa.
- **Campos do formulário** com limite de tamanho e mensagem codificada na URL do WhatsApp.
- **Sem segredos no repositório:** nenhuma chave ou senha. O número de WhatsApp e o @ do Instagram são públicos por natureza.

**Ao adicionar scripts de terceiros** (Google Analytics, Meta Pixel etc.), inclua o domínio deles na CSP do `index.html`, senão o navegador bloqueia.

**Limitação do GitHub Pages:** ele não permite configurar cabeçalhos HTTP, então proteções que só funcionam como cabeçalho (`X-Frame-Options`, `frame-ancestors`, HSTS próprio) ficam de fora. Na Vercel, dá para adicioná-las como cabeçalhos em um arquivo `vercel.json`. Deixe também marcada a opção **Enforce HTTPS** em *Settings → Pages*.

## Pendências de conteúdo

- [ ] Escrever a história da agência em `CONFIG.historia`.
- [ ] Adicionar depoimentos reais e autorizados em `DEPOIMENTOS`.
- [ ] Preencher `CONFIG.cidade`, se quiser exibi-la.
- [ ] Se usar domínio próprio, atualizar as URLs (ver **Domínio**).
