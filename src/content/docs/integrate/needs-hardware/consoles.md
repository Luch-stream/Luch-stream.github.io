---
title: 'Consoles as a source on a Luch receiver'
description: 'Parked: a Luch receiver that pulls the picture, sound and controller from an Xbox (Greenlight), a PlayStation (chiaki-ng) or a modded Switch (SysDVR). What to port, from where, and where it goes in Luch.'
---

**Status: parked. Needs:** an Xbox One or Series console, a PS4 or PS5, or a Switch with custom firmware, plus a Luch
receiver (an Android TV device first). Read the [rules for parked work](/integrate/needs-hardware/) first: tests first,
port rather than copy, tokens never logged, and the live checks before a merge.

## The idea

Today a Luch receiver shows what a Luch sender sends it. Here the receiver would itself be the client of a console's
own remote-play stream: the person picks "Xbox", "PlayStation" or "Switch" on the TV, the receiver connects to the
console on the home network, and shows its picture and plays its sound through Luch's low-latency decoding and
playout; with a gamepad on the receiver, its input goes back to the console. No computer in between.

Open-source clients for each console exist. Luch takes each one's **protocol** as the reference and reimplements it
in the receiver's language (Kotlin/Java on Android, Rust in luch-recv, luch-win and the OBS core): see
[Licences](/integrate/needs-hardware/#licences).

## Where it plugs into Luch

Start with **the Android TV app** ([luch-android](https://github.com/Luch-stream/luch-android)): it is the receiver most
people have on the screen they game on, its decoding path (MediaCodec straight to a surface) is the fastest Luch has,
it already reads gamepads, and chiaki-ng has an Android client to read for reference.

| Receiver | Where a console source goes |
|---|---|
| Android TV (luch-android) **first** | A new source beside the mirror session. Read `MirrorSession` and `MirrorActivity` (one session's decoding and its screen), `sync/AudioPlayout` and `AudioOut` (sound at a fixed delay), `KeyMap` and `InputLink` (gamepads and input to a sender); the repository's [AGENTS.md](https://github.com/Luch-stream/luch-android/blob/main/AGENTS.md) maps them. A console source should feed the same decoder and sound playout, not build new ones, and show in the receiver's own list as a thing to open. |
| Linux (luch-linux, `luch-recv`) | The Rust receiver with GStreamer decoding ([luch-recv/README.md](https://github.com/Luch-stream/luch-linux/blob/main/luch-recv/README.md)). A console client as a module of its own, handing access units to the same decoder pipeline. |
| Windows (luch-win) and Mac (luch-mac) | Their receivers (luch-win's in Rust; the Mac's in Swift, `Sources/LuchReceive` and `LuchReceiveUI`). After Android and Linux; the Rust client from luch-recv can be shared with luch-win. |
| OBS (luch-obs) | The receiver core is a Rust library with a C ABI ([`core/include/luch_core.h`](https://github.com/Luch-stream/luch-obs/blob/main/core/include/luch_core.h)); a console would be a second source type. Useful for streamers: a Switch through SysDVR is the obvious first. |

Rules for all of them:

- **No change to Luch's wire protocol** is needed for a receiver to pull from a console. If one becomes needed (a
  sender starting a console stream on a TV, say), it goes into PROTOCOL.md and the schema first.
- The console client is its own module with its own tests: the protocol's framing, crypto and state machine are
  tested against recorded or specified bytes and a fake console on 127.0.0.1, without the device.
- Account data stays on the receiver, never logged ([Privacy](/integrate/needs-hardware/#privacy-accounts-and-tokens-stay-on-the-device)).

## Xbox, through Greenlight's protocol

**Upstream:** [unknownskl/greenlight](https://github.com/unknownskl/greenlight), an open-source xCloud and Xbox home
streaming client in TypeScript (desktop app; runs on Linux, macOS, Windows and Steam Deck). Default branch `main-v2`,
licence MIT. Its pieces, as of this writing:

- `packages/platform`: sign-in and the Xbox APIs, on top of [xal-node](https://github.com/unknownskl/xal-node) (MIT):
  a Microsoft account sign-in by device code (`controller/auth.ts`: `doDeviceCodeAuth`, `doPollForDeviceCodeAuth`,
  then a streaming token by `getGssvToken`), and the console list.
- `packages/player/src/server/index.ts`: the streaming session over HTTPS against Microsoft's streaming service: `POST
  /v5/sessions/<type>/play` (`home` for a console), then polling `…/state`, the SDP offer and answer on `…/sdp`, ICE
  candidates on `…/ice`, and `…/keepalive`.
- `packages/player/src/client/lib`: the WebRTC side: `sdp.ts` (codec preferences: H.264 profiles first),
  `ice.ts` and `teredo.ts` (a console's Teredo IPv6 candidates turned into its IPv4 address and port), the data
  channels in `channel/` (`input`, `control`, `message`, `chat`), gamepad, keyboard and touch input in `input/`.
- Older, separate: [xbox-xcloud-player](https://github.com/unknownskl/xbox-xcloud-player) (the earlier player library;
  `package.json` says MIT, no `LICENSE` file), and greenlight-native (a "Nano V3" research project with no licence:
  reference only).

**What it speaks:** the session is set up through Microsoft's cloud even for a console on your own network, then
picture, sound and input go over **WebRTC** (video, audio, and data channels for input and control). The console
must allow remote play (the Xbox's remote-features setting), and the person signs in with their Microsoft account.

**In Luch:**

- The hard part is the WebRTC stack on the receiver. Options to weigh in the issue before writing code: a WebRTC
  library built from source (F-Droid accepts no prebuilt native code; the `fdroid` flavour must still build), or a
  Rust WebRTC stack shared with luch-recv. Measure the latency it adds against the console's own app.
- Sign-in: the device-code flow fits a TV (a code and a link on the screen, the person signs in on a phone). Tokens
  live only on the receiver, refreshed there, never logged.
- Input: the receiver's gamepad, through the `input` data channel, in the packet format `channel/input` builds.
- Parity: the session REST exchange and the input packets are good parity material (a fake streaming service on
  127.0.0.1 replaying the documented responses).

## PlayStation, through chiaki-ng's protocol

**Upstream:** [streetpea/chiaki-ng](https://github.com/streetpea/chiaki-ng), the maintained successor of Chiaki,
an open-source PS4 and PS5 Remote Play client in C (Linux, Windows, macOS, Android, Steam Deck and more). Licence
**AGPL-3.0-only with an OpenSSL exception**. Documentation: [chiaki-ng.github.io](https://chiaki-ng.github.io/chiaki-ng/).
The protocol lives in `lib/` (headers in `lib/include/chiaki/`); the Android client in `android/` (JNI in
`android/app/src/main/cpp/chiaki-jni.c`, MediaCodec decoding in `video-decoder.c`, sound through Oboe).

**What it speaks** (read from `lib/`; check it against the current code):

- **Discovery** over UDP: port 987 for a PS4, 9302 for a PS5 (`discovery.h`); the same channel wakes a console from
  rest mode with the registration's credential (`chiaki_discovery_wakeup`, as `cli/src/wakeup.c` uses it).
- **Registration**, once per device, on TCP 9295 (`regist.h`): the person's PSN account ID and the PIN the console
  shows under its remote-play "link device" setting; it gives a registration key and a "morning" key that every later
  session needs (`ChiakiConnectInfo.regist_key`, `.morning` in `session.h`).
- **Session request and control** on TCP 9295 (`session.c`, `ctrl.c`), then the stream over **Takion**, a UDP
  protocol on 9296 (`takion.h`, `streamconnection.c`), with FEC and congestion feedback; a network test ("Senkusha") on
  9297.
- **Picture** H.264, H.265, or H.265 HDR (`ChiakiCodec` in `common.h`); **sound** Opus (`opusdecoder.h`).
- **Input**: the controller state (`controller.h`, `chiaki_session_set_controller_state`), with DualSense features
  where enabled.
- Remote play over the internet (PSN hole punching) also exists in chiaki-ng; Luch's first step is the home network only.

**In Luch:**

- Port discovery, registration, the session and Takion to Kotlin/Java (Android) or Rust (the others), with tests on
  captured or specified bytes. The crypto and Takion layers are the bulk of the work. If porting them proves
  unreasonable, linking chiaki-ng's `lib` is allowed by the licences (GPLv3 and AGPLv3, section 13, see
  [Licences](/integrate/needs-hardware/#licences)), but then the AGPL's network clause applies to the combination: ask
  the maintainer in the issue before taking that way.
- The PSN account ID and the keys from registration are account data: kept on the receiver, never logged.
- HDR: when the console sends H.265 HDR, the receiver tells its decoder the colour as it already does for Luch HDR
  streams (PROTOCOL.md, section 4: `start`'s `video.color` block), and shows SDR on a screen without HDR.

## A modded Switch, through SysDVR's protocol

**Upstream:** [exelix11/SysDVR](https://github.com/exelix11/SysDVR): a sysmodule for a Switch running custom firmware
that streams the running game to a client over USB or the network. Licence **GPL-2.0** (treat as GPL-2.0-only: no
"or later" in its sources), which GPL-3.0 code cannot take: **implement from its documentation, don't copy code**.
Its [protocol.md](https://github.com/exelix11/SysDVR/blob/master/protocol.md) documents the stream in enough detail
for that.

**What it gives** (from its README and protocol.md, valid as of SysDVR 6.0):

- Picture **720p at 30 fps, H.264**, fixed by the hardware; sound **16-bit PCM, 48 kHz, stereo**, uncompressed.
- Only games with video recording enabled (a separate patch set, dvr-patches, widens that); not the home menu.
  Needs firmware 6.0.0 or later; USB streaming does not work while docked.
- **No input**: it is capture only.
- Ways to receive:
  - *simple network* mode: the sysmodule is an RTSP server (port 6666 in `sysmodule/source/rtsp/RTSP.c`);
  - *TCP bridge*: the console broadcasts a descriptor (`SysDVR|<version>|<protocol>|<serial>`) on UDP 19999 every
    2 s; the client connects to TCP 9911 for video and 9922 for audio, gets the hello `SysDVR|02`, sends the stream
    configuration (`sysmodule/source/modes/proto.h`), then reads packets whose header starts with `CC CC CC CC`
    (`capture.h`), including "replay" packets that repeat a stored one;
  - *USB*: VID `18D1`, PID `4EE0`, the same packets over bulk transfers.

**In Luch:**

- The TCP bridge is small: a Kotlin/Java client on Android TV, and one in Rust for luch-recv and the OBS core.
  Discovery from the UDP broadcast puts the Switch in the receiver's list. RTSP is the fallback for a first test.
- The 720p30 H.264 goes into the existing decoder; PCM into the existing sound playout (it already takes raw PCM,
  PROTOCOL.md 4).
- OBS is a natural target here (a Switch in a stream without a capture card).

## What to post in the issue before you start

- Which console, which receiver, which repository, and that you own the hardware.
- Your plan for the stack choice (WebRTC for Xbox, port or link for PlayStation) and the licence of everything you
  will take, checked on the day.
- The parity scenario you will add, in the shape the [parity page](/integrate/parity/) describes.

Then the [live checks](/integrate/needs-hardware/#the-live-checks-on-your-own-hardware): latency against the
console's own client, 30 minutes, the console's rest mode and wake, every controller input, sound in step, 1080p60
(and 4K or HDR where the console sends it).
