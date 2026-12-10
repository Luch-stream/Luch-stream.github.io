---
title: Write a receiver
description: Show Luch streams in your own app or device, or embed the receiver core.
---

A receiver announces itself, answers `hello`, pairs, and turns UDP shards into pictures and sound as fast as it can.

## Embed one that exists

The receiver core of [luch-obs](https://github.com/Luch-stream/luch-obs) is luch-linux's `luch-recv` without GStreamer
and D-Bus, as a Rust static library with a **C ABI**:
[`core/include/luch_core.h`](https://github.com/Luch-stream/luch-obs/blob/main/core/include/luch_core.h). Control,
pairing, TLS, sealed media, sessions and the sound's playout are the very code the Linux receiver runs; you get the
picture and sound in C callbacks, plus the pairing code and state, and an mDNS responder of its own. That is how the OBS
plugin, written in C, gets its receiver. See [OBS internals](/integrate/obs/).

## Reference implementations

| Platform | Where |
|---|---|
| Android (Kotlin, MediaCodec) | [luch-android](https://github.com/Luch-stream/luch-android): the original, with the decoder benchmark |
| Linux (Rust, GStreamer) | [luch-linux `luch-recv`](https://github.com/Luch-stream/luch-linux/blob/main/luch-recv/README.md) |
| macOS, iOS (Swift, VideoToolbox) | [luch-mac](https://github.com/Luch-stream/luch-mac) `LuchReceive`, `LuchViewer` |
| Windows (Rust, FFmpeg D3D11VA) | [luch-win](https://github.com/Luch-stream/luch-win) `luch-win receive` |
| OBS (C + Rust core) | [luch-obs](https://github.com/Luch-stream/luch-obs) |

## The steps

1. **Announce** `_luch._tcp` with `id`, `name`, `dec=` and `tls=` in TXT; listen on IPv4 and IPv6. Answer a probe
   `hello` without keeping anything.
2. **Welcome** with your hardware decoders (`video/avc`, `video/hevc`, `video/av01`), your largest size, and, if you
   can, a `bench` of measured decode times so senders choose your fastest codec.
3. **Pair** with a code your user can see, pin the sender's certificate, and limit refusals (3 an hour per key and
   address, one prompt at a time).
4. **Ready**: open the UDP ports, take media only from the control connection's address, hand out a fresh key.
5. **Reassemble** shards by sequence, open each frame (AES-128-GCM, the header as associated data), feed it to the
   decoder the moment it is complete, draw it the moment it is decoded. On a loss, drop frames until the next IDR and
   ask for it with `keyframe`.
6. **Report** `stats` once a second: decode time, fps, lost and dropped frames.

## Sound

luch-recv's playout (and the Mac's, which follows it) waits for the network's 95th-percentile jitter and no more, conceals a lost packet
from the sound before it, stretches over a stall and catches up without a click.
[audio.md](https://github.com/Luch-stream/luch-linux/blob/main/docs/audio.md) explains it and the test that proves it.
