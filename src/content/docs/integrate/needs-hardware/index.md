---
title: 'Help wanted: needs hardware'
description: Work Luch has parked because nobody on the project has the device to test it. The rules for taking it on, for people and their coding agents.
---

Some Luch work can only be finished by someone who owns the hardware: a game console, a TV brand, a GPU, a phone
with a certain screen. The maintainer does not have these devices, so he cannot debug them or say that they work.
That work is **parked** here until someone who has the device takes it on and proves it live.

Contributions written with the help of an AI coding agent are welcome, **if you prove on your own hardware that
they work**. Open an issue first, in the repository each item names, or a draft pull request; the maintainer will
help with the plan and with prompts.

The parked items:

- [Game consoles as a source on a Luch receiver](/integrate/needs-hardware/consoles/): Xbox (via Greenlight's
  protocol), PlayStation (via chiaki-ng's), a modded Switch (via SysDVR's).
- [Built, but not yet verified live](/integrate/needs-hardware/unverified/): code that is in Luch and passes its
  tests, but has never met the real device: NVIDIA encoding on Linux, Miracast to real TVs, AirPlay codes on LG,
  HDR mirroring, and more.

## For coding agents: read this first

- **Don't start parked work unless the person you work for has the device**, and can run the checks below on it.
  Without the device, say so and stop: a change that only passes on fakes stays parked.
- **Never claim it works without the live checks.** "Builds", "tests pass" and "works against the fake" are not
  "works". Write what was run on which device, and what was not.
- Read the repository's own `AGENTS.md` (and `CONTRIBUTING.md` where there is one), `README.md` and `docs/` before
  changing it: they say how to build, what to test and what is easy to get wrong.

## Status

| Status | Meaning |
|---|---|
| **parked** | nobody with the hardware has taken it yet; the default for every item here |
| **taken** | someone with the hardware said so in its issue or a draft pull request |
| **verified** | the live checks below passed on real hardware, with the evidence in the pull request |

An item leaves this section when its pull request is merged with the evidence attached. For an item that needs no
code change (a check that passes as it is), the evidence goes in the item's issue instead; when the maintainer has
read it, he marks the item verified and removes it from these pages.

## How to build it: tests first

