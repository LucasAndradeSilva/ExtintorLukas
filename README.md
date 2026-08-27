# Academia de Bombeiro Civil Lukas — Site Institucional

Site institucional para venda, recarga e manutenção de extintores de incêndio, além de serviços de segurança contra incêndio (projetos, laudos, AVCB).

## Estrutura

```
index.html          → Página única (HTML5 semântico)
site/css/style.css   → Estilos (CSS puro, com variáveis em :root)
site/js/main.js      → Menu mobile, smooth scroll, animações de entrada, header sticky, copyright dinâmico
site/images/         → Imagens dos produtos e da marca
```

## Stack

- HTML5 semântico
- CSS puro (sem Bootstrap/Tailwind), mobile-first, breakpoints em 480px / 768px / 1024px / 1440px
- JavaScript vanilla (sem jQuery ou bibliotecas externas)
- Google Fonts: Barlow Condensed + Inter

## Identidade visual

Paleta vermelha (`#991b1b`, `#dc2626`, `#ef4444`) com detalhes em cinza-metálico/preto (`#1f2937`, `#374151`), reforçando a identidade de segurança/equipamentos contra incêndio. O botão do WhatsApp mantém sempre o verde oficial (`#25D366`).

Recursos visuais implementados: glassmorphism (cards de serviços/contato/avaliações), bento grid (seção de produtos), aurora/gradient mesh (hero), parallax sutil via `transform` (hero e seção institucional de extintores), e scroll-reveal via `IntersectionObserver`. Parallax e a camada de aurora são desativados em mobile e quando `prefers-reduced-motion` está ativo, para preservar performance e contraste.

> **Avaliações do Google:** a seção de contato traz um CTA para o perfil real do Google (`share.google/K0QzRgdK5V6XrFhrv`). Não há dados de avaliação fabricados no código — para exibir estrelas/comentários reais embutidos é necessário integrar a Google Places API (chave de API a ser configurada como secret).

## Como visualizar localmente

```bash
python3 -m http.server 8080
```

Depois acesse `http://localhost:8080/index.html`.
