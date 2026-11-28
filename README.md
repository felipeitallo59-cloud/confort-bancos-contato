# Confort Bancos — Landing Page

Next.js (App Router), TypeScript, Tailwind CSS e Lucide. Página única, estática,
pronta para a Vercel.

## Rodar no computador

Requer Node.js 20.9 ou superior.

```bash
npm install
npm run dev      # http://localhost:3000
npm run check    # lint + tipos + build de produção
```

## Publicar

1. Envie o conteúdo deste projeto para o repositório no GitHub, **sem** as pastas
   `node_modules` e `.next`.
2. Na Vercel: **Add New → Project**, escolha o repositório e clique em **Deploy**.
   Não é preciso mudar nenhuma configuração.

O endereço `.vercel.app` do projeto é usado automaticamente no canonical, no
sitemap, no robots.txt e na prévia de compartilhamento.

## Variáveis de ambiente (todas opcionais)

| Variável | Quando usar |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | Ao registrar um domínio próprio, ex.: `https://www.exemplo.com.br` |
| `NEXT_PUBLIC_GTM_ID` | Para ativar o Google Tag Manager, ex.: `GTM-XXXXXXX` |

Depois de criar ou alterar uma variável, faça um novo deploy.

## Onde alterar

| O que | Arquivo |
|---|---|
| Telefone, mensagem do WhatsApp, endereço, redes sociais, título e descrição | `src/config/site.ts` |
| Fotos de produtos e clientes, depoimentos, vídeos | `src/content/gallery.ts` |
| Cores | `src/app/globals.css` |
| Textos das seções | `src/components/sections/` |

Fotos novas: coloque em `src/assets/...` e registre em `gallery.ts` com um texto
alternativo (`alt`). Produtos usam proporção 4:5 e clientes 1:1.
Vídeos: `public/videos/<nome>.mp4` e a capa `public/videos/<nome>.jpg`.

## Rastreamento de conversões

Cada clique nos botões envia um evento ao `window.dataLayer`:

| Evento | `button_location` |
|---|---|
| `whatsapp_click` | `header`, `hero`, `products`, `clients`, `footer`, `floating`, `exit_popup` |
| `directions_click` | `location` |
| `exit_popup_view` | campo `trigger`: `mouse_top`, `scroll_up`, `tab_return` |

No GTM, crie um acionador de **Evento personalizado** com o nome do evento.
Antes de ativar pixels ou analytics, avalie a necessidade de aviso de cookies
(LGPD).

## SEO

- Título, descrição, canonical, Open Graph e favicon.
- `sitemap.xml` e `robots.txt` (buscadores e robôs de busca de IA liberados).
- Schema.org `LocalBusiness`, `WebSite` e `WebPage`, apenas com dados visíveis
  na página: sem horários, preços, notas ou avaliações.

## Pendências de conteúdo

- Confirmar a autorização dos clientes para publicar fotos, vídeos, nomes e
  mensagens.
- Os vídeos não têm legendas.
- Horário de funcionamento não foi informado e por isso não aparece.
