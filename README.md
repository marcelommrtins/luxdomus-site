# Site LuxDomus — www.luxdomus.com.br

Site institucional da LuxDomus, feito em HTML, CSS e JavaScript puros (sem framework e sem etapa de build).
Hospedagem: GitHub Pages. Cada envio para a branch `main` publica o site em 1 a 2 minutos.
Por ser estático, o site pode ir para qualquer outra hospedagem só trocando o apontamento do domínio.

## Estrutura

```
index.html              página única (todas as seções)
assets/css/site.css     estilos (cores e fontes da marca no topo do arquivo)
assets/js/site.js       interações: menu, interruptor da abertura, escopo técnico que abre no celular, animações
assets/fonts/           Playfair Display e Mulish (licença SIL Open Font License 1.1)
assets/img/logo/        LD dourado, LD marinho e logotipo LuxDomus
assets/img/obras/       foto da fachada usada na abertura, em WebP (duas larguras)
assets/img/app/         telas reais do painel de automação (tablet e celular), sem nome de cliente
assets/img/og-luxdomus.jpg   imagem de compartilhamento (WhatsApp, Instagram, Facebook)
assets/icons/           favicon e ícones de atalho
404.html                página de erro (endereço que não existe)
CNAME                   domínio do site no GitHub Pages (www.luxdomus.com.br)
.nojekyll               faz o GitHub Pages servir os arquivos como estão
robots.txt, sitemap.xml, site.webmanifest
```

## Como mudar textos

Os textos ficam todos no `index.html`, separados por comentários (`<!-- ============ Soluções ============ -->` etc.).
O link do WhatsApp usa o número 5548988170682 com mensagem pronta; para trocar, procure por `wa.me` no arquivo.

## Cores da marca (assets/css/site.css)

- Marinho: `#001425` (fundo), `#0b2540` (painéis)
- Dourado: `#b98524` → `#e3a63a` → `#f3d58a` (degradê)
- Creme: `#f9f6f0`
