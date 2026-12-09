# Site LuxDomus — www.luxdomus.com.br

Site institucional da LuxDomus, feito em HTML, CSS e JavaScript puros (sem framework e sem etapa de build).
Hospedagem: GitHub Pages. Cada envio para a branch `main` publica o site em 1 a 2 minutos.
Por ser estático, o site pode ir para qualquer outra hospedagem só trocando o apontamento do domínio.

## Estrutura

```
index.html              página única (todas as seções)
assets/css/site.css     estilos (cores e fontes da marca no topo do arquivo)
assets/js/site.js       interações: menu, interruptor da abertura, escopo técnico que abre no celular,
                        animações e o formulário de orçamento (monta a mensagem e abre o WhatsApp)
assets/fonts/           Playfair Display e Mulish (licença SIL Open Font License 1.1)
assets/img/logo/        LD dourado, LD marinho e logotipo LuxDomus (PNG original + WebP leve)
assets/img/obras/       foto da fachada usada na abertura, em WebP (duas larguras)
assets/img/app/         telas reais do painel de automação (tablet e celular), sem nome de cliente
assets/img/og-luxdomus.jpg   imagem de compartilhamento (WhatsApp, Instagram, Facebook)
assets/icons/           favicon e ícones de atalho
politica-de-privacidade.html   política de privacidade (sem cookies, sem rastreamento)
404.html                página de erro (endereço que não existe)
CNAME                   domínio do site no GitHub Pages (www.luxdomus.com.br)
.nojekyll               faz o GitHub Pages servir os arquivos como estão
robots.txt, sitemap.xml, site.webmanifest
```

## Como mudar textos

Os textos ficam todos no `index.html`, separados por comentários (`<!-- ============ Soluções ============ -->` etc.).
O link do WhatsApp usa o número 5548988170682 com mensagem pronta; para trocar, procure por `wa.me` no `index.html`
e por `WHATSAPP` no `assets/js/site.js` (formulário).

## De onde veio cada contato

Cada botão abre o WhatsApp com uma mensagem diferente, para saber de que parte do site veio o contato:

| Mensagem que chega | Onde a pessoa clicou |
| --- | --- |
| "…gostaria de agendar uma visita técnica." | botões principais (topo, menu, botão flutuante, contato, rodapé) |
| "…quero falar sobre a minha casa." | bloco Residências |
| "…quero falar sobre um empreendimento." | bloco Construtoras e condomínios |
| "…quero falar sobre a minha empresa." | bloco Empresas e comércios |
| "…tenho uma dúvida." | Perguntas frequentes |
| "…quero um orçamento." + nome, cidade, obra e serviços | formulário de orçamento |

## Segurança

- O site não usa cookies, scripts de terceiros nem ferramentas de medição.
- As páginas têm uma Content-Security-Policy que só deixa carregar arquivos do próprio site.
  Se um dia entrar Google Analytics, pixel ou outro serviço externo, a política precisa liberar o domínio dele,
  e a página de privacidade precisa ser atualizada antes.

## Ao mudar o CSS ou o JavaScript

O `index.html`, a `politica-de-privacidade.html` e o `404.html` chamam `site.css?v=AAAAMMDD` e `site.js?v=AAAAMMDD`.
Ao mudar um desses arquivos, troque o número pela data do dia (se mudar de novo no mesmo dia, acrescente -2, -3…),
para ninguém ver a página nova com o estilo antigo guardado no navegador.

## Se um dia entrar medição de visitas ou outro formulário

Hoje o site não mede visitas. Para ligar Google Analytics, Pixel da Meta ou um formulário do Tally:

1. **Colar o código da ferramenta.** A Content-Security-Policy bloqueia script escrito direto no HTML, então a parte
   de configuração (o trecho que vem entre `<script>` e `</script>` no código da ferramenta) vai num arquivo próprio,
   por exemplo `assets/js/medicao.js`, chamado com `<script src="assets/js/medicao.js" defer></script>` antes de `</head>`.
   O formulário do Tally entra no lugar do `<form class="quote-card" …>`, na seção `#contato`.
2. **Liberar os domínios da ferramenta na Content-Security-Policy** (a linha `<meta http-equiv="Content-Security-Policy" …>`
   no topo do `index.html`). Para o Google Analytics 4, o guia do Google
   (https://developers.google.com/tag-platform/security/guides/csp) pede:
   - `script-src`: `https://*.googletagmanager.com`
   - `img-src`: `https://*.google-analytics.com https://*.googletagmanager.com`
   - `connect-src`: `https://*.google-analytics.com https://*.analytics.google.com https://*.googletagmanager.com`

   Para o Pixel da Meta e o Tally, use os domínios que a documentação de cada um indicar. Se algo ficar bloqueado,
   o console do navegador mostra exatamente qual endereço faltou.
3. **Atualizar a política de privacidade** (`politica-de-privacidade.html`) antes de publicar, dizendo qual ferramenta
   entrou e para quê.

## Cores da marca (assets/css/site.css)

- Marinho: `#001425` (fundo), `#0b2540` (painéis)
- Dourado: `#b98524` → `#e3a63a` → `#f3d58a` (degradê)
- Creme: `#f9f6f0`
