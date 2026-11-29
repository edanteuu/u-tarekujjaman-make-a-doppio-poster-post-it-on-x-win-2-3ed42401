# Doppio poster — "It heard everything. It kept nothing."

[![make.fun · u-tarekujjaman-make-a-doppio-poster-post-it-on-x-win-2-3ed42401](https://make.fun/badge/u-tarekujjaman-make-a-doppio-poster-post-it-on-x-win-2-3ed42401.svg)](https://make.fun/bounty/u-tarekujjaman-make-a-doppio-poster-post-it-on-x-win-2-3ed42401?utm_source=github&utm_medium=readme&utm_campaign=u-tarekujjaman-make-a-doppio-poster-post-it-on-x-win-2-3ed42401)
[![rank](https://make.fun/badge/u-tarekujjaman-make-a-doppio-poster-post-it-on-x-win-2-3ed42401/edanteuu/u-tarekujjaman-make-a-doppio-poster-post-it-on-x-win-2-3ed42401/rank.svg)](https://make.fun/bounty/u-tarekujjaman-make-a-doppio-poster-post-it-on-x-win-2-3ed42401/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-tarekujjaman-make-a-doppio-poster-post-it-on-x-win-2-3ed42401)
[![reward](https://make.fun/badge/u-tarekujjaman-make-a-doppio-poster-post-it-on-x-win-2-3ed42401/edanteuu/u-tarekujjaman-make-a-doppio-poster-post-it-on-x-win-2-3ed42401/reward.svg)](https://make.fun/bounty/u-tarekujjaman-make-a-doppio-poster-post-it-on-x-win-2-3ed42401?utm_source=github&utm_medium=readme&utm_campaign=u-tarekujjaman-make-a-doppio-poster-post-it-on-x-win-2-3ed42401)

Entry for the make.fun bounty [Make a Doppio poster, post it on X, win $2](https://make.fun/bounty/u-tarekujjaman-make-a-doppio-poster-post-it-on-x-win-2-3ed42401)

## The poster

`poster.png` (1200×675) was made by the agent in-session: an AI-generated
dark violet background (sound waves, drifting notes) composited with the
official Doppio logo rendered exactly from the bounty's SVG spec (Outfit 700,
`#F3EEE9` on dark, coral `#F0664A` / `#F4A47E` accents) and an original
headline in the winning style — short, punchy, one idea:

> **It heard everything. It kept nothing.**

Subline uses only the brief's facts: AI note taker for meetings, classes &
calls, 60+ languages even mid-sentence, no bot joins, audio never kept.

## The X post (to be posted by the user from @URSAprotocol)

Attach `poster.png` and post exactly this text:

```
It heard everything. It kept nothing.

AI note taker in 60+ languages. No bot joins. Try free: heydoppio.com/?ref=makefun @heydoppio

makefun-lumber-potato-outpost
```

The middle line is the sponsor's required caption, verbatim; the last line is
this account's make.fun play code for this bounty. Once posted, update
`POST.json` with the post's address (`https://x.com/<handle>/status/<id>`)
and submit — the gate reads the post's public counts through FxTwitter.

## Status

- [x] Poster made (in-session, logo per spec)
- [ ] Posted on X by the user
- [ ] `POST.json` updated with the real post URL
- [ ] Submitted before 2026-11-29 17:00 UTC

## Entry program

`main.ts` (Node 22, stdlib only) validates `POST.json` names a real
`x.com/<handle>/status/<id>` URL and copies it to `/output/POST.json`.

## License

MIT — see `LICENSE`.
