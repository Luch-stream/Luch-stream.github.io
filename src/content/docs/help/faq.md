---
title: FAQ
description: Short answers to common questions about Luch.
---

### Does it work over the internet?

No. Luch is made for your home network: the stream stays on the network the TV was found on. No cloud, no servers,
no account.

### Which TVs work?

Any device on Android 5.0 or newer that runs Luch for Android: Android TV, Google TV, set-top boxes, projectors,
phones. Macs, Windows PCs, Linux computers, OBS and browsers can be receivers too. TVs without Luch work through Google
Cast, AirPlay, DLNA or Miracast ([what each can do](/use/other-tvs/)).

### How fast is it, really?

Glass to glass, filmed with a slow-motion camera: about 70 ms from a Linux laptop's screen to a projector's picture
over Wi-Fi in the fast mode, and about 75 ms from a Mac. Luch's own part, from capture to the decoded picture, is
about 13–15 ms (capture and encode about 5 ms, network 2–4 ms, decode 5–7 ms); the rest is the two displays, mostly the
projector's own picture processing (its keystone correction; a TV's game mode skips much of it). On other hardware
the numbers differ; the
[latency lab](https://github.com/Luch-stream/luch-linux/blob/main/docs/latency-lab.md) measures yours with a phone filming
both screens at 240 fps.

### Is it free?

Yes, and open source: GPL-3.0-or-later.

### Why "Luch"?

It is Russian for "ray": a ray of light from your screen to the wall.

### Is it safe on a shared network?

Yes. A new computer needs the code shown on the TV; after that the control channel is TLS with pinned certificates and
the picture and sound are encrypted ([pairing](/use/pairing/)). Guest mode forgets visitors at standby.

### Does the TV's sound lag?

On Android 7 and newer it trails the picture by about 20 ms. On Android 5 and 6 more, and Luch holds the picture back
to match unless you choose otherwise.

### Can I play games on the TV with it?

Yes: the fast mode is quick enough, and a gamepad at the TV can drive the computer. For a Steam Deck there is a panel
in Game Mode. For full couch gaming with the PC elsewhere, Sunshine and Moonlight are made for it; Luch is made for
showing.

### iPhone and iPad?

The app is made (a receiver, and a sender through screen broadcast) and is coming to the App Store.

### Where do I report a bug or ask for a feature?

In the repository's issues: [Android](https://github.com/Luch-stream/luch-android/issues),
[Windows](https://github.com/Luch-stream/luch-win/issues), [macOS](https://github.com/Luch-stream/luch-mac/issues),
[Linux](https://github.com/Luch-stream/luch-linux/issues), [Steam Deck](https://github.com/Luch-stream/luch-deck/issues),
[OBS](https://github.com/Luch-stream/luch-obs/issues). [Report a problem](/use/report/) first: it attaches the logs.
