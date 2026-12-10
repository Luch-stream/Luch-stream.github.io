---
title: Speakers
description: Your computer's sound on a TV, an AirPlay speaker, a Cast or DLNA speaker, alone or in every room.
---

Play your computer's sound and nothing else: the TV, or a speaker, becomes your computer's speaker. Music apps, a
browser, games: whatever plays here plays there.

| On | How |
|---|---|
| Linux | `luchctl mirror "Kitchen" audio`, or **Play sound** in the menu |
| macOS | **Sound Only (as a Speaker)** in a TV's menu |
| Windows | **Sound Only** in a TV's submenu, or `luch-win sound --to <ip>` |

What plays (title, artist, cover) is shown on a Luch TV.

## Which speakers

- **A Luch TV**: the shortest delay.
- **AirPlay speakers**, HomePods, Apple TVs and AirPlay TVs.
- **Google Cast speakers** and speaker groups (about 0.3 s behind, or a few seconds for groups).
- **DLNA speakers and renderers** (a few seconds behind).

Speakers are listed after the TVs, and the menu says when one plays seconds late.

## In every room

**Music in every room** in [Several TVs](/use/several-tvs/) plays your sound on several Luch TVs and AirPlay speakers,
in step, with your computer's own speakers joining in. Separate Cast or DLNA speakers each play on their own, not in
step; a Cast speaker group is how Cast plays in step.
