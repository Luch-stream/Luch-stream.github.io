---
title: Receivers on computers
description: A Mac, a Windows PC, a Linux computer or a phone can show another device's screen.
---

Any computer with Luch can be a receiver: another computer's or a phone's screen in a window here, with its sound.
Senders then list it like a TV.

| On | Turn it on | Listed as |
|---|---|---|
| macOS | **Receive on This Mac** in the menu, or `luchctl receive on` | the Mac's name |
| Windows | **Receive on This PC** in the menu, or `luch-win receive` | the PC's name |
| Linux | *Receive on this computer* in the menu's *More*, or `luchctl receive on` | "(host) · Luch" |
| Android | the phone's **Settings** in Luch | the phone's name |
| OBS | a [Luch Receiver source](/use/obs/) | "OBS: (source) · Luch" |
| iPhone, iPad | coming | |

## Pairing, as a TV does

The first time a sender connects, this computer shows a six-digit code (a small panel on the Mac, a notification on
Linux, a window on Windows) to type on the sender. Then both pin each other's certificate and the picture and sound
come encrypted. A sender that can't pair is asked about with Allow and Deny each time. **Forget Paired Senders** (Mac),
`luch-recv forget --all` (Linux) make them pair again.

## The window

- **Mac:** Show Window, Full Screen, Always on Top, Show Stats, Take New Senders. Decodes H.264, HEVC, and AV1 on M3
  and later.
- **Windows:** full screen (F11, a double click or Esc for a window); decoded by the graphics card (H.264, HEVC, AV1),
  or by the processor where the card can't. Nothing to install.
- **Linux:** a window titled `luch-recv`, at the stream's proportions; decoded in hardware where it can be.

When the sound comes and the picture doesn't, the window says why in plain words: the sender's shared window hidden,
its screen off, or the picture lost on the way.

## Driving the shown computer

When the sender allows it, click the picture: your keyboard, mouse, pen and gamepads go to it
([details](/use/tv-controls-computer/#the-other-way-a-computer-showing-a-computer)).
