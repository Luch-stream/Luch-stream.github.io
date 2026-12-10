---
title: The protocol
description: How Luch senders and receivers find each other, pair, and stream - an overview of PROTOCOL.md.
---

One protocol for every Luch device, written down in
[PROTOCOL.md](https://github.com/Luch-stream/luch-android/blob/main/PROTOCOL.md) in luch-android. The control
messages that have a schema (`hello`, `welcome`, `display`, `start`, `error`, `screen_request`, `screen_answer`,
`report_started`) are defined field by field in
[protocol/schema](https://github.com/Luch-stream/luch-android/tree/main/protocol/schema) (JSON Schema 2020-12); every
implementation checks what it sends against them. This page is the map; PROTOCOL.md is the territory.

The model is AirPlay and Cast: the **receiver** is always on and announces itself, the **sender** lists what it finds
and starts a session. The transport is modelled on Sunshine and Moonlight: UDP, no jitter buffer, a loss answered with
a fresh key frame.

## 1. Discovery

| Who | mDNS type | Port | TXT |
|---|---|---|---|
| Receiver | `_luch._tcp` | plain control port (default 47800) | `v=0`, `id=<uuid>`, `name`, `model`, `dec=avc,hevc`, `tls=<TLS port>` (default 47802) |
| Sender | `_luchsrc._tcp` | its control port (0 = not listening) | `v=0`, `id`, `name`, `ask=<TLS port>` if a TV may ask for its screen |

When mDNS finds nothing, a sender climbs a ladder: a TCP sweep of the subnet (a probe `hello` to port 47800), then
Bluetooth LE after 4 s; on request, the TV saying its address **by sound**, and its **QR code**. Everything found is
checked with a real `hello` before it is listed.

**VPNs must not matter.** Every socket to a peer, TCP and UDP, is bound to the interface the peer was found on, never
the default route. IPv4 first, then global IPv6, then link-local IPv6 with its zone.

## 2. Control channel

TCP to the receiver: TLS 1.2/1.3 to the `tls` port (v1), or plain TCP (v0, older senders). UTF-8, one JSON object per
line, at most 64 KiB a line. Unknown fields are ignored; an unknown `t` is answered with an `error`.

```json
→ {"t":"hello","v":1,"id":"<uuid>","name":"<host>","app":"luchd/0.7","want":["mirror","media","photo"]}
← {"t":"welcome","v":1,"id":"<uuid>","name":"Living room TV","model":"…",
   "decoders":["video/avc","video/hevc","video/av01"],"max":"3840x2160","modes":[]}
↔ {"t":"ping","n":1}   {"t":"pong","n":1}   every 10 s idle; 30 s silent = dead
```

## 3. Pairing

Both sides have a self-signed certificate; there is no CA. Each pins the other's SHA-256 fingerprint. The first time,
the TV shows six digits and the sender proves it knows them in six commit-and-open rounds, one per digit, each
commitment bound to both certificates' fingerprints. A man in the middle sees different fingerprints on each side and
gets one guess in 10^5; there is no whole-code hash to brute-force offline. Refusals are rate-limited per key and per
address.

## 4. Mirroring

```json
→ {"t":"start","mode":"mirror","video":{"codec":"video/hevc","width":1920,"height":1080,"fps":60},
   "audio":{"codec":"audio/opus","rate":48000,"channels":2,"frame_ms":5}}
← {"t":"ready","video_port":P,"audio_port":Q,"crypt":"aes-128-gcm","key":"<base64>"}
← {"t":"keyframe"}            an IDR is needed
← {"t":"stats","decode_ms":…,"fps":…,"lost":…}   → {"t":"sender_stats","rtt_ms":…,"encoder":…}
↔ {"t":"stop"}
```

Each UDP datagram is a **24-byte big-endian header** and a shard of up to 1376 bytes:

| Offset | Size | Field |
|---|---|---|
| 0 | u8 | kind: 1 video, 2 audio, 3 clock |
| 1 | u8 | flags: IDR, codec config, parity, new timeline, clock reply, redundant sound |
| 2 | u16 | shard index |
| 4 | u16 | data shards in the frame |
| 6 | u16 | parity shards |
| 8 | u32 | frame sequence |
| 12 | u32 | pts in µs (capture time) |
| 16 | u32 | frame length |
| 20 | u16 | host latency, capture to send, 0.1 ms |
| 22 | u16 | playout delay D, 0.1 ms (0 = as soon as possible) |

Video is H.264 or HEVC (Annex-B, parameter sets in every IDR) or AV1 (one temporal unit, low-overhead OBUs), one frame
per access unit, no B-frames. Sound is Opus or raw 16-bit PCM in short frames. Over TLS every frame is sealed whole
with AES-128-GCM before it is cut into shards; a frame that does not open is a lost frame.

## Everything else

| Section | What |
|---|---|
| 4a–4g | photos, media (files and links, with tracks, subtitles, episodes), sleep, sound only and now playing, volume, the TV's apps, documents |
| 4h | pointer, ink and a blank screen for presenting |
| 4i | input: the receiver drives the sender (keys, pointer, touch, pen, gamepads), sealed |
| 4j | the latency lab |
| 4k | several receivers on one timeline: the clock, the playout delay D |
| 4l, 4m | waking a TV over Bluetooth; Bluetooth LE then a Wi-Fi Direct group when there is no shared network |
| 4n | the TV asks a computer for its screen |
| 4o | every paired device sees and controls the show |
| 4p | moving the show to another TV |
| 5 | what the receiver can do: `hw`, `bench`, `limits` in its welcome |
| 6 | crash reports, logs, problem reports |
| 8 | the security design, and how Moonlight, Android TV Remote and others do it |
