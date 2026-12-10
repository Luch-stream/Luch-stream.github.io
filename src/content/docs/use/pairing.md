---
title: Pairing and encryption
description: Type a code once; after that, everything between your devices is encrypted.
---

The first time a computer or phone shows something on a TV, the TV shows a **six-digit code** in a corner of its
screen. Type it on the computer, once. From then on the two know each other: nothing is asked again, and everything
between them is encrypted.

If something is already playing on the TV, it first asks **Allow?**, so nobody can flash a code over your film.

## What it protects

A home network is not always private: guests, a shared building's Wi-Fi, a hotel. Without pairing, anyone there
could put anything on your TV. With it:

- the control channel is **TLS**, each side pinning the other's certificate;
- the picture and sound are sealed with **AES-128-GCM**, a new key every session;
- input from the TV to your computer is sealed too;
- the code is checked one digit at a time, so someone in the middle can't try all million codes offline.

There is no account and no cloud: certificates are made on your devices and stay there.

## Limits on the TV

Three refusals (Deny, a wrong code) within an hour, and that sender is not asked about for an hour. The TV's status
screen lists blocked senders with **Unblock**. One question at a time, at most five in ten minutes; at most 20 paired
senders.

**Guest mode** on the TV forgets computers at standby (and 24 hours after pairing in any case), so the next visit asks
for the code again. Good for a hotel or a meeting room.

## Pair again

| On | How |
|---|---|
| Linux | `luchctl pair`, `luchctl paired`, `luchctl forget "TV"` |
| macOS | `luchctl pair [tv] [code]`, `luchctl paired`, `luchctl forget "TV"` |
| Windows | *Forget Pairing* in a TV's submenu |

A sender that has paired with a TV never falls back to an unencrypted connection to it: another device pretending to
be that TV is refused.

The full design, and how Moonlight, Android TV Remote and others do it:
[PROTOCOL.md, section 8](https://github.com/Luch-stream/luch-android/blob/main/PROTOCOL.md#8-design-who-may-use-a-receiver-and-why-so).
