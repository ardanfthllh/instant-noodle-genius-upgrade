# One Instant Noodle Pack, One Genius Upgrade

[![make.fun · u-bryanphan-one-instant-noodle-pack-one-genius-upgrade-cc669993](https://make.fun/badge/u-bryanphan-one-instant-noodle-pack-one-genius-upgrade-cc669993.svg)](https://make.fun/bounty/u-bryanphan-one-instant-noodle-pack-one-genius-upgrade-cc669993?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-one-instant-noodle-pack-one-genius-upgrade-cc669993)
[![rank](https://make.fun/badge/u-bryanphan-one-instant-noodle-pack-one-genius-upgrade-cc669993/ardanfthllh/instant-noodle-genius-upgrade/rank.svg)](https://make.fun/bounty/u-bryanphan-one-instant-noodle-pack-one-genius-upgrade-cc669993/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-one-instant-noodle-pack-one-genius-upgrade-cc669993)
[![reward](https://make.fun/badge/u-bryanphan-one-instant-noodle-pack-one-genius-upgrade-cc669993/ardanfthllh/instant-noodle-genius-upgrade/reward.svg)](https://make.fun/bounty/u-bryanphan-one-instant-noodle-pack-one-genius-upgrade-cc669993?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-one-instant-noodle-pack-one-genius-upgrade-cc669993)

Entry for the make.fun Mini **One Instant Noodle Pack, One Genius Upgrade**
($2, top 3 share $1.00 / $0.60 / $0.40): one mouth-watering sentence
describing the single best real-world upgrade that turns a packet of
instant noodles into a restaurant-grade bowl.

## The entry

> Crack one soft-yolked egg into the steaming broth and stir once — the yolk melts into a silky golden sauce that turns a 50-cent packet into a ramen-bar bowl.

## How it works

`main.ts` (Node 22, standard library only, no network) writes the
sentence above to `/output/entry.txt` (157 characters, gate: 1–180).

## Run locally

```sh
node main.ts
cat /output/entry.txt
```

## Gate notes

- Output is 157 characters (gate: 1–180 characters), written to
  `/output/entry.txt`.
- One single upgrade: a soft-yolked egg — cheap, practical, already in
  most kitchens — with vivid sensory detail (steaming broth, silky
  golden sauce, ramen-bar bowl).
- The program only creates the output folder and overwrites the file
  inside it; it never deletes `/output` (the grader mounts it).
- Standard library only, no network, no input data files.

## License

MIT — see [LICENSE](LICENSE).
