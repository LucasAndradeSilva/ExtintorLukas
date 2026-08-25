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

## Como visualizar localmente

```bash
python3 -m http.server 8080
```

Depois acesse `http://localhost:8080/index.html`.
