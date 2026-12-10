---
title: macOS
description: Install Luch on a Mac and show its screen, a window or a file on a TV.
---

Luch for Mac is a ray in the menu bar. Pick a TV and your Mac's screen and sound are there. It can be a receiver too.

<div class="downloads">
  <a href="https://github.com/Luch-stream/luch-mac/releases/latest">Download for Mac</a>
  <a href="https://github.com/Luch-stream/luch-mac">Source</a>
</div>

A Mac with Apple silicon and macOS 14 or newer.

## Install

1. **Download** `Luch-macOS-…-arm64.dmg` (or the `.zip`) from the
   [latest release](https://github.com/Luch-stream/luch-mac/releases/latest).
2. **Drag Luch to Applications.** Opened from Downloads instead, it offers to move itself there.
3. **Click the ray in the menu bar, pick your TV**, then **Mirror Screen**. Open Luch on the TV first, on the same
   Wi-Fi: that is when it shows up in the list.

![Luch is in the menu bar: click the ray, then pick your TV](../../../assets/shots/mac-welcome.png)

The first time, Luch says where it is and offers **Start Luch when I log in** (ticked).

Releases from 0.7.0 on are signed and notarized by Apple, so they open with a double-click. If an older one says
**"Luch" Not Opened**, see [Gatekeeper](/help/troubleshooting/#mac-luch-not-opened).

## What macOS asks, and when

Nothing at launch but the local network. Everything else the first time it is needed, after a sentence of Luch's own
that says what it is for and what to click.

| macOS asks for | When | What for |
|---|---|---|
| Local Network | the first launch | finding TVs and talking to them |
| Screen Recording | the first **Mirror Screen**: open System Settings, turn on Luch, **Quit & Reopen** | this Mac's screen and sound |
| Accessibility | **Allow TV to Control This Mac**, or the TV remote's first play/pause | the TV's keyboard, mouse and media keys |
| Microphone | **Calibrate with Microphone**, or finding a TV by its sound | timing several TVs, hearing a TV's address |
| Camera, Bluetooth, Location | finding a TV by its QR code, over Bluetooth, connecting directly | only while you ask for it |
| Notifications | an update, or a TV that ran into a problem | one notice each |

## Updates

Luch looks for a new version at launch and once a day, says so once in a notification and then at the top of its
menu: **Update to …**. One click: it downloads the release, checks it against the published SHA-256 and its signature,
replaces itself and starts again. Never while something is shown. **Settings › Check for Updates Automatically** turns
the checks off. The check asks GitHub and sends nothing about this Mac.

![Update Luch? Update, Later, What's New](../../../assets/shots/mac-update.png)

## In a terminal

Luch links `luchctl` into Homebrew's `bin` at every launch, with Tab completion for zsh, bash and fish. On a Mac
without Homebrew, **Settings › Advanced › Install the luchctl Command…** puts it in `/usr/local/bin`.
[All commands](/integrate/luchctl/).

## iPhone and iPad

The iOS app is made: a receiver (with Apple Pencil, keyboard, trackpad and gamepads driving the sender) and a sender
through screen broadcast. It is coming to the App Store; there is no store link yet.
