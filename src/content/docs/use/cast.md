---
title: Send a file or a link
description: The TV plays a film, music, photos or a PDF itself, in their own quality.
---

Casting is not mirroring. The TV gets the file itself and plays the original: a 4K film plays in 4K on a 4K TV even
from a laptop with a 1080p screen, and your computer stays free (or can even sleep, for a link).

## How

| On | How |
|---|---|
| Linux | right-click files → *Show on Living room TV* (GNOME Files, Dolphin, or *Open With → Show on TV*), or `luchctl cast film.mkv` |
| macOS | select files in Finder → right-click → *Quick Actions* → **Show on TV with Luch**, drop files on the menu bar icon, or `luchctl cast` |
| Windows | right-click → **Show on TV** in Explorer (also in *Send To*), a TV's submenu → *Show File…*, or `luch-win cast --to <ip> film.mkv` |
| Android | **Show on TV** in any app's share sheet, or the **Gallery** page |
| Browser | the [To TV button](/use/browser/) on a web video |

```sh
luchctl cast film.mkv film.en.srt           # a video with its subtitles
luchctl cast ~/Pictures/*.jpg               # photos: left and right on the remote turn them
luchctl cast report.pdf                     # a PDF, page by page
luchctl cast https://example.com/v.m3u8     # the TV fetches the link
luchctl cast https://example.com/v.m3u8 --relay   # fetched through this computer (VPN, a login)
```

## What plays

Videos and sound in MP4, MKV, WebM, MPEG-TS, HLS and DASH, with subtitles (SRT, VTT, ASS); photos (a HEIC goes as it is
to a TV that reads it); PDFs. On a Mac, text files and office documents too (through LibreOffice). A YouTube link
opens in the TV's own YouTube app. Several photos make one slideshow. A file the TV can't play is converted on the
way.

## Controls

The TV's remote: **OK** pauses, **left/right** skip, **down** opens speed, sound track and subtitles. The same state is
on the computer (`luchctl media`, `luchctl media pause`, `seek 1:30`, `skip -10`, `rate 1.5`, `audio a2`, `sub off`),
on every paired device ([control](/use/control/)), and in the phone's notification.

## How the TV gets the file

Local files are served by your computer on TCP port 47810, to that TV only, with a random token per file. Links are
fetched by the TV itself, unless you pass them through your computer (`--relay`) for links only it can open: a
company VPN, a site behind your login.

TVs without Luch (Chromecast, AirPlay, DLNA) play cast files too: [TVs without Luch](/use/other-tvs/).
