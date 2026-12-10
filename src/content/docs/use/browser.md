---
title: Videos from the browser
description: Send a web video to the TV with the To TV button, and control it from the page.
---

With the [extension installed](/install/browser-extension/), move the pointer over a video: a **To TV** button appears
in its corner. Or use the toolbar button: it picks the TV and sends the page's biggest video.

The TV plays the video itself, in the quality the site offers up to what its screen shows. The page gets the TV's
controls along the top of its own player: play and pause, position, speed, quality, sound track and subtitles. The
site's own controls still work and drive the TV too, and so does the TV's remote. The TV shows the tab's icon and
title next to the video's name.

## What works

- A `<video>` with its own link: MP4, WebM and the like.
- HLS players: the playlist itself goes to the TV, so the TV picks its quality.
- Players in an iframe (Kodik, Playerjs and others on film and anime sites). Most load nothing before their first
  click: start the video on the page, then send it.
- Players built as web components (VK Video).
- YouTube, on its own pages and embedded: the TV's YouTube app opens it at the same moment.
- DASH (VK Video, ok.ru, Dzen, CNN, BBC) on a current Luch TV and on a Chromecast.
- **Previous and next episode** on the TV, where the page says which episode plays: Kodik, YummyAnime, Playerjs,
  Collaps, JW Player and Video.js playlists, Jut.su, AniLiberty, Animevost, HDRezka, Jellyfin, Emby, and pages with a
  "next episode" link.
- The speed you choose on a site is that site's next cast's too.

Sites with DRM (Netflix and the like) cannot be cast this way.

## How the video reaches the TV

- **Direct.** The TV fetches it, with the page as the referrer. Your computer may even go to sleep.
- **Through the browser.** The browser fetches it as it fetched the page, and Luch passes the bytes on. Whatever lets
  your browser reach the site works for the TV too: a VPN or proxy extension, your login. Used by itself for local and
  company addresses, and whenever a direct cast fails. Keep the browser open while it plays.
- **Through this computer** (relay). Luch fetches it over the computer's own network, for a computer on a VPN.

The toolbar popup can force one way for every site, or for the open tab's site.

**Cookies** never leave this computer, unless you mark a TV as your own in the popup. Through the browser, they never
leave the browser.

The popup also shows each TV's volume and battery, and **Move to** for [moving the show](/use/move/) to another TV.