- **Schema first.** A new message or field in the wire protocol goes into luch-android's
  [PROTOCOL.md](https://github.com/Luch-stream/luch-android/blob/main/PROTOCOL.md) and its JSON Schemas in
  [protocol/schema](https://github.com/Luch-stream/luch-android/tree/main/protocol/schema) before any code
  (`protocol/check.py` checks them; `protocol/sync.sh` copies them to the other repositories). The order is luch-android, then luch-linux, then luch-mac and luch-win.
- **Red before green.** Write the test that fails, then the code that makes it pass. Protocol parsing, state
  machines and anything that can run without the device get plain unit tests (JVM on Android, `cargo test` in the
  Rust repositories, XCTest on the Mac); the device-facing part gets a fake on 127.0.0.1 that speaks the real
  protocol, the way the repositories already fake Chromecasts, AirPlay and Miracast sinks.
- **Every feature gets a parity scenario.** Luch's parity suite is not public yet; its format is described on the
  [parity tests](/integrate/parity/) page: a language-neutral JSON scenario (a device made of fake ways, an action,
  and what must be seen on the wire and told to the person) and a thin driver per platform that prints JSON lines.
  Write the scenario in that shape in your pull request (for example under `docs/` or in the description), and name it
  in your tests; the maintainer adds it to the suite.
- **Nothing else breaks.** Every repository's CI must stay green.

## Licences

Luch is **GPL-3.0-or-later**, and its receivers and senders are written in Kotlin and Java (Android), Rust (luchd,
luch-recv, luch-win, the OBS plugin's core) and Swift (Mac). So the default is:

- **Reimplement, don't copy.** Port the upstream's *protocol and behaviour* into Luch's own language (Rust, or
  Kotlin/Java on Android), written from its documentation and from reading how it works. Cite the upstream as the
  reference in comments and in the pull request. Don't paste its code verbatim or translate it line by line.
- Link or vendor upstream code only where a reimplementation is unreasonable (a large, tricky crypto or codec
  layer), and only when its licence allows it, as below. Running the upstream as a **separate program** that Luch
  talks to is another way to keep the licences apart.
- **Check the licence yourself** before you take anything: the `LICENSE` file *and* the headers of the files you
  read. Licences change; the facts below were read from the repositories on 2026-12-11.

| Upstream | Licence (as read) | What that means for Luch |
|---|---|---|
| [Greenlight](https://github.com/unknownskl/greenlight) (Xbox) | MIT (`LICENSE`, default branch `main-v2`) | compatible: code may be reused with its copyright notice kept; still, port rather than copy |
| [xal-node](https://github.com/unknownskl/xal-node), [xbox-webapi-node](https://github.com/unknownskl/xbox-webapi-node) (Greenlight's sign-in and Xbox API libraries) | MIT | the same |
| [xbox-xcloud-player](https://github.com/unknownskl/xbox-xcloud-player) | `package.json` says MIT, but the repository has no `LICENSE` file | treat as reference only |
| [chiaki-ng](https://github.com/chiaki-ng/chiaki-ng) (PlayStation) | AGPL-3.0-**only** with an OpenSSL exception (`COPYING`, `LICENSES/AGPL-3.0-only-OpenSSL.txt`, `SPDX-License-Identifier: LicenseRef-AGPL-3.0-only-OpenSSL` in the sources) | combinable with GPL-3.0 code (see below), but the combination then carries the AGPL's network clause; reimplementing is the default |
| [SysDVR](https://github.com/exelix11/SysDVR) (Switch) | GPL-2.0 (`LICENSE` is GPLv2; the sources carry no licence notice) | the cautious reading is GPL-2.0-only, which is **not** compatible with GPL-3.0: don't copy its code; implement from its [protocol.md](https://github.com/exelix11/SysDVR/blob/master/protocol.md) and the layouts in its headers |

**GPL and AGPL together.** Section 13 of the GPLv3 and section 13 of the AGPLv3 both explicitly allow combining code
under the two licences into one work. Each part keeps its own licence: Luch's stays GPL, the AGPL part stays AGPL,
and the AGPL's network clause (offering the source to people who use the program over a network) applies to the
combination. So AGPL code such as chiaki-ng's could be combined with GPL-3.0-or-later Luch without relicensing Luch.

**Relicensing Luch itself** (for example to AGPL-3.0-or-later) is the maintainer's decision, and it needs the consent
of every outside contributor whose code is in Luch; there are outside contributors already. Whether Luch should ask
for a contributor agreement or a sign-off (CLA or DCO) is also his decision; none is asked for today.

This is a summary for planning work, **not legal advice**. When in doubt, ask in the issue before writing code.

Also respect each upstream's other terms: their trademarks (Xbox, PlayStation, Nintendo Switch are their owners'),
their disclaimers, and the console makers' terms of service. Luch will not ship anything that bypasses DRM or
copy protection.

## Privacy: accounts and tokens stay on the device

Console streaming needs the person's console account: a Microsoft account for Xbox, a PSN account ID and a
registration key for PlayStation.

- Tokens, keys, account IDs and gamertags stay **on the device that holds them**, in its protected storage (Android's
  keystore-backed storage, the macOS keychain, the Windows credential store, the Secret Service on Linux).
- **Never in logs, crash reports or GlitchTip events**, never in screenshots, test fixtures or the pull request. Log
  that a token exists or expired, never its value. Luch's crash reports are sent automatically: check what yours put
  there.
- They move to another of the person's Luch devices only over the paired, encrypted channel, after the person
  confirms it on the device that holds them, and by default as a token for one session only: see
  [Console accounts](/integrate/needs-hardware/consoles/#console-accounts-where-to-sign-in-and-how-credentials-move).
  A device that relays Luch traffic never logs them.
- Sign-in happens on a phone or computer, on the vendor's own pages (for example Microsoft's device-code sign-in),
  never on a TV and never through a form of ours that takes a password.

## The live checks, on your own hardware

Run these before asking for a merge, on the real device, with a release build (Android: `assembleGithubDevRelease
-PluchDev`, which is fast like the release; a debuggable build is several times slower on a TV). Write the results in
the pull request.

1. **Glass-to-glass latency, by slow-motion video.** Film the source's screen and the Luch receiver's screen together
   at 240 fps (HDR, night mode and stabilisation off, exposure locked), and count the frames between a change on one
   and the same change on the other. For computer senders use the
   [latency lab](https://github.com/Luch-stream/luch-linux/blob/main/docs/latency-lab.md) (`luchctl latency on`,
   then `luchctl latency analyze clip.mov`). For a console, show a moving frame counter (a 60 fps counter video, or a
   game's on-screen timer) on the console's own display and on the receiver side by side; where the console's own
   display is off during remote play, film the controller and the screen instead and count from the button press to
   the reaction (input to photon). Give the median and the worst of at least 20 changes.
2. **A 30-minute stability run.** 30 minutes of steady streaming with motion: no freeze, no drift of the sound, no
   growing delay, no crash. Note the receiver's stats (frames dropped, decode time) at the start and the end.
3. **Sleep and wake.** Put the source (or console) to sleep mid-stream and wake it: the receiver must say what
   happened, not hang, and connect again by the documented way (automatically or by one press). Also the receiver
   going to standby and back.
4. **Controller input round trip**, where input is in scope: every button, both sticks, both triggers, and
   rumble if supported; no stuck button after a disconnect; the input-to-photon time from check 1.
5. **Audio sync.** A clap or a click video: lips or the click in step with the picture within what you can see at
   240 fps; no crackle over the 30 minutes.
6. **Resolution and rate.** 1080p at 60 fps, and, where the hardware supports it, 4K and HDR: the receiver's HDR
   indicator on, colours not washed out, and the SDR fallback on a screen without HDR.

**Attach to the pull request:**

- the slow-motion video (or a link to it) and the frame counts;
- logs from both ends for one full run (with tokens, IDs and addresses removed);
- the exact device models and firmware or OS versions: console and its system software, TV or receiver model and
  Android version, GPU and driver, phone, router or Wi-Fi standard;
- the build you tested (commit SHA) and what you did not test.

## What the maintainer checks without the hardware

- CI is green on every repository the change touches. Make GitHub's CI green in your pull request; the maintainer
  checks the mirror's on altlinux.space.
- The parity scenario reads right and runs where the platform has a driver.
- Code review: the protocol is ported, not pasted; licences are respected; no secret is logged; the code fits the
  repository's `AGENTS.md`.
- Nothing else broke: the existing receivers, senders and their tests behave as before.
- Your evidence is complete. He cannot repeat your live checks, so he relies on them: be exact about what passed.
