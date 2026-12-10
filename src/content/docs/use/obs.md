---
title: OBS
description: Mirror a phone or another computer straight into an OBS scene.
---

With [Luch for OBS](/install/obs/), a **Luch Receiver** source is a receiver of its own. Show your phone's screen, a
Mac's or a laptop's into a scene, with its sound in OBS's mixer, at game-streaming delay.

1. In OBS: **+ → Luch Receiver**.
2. On the phone or computer: pick **OBS: (source name)** like any TV.
3. The first time, type the code from the source's properties ("Pairing code: 123 456").

**Several sources are several receivers**, each with its own name, pairings and ports: one for your phone, one for a
guest's laptop.

## Properties

- The name on the network (empty: "OBS: " and the source's name).
- The codecs offered: H.264 always; HEVC and AV1 when this OBS's FFmpeg decodes them.
- Decode on the GPU (VA-API) when there is one.
- The largest picture to ask for.
- What it shows when nothing is shown: transparent, or the last picture.
- **Forget paired senders.**

Coming: Windows and macOS, HDR, several senders at once, photos, media and presentations.
