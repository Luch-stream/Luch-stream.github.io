---
title: Android TV and projectors
description: Install the Luch receiver on an Android TV, a Google TV, a set-top box or a projector.
---

Luch for Android turns an Android TV, a Google TV box or a projector into a screen your computer, phone or Steam Deck
can show on. It is always on, announces itself on the home network, and needs nothing from you once it is
installed.

<div class="downloads">
  <a href="https://github.com/Luch-stream/luch-android/releases/latest/download/luch-release.apk">Download the APK</a>
  <a href="https://github.com/Luch-stream/luch-android/releases/latest">All releases</a>
  <a href="https://github.com/Luch-stream/luch-android">Source</a>
</div>

**Works on** Android 5.0 and newer, one APK for TVs, boxes, projectors and phones. Android 8.0 and newer get
everything, 11 and newer the lowest delay. [What older versions lack](#older-android).

## Install

The APK is installed the way any app from outside the TV's store is. With `adb` from a computer:

```sh
adb install luch-release.apk
# start it now (it starts by itself at every boot):
adb shell am start-foreground-service -n ru.toxblh.luch/.LuchService
# let it open a show by itself (on TVs with no settings page for it):
adb shell appops set ru.toxblh.luch SYSTEM_ALERT_WINDOW allow
```

## First run

Open **Luch** from the TV's app list. It shows the TV's name and address, the computers connected and the ones it
sees on the network. That is all: from now on the TV shows up on your computers and phones by itself.

The first time a computer shows something here, the TV shows a **six-digit code** in a corner of the screen. Type it
on the computer, once. After that the two know each other and everything between them is encrypted
([pairing](/use/pairing/)).

On the TV:

- **OK** on the remote shows or hides the statistics: delay, bitrate, frames, decoder.
- **Back** ends the show.

## Permissions

**Display over other apps.** Android 10 and newer lets an app open its screen from the background only with this
permission. Without it, a show that starts while you are in another app comes up as a message, "… is showing a video:
open Luch", and opens when you open Luch. Luch's settings on the TV say whether it has it ("Open shows by itself") and
open Android's page where the TV has one. Many TVs have no such page: grant it once with the `adb` line above.

**Accessibility** (optional). A computer can put the TV to sleep when you are done. For that, Android asks you to turn
on Luch in Accessibility once. Luch uses that access only to put the TV to sleep: it does not read the screen or what
you type.

**HDMI-CEC** (optional). On a box plugged into a TV, a show wakes the box. Turn on HDMI-CEC in the box's settings and on
the TV (Anynet+, Bravia Sync, SimpLink, EasyLink…), and a show also turns the TV on and switches it to the box.

## Updates

The APK from Releases updates itself. It checks once a day (and whenever you open Luch) and offers the new version on
its screen. The first update Android asks you to confirm, and to allow Luch to install apps. After that, updates
install by themselves while nothing is playing. Details: [updates.md](https://github.com/Luch-stream/luch-android/blob/main/docs/updates.md).

## Older Android

| Android | What is worse |
|---|---|
| 11+ | nothing |
| 8.0–10 | no low-latency decoder mode and no game mode on the display; Wi-Fi low-latency mode needs 10 |
| 7.x | the same |
| 5.0–6.0 | the sound lags the picture by the system's audio buffer (about 50–150 ms). The sender can leave the sound out, let it lag, or hold the picture back to match (`sync`) |
| 5.x | no list of the display's modes; the decoder gets no low-latency settings |

The receiver tells the sender what it lacks, so your computer can say so.

## Privacy

About 6 MB of memory when idle. No Google services, no analytics, nothing beyond your network. When something fails,
the TV keeps a short report (what failed, the Android version, the TV model; no logs, addresses or names) and hands it
only to a paired computer that asks. [Reporting a problem](/use/report/).
