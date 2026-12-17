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
imagem: esseker-rua.jpg
alt: O que aparece na foto
date: 2026-12-20 12:00:00 -0300
---
Texto aqui. Linha em branco separa parágrafos.

## Um subtítulo

- item de lista
```

Imagens prontas: `capa.jpg`, `bots.jpg`, `arsenal.jpg`, `chernarus-vila.jpg`, `namalsk-gelo.jpg`, `esseker-rua.jpg`.
Para usar um print seu, envie para `assets/img` e escreva o nome do arquivo em `imagem`.

## Outros ajustes

| O quê | Onde |
|---|---|
| Link do Discord | `discord_url` em `_config.yml` |
| Aviso de "em preparação" (apague o texto para sumir) | `_config.yml`, linha `aviso` |
| Nome, foto e legenda dos mapas | `_data/servidores.yml` |
| Textos da página inicial | `index.html` |
| Curiosidades | `_data/curiosidades.yml` |

Fontes: Caveat, Barlow e Barlow Condensed, licença SIL Open Font License.
