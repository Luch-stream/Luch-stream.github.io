---
title: Browser extension messages
description: The native messaging protocol between the Luch browser extension and the Luch app.
---

The extension talks to the Luch app on the same computer through a **native messaging host**: `luchctl` on Linux and
macOS, `luch-win.exe` on Windows. All three speak the same messages: a 4-byte native-endian length, then JSON. The
hosts register themselves for every browser they find (`luchctl browser install`, `luch-win browser install`).

The extension's id is `enoggfebgncdlpimolmheljkneecempd` for builds loaded by hand (the manifest's `key` keeps it).

## Requests

| Extension → host | Host → extension |
|---|---|
| `{"id":1,"op":"receivers"}` | `{"id":1,"ok":[{"id","name","model","connected","media","media_types","levels","move",…}]}` |
| `{"id":2,"op":"cast","receiver":R,"items":[link],"options":{…}}` | `{"id":2,"ok":"media"}` |
| `{"id":3,"op":"cmd","receiver":R,"cmd":{"do":"pause"}}` | `{"id":3,"ok":true}` |
| `{"id":4,"op":"state","receiver":R}` | `{"id":4,"ok":{media_state}}` |
| `{"id":5,"op":"stop","receiver":R}` | `{"id":5,"ok":true}` |
| `{"id":6,"op":"version"}` | `{"id":6,"ok":"0.7.0"}` |
| `{"id":7,"op":"levels"}` | levels now, then `{"event":"levels",…}` for 2.5 s |
| `{"id":8,"op":"nav","receiver":R,"nav":{…}}` | the TV gets previous/next episode |
| `{"id":10,"op":"move","receiver":R,"to":T}` | `{"id":10,"ok":{"to":T,"words":"Moved to Bedroom TV"}}` |

A failure is `{"id":n,"error":"<reason>"}`. Unasked, the host sends `{"event":"state","receiver":R,"state":{…}}` as the
TV's playback changes, `{"event":"moved",…}` when a show moved, and `{"event":"go",…}` when the TV wants the next
episode. `options` are luchd's [`Cast` options](/integrate/dbus/) with `via`: `direct`, `sender` or `browser`.

## Fetching through the browser

With `via: browser`, every request the TV makes becomes a fetch the extension makes, so the browser's VPN, proxy and
cookies apply:

1. host → `{"t":"fetch","id":F,"url":U,"range":"bytes=…","referer":P}`
2. extension → `{"t":"head","id":F,"status":206,"headers":{…}}`
3. extension → `{"t":"body","id":F,"data":"<base64>"}`, up to 256 KB each
4. extension → `{"t":"end","id":F}` or `{"t":"fail","id":F,"why":"…"}`

Flow control: the extension may run 8 MB ahead; each `{"t":"more","id":F}` allows 4 MB more; `{"t":"cancel","id":F}`
stops it.

Everything, with the edge cases:
[browser-extension/README.md](https://github.com/Luch-stream/luch-linux/blob/main/browser-extension/README.md).
