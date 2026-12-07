# Invicta Cartas

Jogo de cartas colecionáveis num Porto de paródia, com a Dupla Venera. Corre como app (PWA) num Cloudflare Worker.

## Onde está o código

- `app/shell.html`: o HTML da página, com os marcadores `/*@@STYLES@@*/` e `/*@@SCRIPT@@*/`.
- `app/styles.css`: todos os estilos.
- `app/app.js`: o jogo todo (dados das cartas, golpes, negócios, rotina, definições…).
- `app/icons/`: ícones da app.
- `app/build.py`: junta tudo e gera os ficheiros finais.

## Construir

```
python3 app/build.py
```

Gera:

- `app/dist/index.html`: a página completa num só ficheiro (serve também como artefacto do Claude).
- `src/index.js`: o Worker, com a página, o service worker, o manifesto, os ícones e a API da cópia de segurança.

Os dois ficheiros gerados vão no commit, porque o Workers Builds publica `src/index.js` tal como está.

## Cópia de segurança na nuvem

O Worker tem uma API em `/api/backup`, guardada no KV `INVICTA_BACKUPS` (binding `BK` em `wrangler.toml`).

- `POST /api/backup` com `{code, data, sum, fotos?}` guarda a cópia.
- `GET /api/backup/:code` devolve a última cópia. Com `?prev=1`, devolve a anterior.
- `GET /api/backup/:code/fotos` devolve os retratos.

O código tem 12 letras e números. No KV, só fica guardado um hash dele.

## Regras para mexer nos dados

- O array `D` das cartas só cresce no fim: a gravação usa o índice de cada carta.
- As constantes usadas no arranque têm de estar declaradas antes da linha de arranque (`chips(); stats(); album(); …`).
