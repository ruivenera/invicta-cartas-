# Simulação da economia

Simula 6 meses (uma temporada) para dois perfis de jogador, **ativo** (abre a app duas vezes por dia, 3 pacotes da Rotina por dia, compra o dourado diário) e **casual** (uma vez por dia, 1 pacote da Rotina).

1. `python3 app/build.py` e servir `app/dist` (os testes criam `test.html`).
2. `python3 tools/economia/extract.py http://localhost:PORTA/test.html` lê os valores reais do jogo para `data.json`.
3. `python3 tools/economia/sim.py` mostra, semana a semana: dinheiro, rendimento por hora, negócios, cartas e percentagem do álbum.

## Resultado de dezembro de 2026

| | Antes (ativo) | Depois (ativo) | Antes (casual) | Depois (casual) |
|---|---|---|---|---|
| Dia 14 | 713 mil € | 99 mil € | 127 mil € | 16 mil € |
| Dia 28 | 3,6 milhões | 954 mil € | 561 mil € | 124 mil € |
| Dia 91 | 39 milhões | 17 milhões | 7,8 milhões | 3,4 milhões |

Mudanças: rendimento dos negócios a 50% (`ECO_INC`) e cada negócio que já tens encarece o seguinte em 4% (`ECO_PK`).
O que sobra (dinheiro sem destino a partir do 2.º mês e álbum completo perto do dia 90 no perfil ativo) é resolvido pela Temporada 1: investimento sem fim com valor na classificação e cartas novas todos os meses.
