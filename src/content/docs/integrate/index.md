---
title: Integrate and embed
description: Build on Luch - the protocol, the CLIs, the D-Bus API, the browser extension's messages and the parity tests.
---

Luch is open at every layer. Pick the one that fits what you are making:

| You want to | Use |
|---|---|
| Script Luch from a terminal, a hotkey, a Stream Deck | [`luchctl` and the CLIs](/integrate/luchctl/) |
| Put Luch in your own Linux app, panel or widget | [the D-Bus API, `dev.luch.Luch1`](/integrate/dbus/) |
| Send a screen or media from your own program | [write a sender](/integrate/sender/) |
| Show Luch streams in your own app or device | [write a receiver](/integrate/receiver/) |
| Make a web page or extension send to a TV | [the browser extension's messages](/integrate/browser-extension/) |
| Mix Luch into a video pipeline | [OBS plugin internals](/integrate/obs/) |
| Check that your platform behaves like the others | [parity tests](/integrate/parity/) |
| Feed these docs to an LLM | [llms.txt](/integrate/llms/) |
| Take on work that needs hardware we don't have (consoles, real TVs, GPUs) | [help wanted: needs hardware](/integrate/needs-hardware/) |

Everything rests on one [protocol](/integrate/protocol/), the same for every sender and receiver: discovery over
mDNS, a JSON control channel over TLS, and UDP media in a 24-byte header.

## The source of truth

The docs here summarise; the code and these files decide:

- [PROTOCOL.md](https://github.com/Luch-stream/luch-android/blob/main/PROTOCOL.md) and its JSON Schemas in
  [protocol/schema](https://github.com/Luch-stream/luch-android/tree/main/protocol/schema) (luch-android)
- [docs/dbus.md](https://github.com/Luch-stream/luch-linux/blob/main/docs/dbus.md) (luch-linux)
- [browser-extension/README.md](https://github.com/Luch-stream/luch-linux/blob/main/browser-extension/README.md) (luch-linux)
- [assets/transports](https://github.com/Luch-stream/luch-linux/tree/main/assets/transports): the icons and words
  every app shows for the ways to a TV

Everything is GPL-3.0-or-later.
