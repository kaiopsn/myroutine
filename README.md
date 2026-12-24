# Minha Rotina

Rotinas, eventos e metas num só lugar. Cada coisa marcada como feita vira uma folha na planta do topo; com o dia completo, ela floresce.

App web instalável (PWA), num único `index.html`, sem build e sem bibliotecas. Funciona sem internet e guarda os dados no próprio aparelho.

**No ar:** <https://kaiopsn.github.io/myroutine/>

## Telas

- **Hoje**: cena que muda com a hora, semana, próximo item, lista do dia e metas em foco.
- **Agenda**: semana e mês, com o quanto foi feito em cada dia.
- **Metas**: por mês, somando lançamentos ou pelo valor atual (peso, medidas).
- **Rotinas**: o que se repete, com o histórico das últimas vezes.
- **Ajustes**: tema, conta, cópia de segurança e sincronização opcional por um projeto Supabase seu.

## Rodar no computador

Precisa de um servidor local, por causa do service worker:

```bash
npx serve .
```

## Publicar

O GitHub Pages serve a branch `main`. Ao mudar algum arquivo, suba a versão de `CACHE` no `sw.js`.

## Privacidade

Nenhum dado pessoal fica no código. Cada conta vive no `localStorage` do navegador: baixe uma cópia de vez em quando em **Ajustes**.
