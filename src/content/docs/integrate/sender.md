---
title: Write a sender
description: What a program needs to do to show a screen or media on a Luch receiver.
---

A sender finds receivers, pairs once, and starts sessions. The fastest way in is to reuse a sender that exists; the
second fastest is to follow one.

## Reuse before you write

- **On Linux, drive `luchd`.** Your app calls [`dev.luch.Luch1`](/integrate/dbus/) and luchd does the capture, the
  encoding, the pairing and every way to a TV (Luch, Cast, AirPlay, DLNA, Miracast). The Steam Deck's Decky plugin does exactly
  that, with `busctl`.
- **Anywhere, script the CLI.** [`luchctl` or `luch-win`](/integrate/luchctl/).
- **From a web page,** go through [the browser extension](/integrate/browser-extension/).

## Reference implementations

| Language | Where | What |
|---|---|---|
| Rust | [luch-linux](https://github.com/Luch-stream/luch-linux) `luch-proto`, `luchd` | the protocol crate, the Linux daemon |
| Rust | [luch-win](https://github.com/Luch-stream/luch-win) | the Windows sender, Media Foundation encoders |
| Swift | [luch-mac](https://github.com/Luch-stream/luch-mac) `Sources/LuchProto` | a typed model of the control protocol, generated from PROTOCOL.md (`Tools/gen-protocol.py`) |
| Kotlin | [luch-android](https://github.com/Luch-stream/luch-android) | the phone sender |
| Python | luch-android `tools/testsend.py` | sends a test pattern to a receiver: the smallest sender there is |

## The steps

1. **Find** `_luch._tcp` over mDNS (and, if you can, the sweep and Bluetooth rungs). Bind every socket to the interface
   the receiver was found on, so a VPN never carries the stream.
2. **Connect** over TLS to the `tls=` port with your own self-signed certificate (made once, kept). Send `hello`, get
   `welcome`: its `decoders`, `hw` and `bench` say what the receiver decodes and how fast.
3. **Pair** the first time: the TV shows a code, your user types it, you run the six commit-and-open rounds and pin
   the receiver's certificate. Never fall back to the plain port for a receiver you paired with.
4. **Start**: `start` with the codec (the receiver's `bench.prefer` when you can encode it), size, frame rate and
   sound; `ready` gives the UDP ports and the session's AES-128-GCM key.
5. **Stream**: seal each frame, cut it into shards under the 24-byte header, send from a socket bound to the LAN
   interface. Send an IDR whenever `keyframe` comes. Read `stats`; send `sender_stats`.
6. **Stop** with `stop`; keep the control channel alive with `ping` every 10 s when idle.

For media instead of a mirror, send `media`, `photo` or `doc` (sections 4a–4g): the receiver fetches the file from
your HTTP server, which must serve that receiver only.

## Test without a TV

- luch-mac's `Tools/fakerecv.py` is a fake receiver: it answers `hello` and `start`, reassembles the shards, checks the
  header and framing, and asks ffmpeg whether the stream decodes.
- Run a receiver on your own machine: [luch-recv](/use/receive/) on Linux, *Receive on This Mac*, or `luch-win receive`.
- The [parity tests](/integrate/parity/) hold every sender to the same scenarios against fake TVs.
