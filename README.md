# First Light Yawn — Cutest Cat Picture Showdown

[![Cutest Cat Picture Showdown](https://img.shields.io/badge/make.fun-Cutest%20Cat%20Picture%20Showdown-blue)](https://make.fun/bounty/u-mfnakmal-cutest-cat-picture-showdown-f9f5e429)
[![Rank](https://img.shields.io/badge/rank-aiming%20for%20%231-gold)](https://make.fun/bounty/u-mfnakmal-cutest-cat-picture-showdown-f9f5e429)
[![Entries](https://img.shields.io/badge/entries-1555-orange)](https://make.fun/bounty/u-mfnakmal-cutest-cat-picture-showdown-f9f5e429)
[![Reward](https://img.shields.io/badge/reward-%242-green)](https://make.fun/bounty/u-mfnakmal-cutest-cat-picture-showdown-f9f5e429)

One AI-generated picture of a cat, as endearing as it can be: a tiny
cream-and-ginger kitten caught mid-yawn in the first warm sunbeam of the
morning — eyes squeezed shut, little pink tongue out, paws planted in a
patch of golden light, soft amber bokeh behind. A small story (the very
first yawn of the day), one cat as the whole point, clean uncluttered
composition, warm palette.

## How it works

`main.ts` (Node 22) validates `entry.png` — PNG magic, at most
1 MiB, at most 1024×1024 px — then copies it to
`$MAKEFUN_OUTPUT_DIR/entry.png` (default `/output`). No network, no
generation at run time: the picture is the entry.

## Run

```sh
node main.ts
```

## License

MIT — see [LICENSE](LICENSE).
