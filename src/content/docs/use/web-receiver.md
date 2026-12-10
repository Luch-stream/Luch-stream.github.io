---
title: Web receiver
description: Any browser on your network can show your screen, with nothing to install.
---

A hotel TV, someone else's laptop, a TV whose store has no Luch: if it has a modern browser, it can show your screen.
Your computer serves a page, the browser opens it, and the screen and sound play there (WebCodecs, H.264).

| On | Turn it on | Address |
|---|---|---|
| Linux | *More* → the web receiver's address in the menu; `luchctl web` | `WebUrl` over D-Bus |
| macOS | **Web Receiver** in the menu | `https://(this Mac):47801/` |
| Windows | **Web Receiver** in the menu (also as a QR code), or `luch-win web` | `https://(this PC):47801/` |

1. Open the address in the other browser. The certificate is your computer's own, so the browser asks once to go on.
2. A browser not seen before shows a code, and your computer asks, with the same code, whether to let it in.
3. Press **Watch**.

An allowed browser is not asked again. `luchctl web` lists the allowed ones and the one waiting; *Forget* in the menu
removes one.

The delay is about 150–400 ms by our estimate (not measured glass to glass). The installed app on the TV is quicker and does more.
