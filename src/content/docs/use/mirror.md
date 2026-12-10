---
title: Mirror your screen
description: Show your whole screen, with its sound, on a TV or projector.
---

Pick a TV, press once, and your screen and its sound are there. Press again (or **Stop**) to end it.

| On | How |
|---|---|
| Windows | click Luch's icon by the clock, then the TV |
| macOS | the ray in the menu bar → the TV → **Mirror Screen** |
| Linux, GNOME | Quick Settings → **Luch** (a tap mirrors to the last TV; the arrow lists all) |
| Linux, anywhere | the Luch window, the tray icon, or `luchctl mirror "Living room TV"` |
| Steam Deck | **···** → Decky → **Luch** → the TV |
| Android phone | **TVs** → **Show screen**, or the *Show screen on TV* quick settings tile |

The first time with each TV, type the code it shows ([pairing](/use/pairing/)).

## Modes on Linux

| Mode | What | Capture and encode on the computer |
|---|---|---|
| `fast` | the whole main monitor, read straight from the graphics card | about 5–6 ms with a hardware encoder |
| `monitor` | a monitor through the desktop's screen sharing | 15–25 ms |
| `window` | [one window](/use/one-window/) | as `monitor` |
| `virtual` | [a second screen](/use/one-window/#a-second-screen) at the TV's size | as `monitor` |

`luchctl mirror "Living room TV" window` picks one; GNOME's menu lists them all. Filmed with a
slow-motion camera, a Linux laptop in `fast` reaches a projector over Wi-Fi in **about 70 ms, glass to glass** (a Mac:
about 75 ms). Luch's own part of that, from capture to the decoded picture, is about 13–15 ms (capture and encode about
5 ms, network 2–4 ms, decode 5–7 ms); the rest is the displays, mostly the projector's own picture processing.

## On a Mac

Per TV, its **Screen** menu (or `luchctl mirror [tv] <source>`): this screen as it is, a second screen, one of several
displays, one window, or sound only. **Settings** has the quality (Auto, 720p, 1080p, 2K, 4K), how the picture fits the
TV, the codec, the bitrate and a warm-picture slider for night viewing. Mirroring an HDR screen to an HDR TV keeps it
HDR.

## On Windows

A TV's submenu chooses the **Screen** (with several monitors), the **Codec**, the **Quality** (720p to 4K, or the TV's
own screen) and the **Bitrate** for the next show. *Send This PC's Sound* and *Sound Format* (Opus or uncompressed
PCM) are in the menu. *Mirror When Luch Starts* shows the screen on the last TV as soon as it is found.

## Picture and sound

The picture goes as **AV1** where both ends do it in hardware and the TV decodes it as fast as the others, else
**HEVC**, else **H.264**. Each TV measures its own decoders after install and tells your computer which is fastest.
If an encoder fails mid-show, Luch steps down to the next one and the show goes on.

The sound goes with the picture: Opus in short frames, or raw PCM where you choose it. On Android 5 and 6 the TV's
sound trails the picture; Luch then holds the picture back to match, unless you choose otherwise
(`luchctl audio sync|on|off|auto`).

## While it shows

On the TV, **OK** on the remote shows the statistics (delay, bitrate, frames, decoder) and **Back** ends the show. On
the computer, the menu starts with what is shown, the delay and **Stop**. `luchctl stats` prints the live numbers.
