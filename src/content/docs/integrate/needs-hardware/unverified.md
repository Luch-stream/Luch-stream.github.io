---
title: 'Built, but not yet verified live'
description: 'Parked: Luch code that is merged and passes its tests against fakes, but has never been checked on the real device. For each: what it is, the exact steps, what a pass looks like, what to attach.'
---

**Status: parked.** Everything here is in Luch's `main` and covered by tests against fakes (fake TVs, fake sinks,
emulators, containers). None of it has been run on the real hardware, so none of it is known to work. If you have the
device, an hour with these steps is a real contribution, even with no code change: post the result in an issue. If a
step fails, a fix with a test that shows the failure is even better. The [rules for parked work](/integrate/needs-hardware/)
apply; the general [live checks](/integrate/needs-hardware/#the-live-checks-on-your-own-hardware) apply where a
change touches latency or the stream.

Use the current release, or a build of `main` (say which, with its commit). On Linux the logs are
`journalctl --user -u luchd` and `luchctl stats <device>`; on Android `adb logcat`; on the Mac Console.app filtered
on `Luch`; on Windows the console of `luch-win`. **Remove addresses, device names and IDs from logs before you post
them.**

Always attach: the device models and firmware or OS versions, Luch's version or commit on every end, the logs of the
run, and a photo or video where the result is on a screen.

**Where to report:** each item names its repository; open the issue there (search first: there may be one already).
A result with no code change is done when it is posted there with the evidence; a fix goes in a pull request, as the
[rules](/integrate/needs-hardware/#status) say.

## Linux: encoding on NVIDIA GPUs

**What:** luchd and luch-kms (the fast mode) encode with NVENC on an NVIDIA GPU where VA-API encodes nothing; luch-kms
says NVIDIA's failures in words instead of stalling. Built from the code and NVIDIA's documentation, never run on an
NVIDIA card. Repository: [luch-linux](https://github.com/Luch-stream/luch-linux).

**Report in:** luch-linux.

**Issue:** [luch-linux#32](https://github.com/Luch-stream/luch-linux/issues/32)

**Steps:**

1. A computer with an NVIDIA GPU and NVIDIA's proprietary driver; note `nvidia-smi`'s driver version. Once on GNOME
   (Wayland), once on KDE Plasma (Wayland), and on X11 if you use it.
2. Install Luch the usual way ([install](/install/linux/)); also the Flatpak if you use it (built in
   [luch-deck](https://github.com/Luch-stream/luch-deck), its FFmpeg with NVENC).
3. `luchctl mirror "<TV>" fast`, then `luchctl stats "<TV>"`: note the encoder and codec named.
4. The same in the portal's mode (`luchctl mirror "<TV>" monitor`, through the desktop's screen-sharing portal).
5. Each for 10 minutes with motion (a video full screen), then `luchctl stop`.
6. On a laptop with Intel or AMD graphics *and* an NVIDIA GPU (hybrid), the same on both.

**Pass:** a picture within about 3 s in both modes; stats name NVENC (or VA-API where the other GPU drives the screen);
no stall; nothing in the log about a silent failure; when something cannot work, luchctl and the menu say why.

**Attach:** GPU, driver version, distribution, desktop and session type, the stats lines, the log of each run.

## Linux: VA-API encoding on AMD and Intel (the linear-NV12 fallback)

**What:** on some AMD (and possibly Intel) GPUs, the screen-sharing path failed every time with "could not link
vapostproc… to …" (crash reports from AMD machines on ALT and CachyOS). luchd now asks for linear NV12 the way
GStreamer spells it, and if the GPU's converter still will not link, steps down to H.264 on the CPU instead of failing.
Tested only in code and against the reports.

**Report in:** luch-linux.

**Issue:** [luch-linux#33](https://github.com/Luch-stream/luch-linux/issues/33)

**Steps:**

1. An AMD GPU with Mesa (radeonsi), and if you can, a recent Intel one. Note `vainfo` and the Mesa version.
2. GNOME and KDE Plasma, Wayland. The portal's mode: `luchctl mirror "<TV>" monitor` (and `window`), and the same from Luch's window.
3. `luchctl stats "<TV>"` after 10 s; 10 minutes with motion; stop; start again three times.

**Pass:** a picture every time; stats show a hardware encoder (VA-API), or an announced step down to H.264 on the
CPU; no "could not link" error in the log, and no automatic crash report about it.

**Attach:** GPU model, Mesa and GStreamer versions, `vainfo` output, `gst-inspect-1.0 va` (the element list), the logs.

## Miracast and Wi-Fi Direct to real TVs

**What:** luchd mirrors to Miracast TVs over Wi-Fi Direct and to MS-MICE sinks over the LAN; the Mac and Windows apps
have Miracast too. Only ever run against a fake sink and on simulated radios (mac80211_hwsim). Full plan with the
expected log lines: luch-linux's [docs/miracast.md, "Real-device test plan"](https://github.com/Luch-stream/luch-linux/blob/main/docs/miracast.md#real-device-test-plan)
and [docs/wifi-direct.md](https://github.com/Luch-stream/luch-linux/blob/main/docs/wifi-direct.md).

**Report in:** luch-linux (results from the Mac or Windows: luch-mac, luch-win).

**Issue:** [luch-linux#34](https://github.com/Luch-stream/luch-linux/issues/34)

**Steps (Linux, a Samsung TV, Screen Mirroring):**

1. Once, as root, let luchd choose the Wi-Fi Direct channel and intent: install
   `packaging/wifi-direct/zz-dev.luch.wpa-supplicant.conf` into `/etc/dbus-1/system.d/` and reload D-Bus (exact
   commands in miracast.md); your user in `wheel` or `sudo`.
2. `luchctl wifi-direct`; open Screen Mirroring on the TV; `luchctl find miracast`; `luchctl mirror "<TV>" fast`.
3. Answer Allow on the TV. Note the time from the command to the picture.
4. A still screen for 60 s, then 5 minutes of motion. `luchctl stop`.
5. Again, and switch the TV off mid-stream. Again, and press Deny on the TV.
6. The same on an **LG webOS TV** (LG often owns the group: look for `role` client in the `p2p: up` log line), and on
   a **Roku** if you have one (whether a stream starts there at all is unknown).
7. From a Mac (Luch.app, the TV's Miracast row) and from Windows (`luch-win other`, then `luch-win other "<TV>" --way
   miracast`), the same Mirror, stop and Deny.

**Pass:** the picture within about 5 s of Allow; no teardown on a still screen; 5 minutes without an error; after stop,
no `p2p-*` interface or `Luch Miracast:` connection left (`iw dev`, `nmcli connection show --active`); TV off and Deny
are told in words within seconds, nothing left up.

**Attach:** TV model and firmware, the Wi-Fi adapter (`iw list` summary), distribution and NetworkManager and
wpa_supplicant versions, the logs, a photo of the TV, the time to picture, and a slow-motion latency count if you can.

## Windows' Wireless Display as a Miracast receiver

**What:** Luch's senders treat a Windows 11 PC with the optional *Wireless Display* feature (the *Connect* app) as an
MS-MICE sink, with or without a PIN. Never run against real Windows.

**Report in:** luch-linux (results from the Mac or Windows: luch-mac, luch-win).

**Issue:** [luch-linux#35](https://github.com/Luch-stream/luch-linux/issues/35)

**Steps:**

1. Windows 11: Settings → System → Optional features → add *Wireless Display*; open *Connect*. First with "require
   PIN" off.
2. From Linux: `luchctl list` shows it as `miracast`; `luchctl mirror "<PC>" fast`. Also from the Mac and from
   another Windows PC with Luch.
3. Watch for the picture and sound; then end it from the Connect app. Leave one run going for 5 minutes.
4. Turn "require PIN" on. Mirror again: the first try is refused, the PIN dialog opens, type the PIN shown on the
   PC. Try one wrong PIN first.

**Pass:** a picture within 3 s, sound, `latency_mode` "microsoft low" in the stats; ending from Connect stops Luch
cleanly; the PIN way works, the wrong PIN is told as wrong. Note whether the picture shows at all with the PIN on
(Luch's stream is not encrypted after a PIN yet; that is a known gap, and the answer decides what to build).

**Attach:** Windows build number, the Wi-Fi adapter and driver, the senders' logs, what Windows showed.

## Android phone: the Wi-Fi Direct search on pull to refresh

**What:** on the phone app's TVs page, pulling down to refresh also searches over Wi-Fi Direct for Miracast screens,
ends the search by itself, and leaves a TV's own group alone. Tested on emulators, which have no Wi-Fi Direct.
Repository: [luch-android](https://github.com/Luch-stream/luch-android).

**Report in:** luch-android.

**Issue:** [luch-android#9](https://github.com/Luch-stream/luch-android/issues/9)

**Steps:**

1. A phone (note the model and Android version) with Wi-Fi on, a Miracast TV (Samsung or LG) with Screen Mirroring
   open, and a Luch receiver on the same network.
2. Open Luch's TVs page, pull to refresh. Allow the permissions it asks for (location before Android 13, nearby
   devices from 13).
3. Pull again twice; then once while a show is running; then with the TV's mirroring screen closed.
4. On Android 8.0 or older if you have one.

**Pass:** the spinner shows below the status bar and ends by itself; the Miracast TV appears in the list within the
search; the Luch receiver stays listed; a show in progress is not interrupted; the phone's Wi-Fi connection is not
dropped; no stuck search after leaving the page.

**Attach:** phone model and Android version, TV model, a screen recording of the page, `adb logcat` for the run.

## AirPlay: pairing with the TV's code on LG webOS, from every sender

**What:** an AirPlay 2 TV that wants a code shows 4 digits after `/pair-pin-start`; Luch asks the person for them, pairs
the HomeKit way and keeps the pairing. A device that refuses new tries after wrong codes is told in words ("it refuses
new tries for a while after wrong codes"). Senders: luchd (`luchctl pair`, Luch's window `luch-gui`, the desktop
menus), luch-win, the Mac app. Built against a fake Apple TV and the documented protocol; the code on a real LG was
never typed. Details: luch-linux's [docs/airplay.md](https://github.com/Luch-stream/luch-linux/blob/main/docs/airplay.md).

**Report in:** the sender's repository: luch-linux, luch-win or luch-mac.

**Issue:** [luch-linux#36](https://github.com/Luch-stream/luch-linux/issues/36)

**Steps:**

1. An LG webOS TV with AirPlay, set in its AirPlay settings to ask for a code each time (the menu's name differs
   between models). Note the webOS version.
2. From each sender: mirror to the TV with the AirPlay way. Type the 4 digits the TV shows. Picture and sound
   should start. Stop; mirror again: no code asked (the pairing is kept).
3. On the TV, remove the pairing (or reset AirPlay pairings); mirror again: Luch asks for a new code.
4. **Lockout:** start pairing and type a wrong code; repeat until the TV stops accepting tries. Note after how many,
   for how long, and what Luch says each time. Then wait and pair with the right code.
5. Also typing the code with spaces or pasted with a line break (Luch drops them).

**Pass:** right code: picture and sound in step, pairing kept across restarts of the sender; wrong code: told as
wrong; lockout: told in words with no endless retry loop, and pairing works after the wait.

**Attach:** TV model and webOS version, which senders, the logs (no pairing keys), the number of tries and the wait,
screenshots of what each sender said.

## Android phone: edge to edge on real screens

**What:** the phone app draws from edge to edge: transparent system bars, pages under them and under the camera
cutout, buttons kept clear of them. Checked on emulators only.

**Report in:** luch-android.

**Issue:** [luch-android#10](https://github.com/Luch-stream/luch-android/issues/10)

**Steps:**

1. Phones with a punch-hole camera, a notch, and a waterfall (curved-edge) screen if you have them; gesture navigation
   and three-button navigation.
2. Open every page: the TVs list (pull to refresh too), settings, a show in progress, the pairing code.
   Portrait and landscape, both landscape directions (the cutout left and right).
3. Android 5 to 10 with the **light** theme: the status bar and navigation bar icons must be readable on the page's
   background.

**Pass:** no button or text under the cutout, the status bar or the navigation bar; nothing cut off on curved edges;
icons readable in the light theme on every version; backgrounds go under the bars.

**Attach:** phone models and Android versions, screenshots of each page in each orientation, the theme used.

## Apple devices without a shared network (AWDL)

**What:** between a Mac and an iPhone or iPad running Luch, Luch browses and connects over Apple's peer-to-peer Wi-Fi
(AWDL) when they share no network, by link-local IPv6 on `awdl0`. Proven on loopback only. Repository:
[luch-mac](https://github.com/Luch-stream/luch-mac) ([docs/finding.md](https://github.com/Luch-stream/luch-mac/blob/main/docs/finding.md)).

**Report in:** luch-mac.

**Issue:** [luch-mac#2](https://github.com/Luch-stream/luch-mac/issues/2)

**Steps:**

1. A Mac with Luch.app and an iPhone or iPad with Luch's iOS app (not on the App Store yet: build it from `ios/` with
   your own Apple developer account).
2. Both with Wi-Fi on but on no common network (forget the network on one, or be away from any Wi-Fi).
3. On the Mac, Find Receivers: the iPad appears. Mirror the Mac's screen to it; then the iPad's screen to the Mac.
4. Run 10 minutes; then join both to the same Wi-Fi mid-run and note what happens.

**Pass:** the device appears without a network; mirroring starts, paired and encrypted; latency usable; joining a LAN
does not break the stream.

**Attach:** macOS and iOS/iPadOS versions, device models, Console.app logs filtered on `Luch` from both, a slow-motion
latency count.

## HDR in screen mirroring

**What:** a sender whose screen is in HDR sends HDR10 (HEVC Main10, PQ, BT.2020) when the receiver says its display
shows it, and the system's SDR rendering otherwise (PROTOCOL.md section 4, the rule in the parity spec `hdr.json`).
The Android receiver tells its decoder the colour. Never seen on a real HDR screen at both ends.

**Report in:** the sender's repository (luch-linux, luch-win, luch-mac); the receiver's side, luch-android.

**Issue:** [luch-linux#38](https://github.com/Luch-stream/luch-linux/issues/38)

**Steps:**

1. A sender with an HDR display, in HDR mode: Windows with HDR on, a Mac with an HDR (XDR) display, or Linux with a
   compositor driving the output in HDR. Turn on HDR mirroring where the sender has it as a setting.
2. A receiver on an HDR TV (Android TV with HDR10), and one on an SDR screen.
3. Mirror an HDR video (full screen) to each. Check the TV's own HDR indicator or info overlay.
4. Then SDR content, the desktop, while in HDR.

**Pass:** on the HDR TV, the TV switches to HDR, highlights are bright, colours are not washed out or oversaturated;
on the SDR screen, a normal-looking SDR picture (tone-mapped, not grey); the desktop's white is not blinding; no
flicker when switching.

**Attach:** the sender's OS and GPU, display model, the TV model and Android version, photos of both screens side by
side, the sender's log line with the `color` it sent.

## Sound on real outputs

**What:** Luch's sound playout and capture were measured in containers and simulators, where the timing is not
real. luch-linux's [docs/audio.md, "What needs real hardware"](https://github.com/Luch-stream/luch-linux/blob/main/docs/audio.md#what-needs-real-hardware)
lists them: the capture on a real desktop (PulseAudio and `LUCH_AUDIO_CAPTURE=pipewire`), the 20 ms device buffer of
`luch-recv`, Bluetooth sinks, and in-step playback on a real output. On Android, the AAudio output's reported delay
has not been checked against a microphone.

**Report in:** luch-linux (luch-recv, capture), luch-android (the TV's output).

**Issue:** [luch-linux#37](https://github.com/Luch-stream/luch-linux/issues/37)

**Steps:** mirror with sound to each receiver (Android TV, `luch-recv`, a Bluetooth speaker on Linux); play a click
track or a clapper video; film the screen and record the speaker at 240 fps; 30 minutes of music.

**Pass:** sound in step with the picture within one or two video frames; no crackle, gaps or drift over 30 minutes;
the delay the receiver reports matches the measured one within about 10 ms.

**Attach:** devices and outputs, the slow-motion clip and your frame count, the receiver's audio stats.

## Mac and Windows to TVs without Luch

**What:** the Mac and Windows apps send to Chromecasts and Google TVs, AirPlay TVs and speakers, Miracast and DLNA
TVs. Their tests run against luchd's fake devices; the real encoders (VideoToolbox, Media Foundation), WASAPI and real
TVs were not in them. Each repository has a step-by-step plan:
[luch-mac docs/other-tvs.md, "Real-device test plan"](https://github.com/Luch-stream/luch-mac/blob/main/docs/other-tvs.md#real-device-test-plan)
and [luch-win docs/other-tvs.md](https://github.com/Luch-stream/luch-win/blob/main/docs/other-tvs.md#what-is-still-windows-only-and-needs-a-real-pc-and-tv)
(`luch-win other` lists TVs without Luch and shows to one from a console).

**Report in:** luch-mac, luch-win.

**Issue:** [luch-mac#3](https://github.com/Luch-stream/luch-mac/issues/3), [luch-win#4](https://github.com/Luch-stream/luch-win/issues/4)

**Pass and attach:** as each plan says; at least the device model, the way taken, time to picture, sound in step, and
the logs.
