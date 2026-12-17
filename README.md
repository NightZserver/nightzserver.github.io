# NightZ

Site e blog dos servidores DayZ NightZ. O GitHub Pages monta o site sozinho a cada alteração.

## Publicar um post

1. Abra a pasta `_posts` e clique em **Add file > Create new file**.
2. Dê um nome neste formato: `2026-12-20-nome-do-post.md` (data, traços, sem acento).
3. Cole o modelo, escreva e clique em **Commit changes**. Em alguns minutos o post está no ar.

```
---
title: Título do post
resumo: Uma frase que aparece nas listas.
imagem: esseker.jpg
date: 2026-12-20 12:00:00 -0300
---
Texto aqui. Linha em branco separa parágrafos.

## Um subtítulo

- item de lista
```

Imagens prontas: `capa.jpg`, `bots.jpg`, `hero-noite.jpg`, `chernarus.jpg`, `namalsk.jpg`, `namalsk-usina.jpg`, `esseker.jpg`.
Para usar um print seu, envie para `assets/img` e escreva o nome do arquivo em `imagem`.

## Outros ajustes

| O quê | Onde |
|---|---|
| Link do Discord | `discord_url` em `_config.yml` |
| IP, vagas e textos dos mapas | `_data/servidores.yml` |
| Textos da página inicial | `index.html` |
| Curiosidades | `curiosidades/index.html` |

Fontes: Big Shoulders Stencil e Barlow, licença SIL Open Font License.
