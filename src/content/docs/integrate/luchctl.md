---
title: luchctl and the CLIs
description: Every Luch feature from a terminal - luchctl on Linux and macOS, luch-win on Windows.
---

Everything the menus do is also a command. `luchctl` on Linux and macOS share their words; `luch-win` on Windows has
its own.

## Linux and macOS: `luchctl`

On Linux it talks to `luchd` over D-Bus. On macOS Luch.app links it into Homebrew's `bin` at every launch, with Tab
completion for zsh, bash and fish, and it talks to the app over a Unix socket. Run with no arguments on Linux for an
interactive screen.

![luchctl: receivers and live latency](../../../assets/shots/linux-luchctl.png)

### Find and connect

```sh
luchctl list                              # receivers on the network
luchctl refresh                           # look again now
luchctl find                              # mDNS gets nowhere: every address, Bluetooth, the TV's sound, its QR code
luchctl add 192.168.1.20                  # a receiver by address ([2001:db8::20]:47800 for IPv6) or QR link
luchctl direct "Living room TV"           # no common network: join the TV's own Wi-Fi Direct, back after
luchctl pair | paired | forget "TV"       # pairing
luchctl known                             # every receiver seen, on or off, and how to wake it
luchctl wake "TV" [learn]                 # turn it on; learn its remote's Bluetooth power signal
luchctl sleep                             # standby
luchctl info                              # the receiver's Android and what works worse on it
```

### Show

```sh
luchctl mirror                            # the only receiver, fast mode
luchctl mirror "TV" window                # fast | monitor | window | virtual | audio
luchctl mirror "TV" --way airplay         # another way than the automatic one (luchctl ways "TV")
luchctl stats                             # live latency, fps, bitrate
luchctl stop
luchctl cast film.mkv film.en.srt         # the TV plays the file itself
luchctl cast https://example.com/v.m3u8 --relay
luchctl media [pause|play|toggle|seek 1:30|skip -10|rate 1.5|audio a2|sub s0|sub off|watch]
luchctl volume 30 | page next | blank on
luchctl present talk.odp                  # slides on the TV, presenter view here
luchctl move "Bedroom TV"                 # move the show
luchctl group watch "TV" Kitchen Den --source audio
luchctl group add Den | group remove Kitchen | offset Kitchen 40
```

### Settings and more

```sh
luchctl audio sync | audio format pcm     # sound: auto | on | off | sync; format: auto | opus | pcm
luchctl receive on                        # this computer as a receiver
luchctl web                               # browsers allowed to watch through the web receiver
luchctl browser install                   # connect the browser extension
luchctl report "HEVC stutters" [--send]   # a problem report
luchctl reports [auto off]                # the TVs' crash reports; automatic crash reports off
luchctl update [check|now|off]            # updates
luchctl latency on | latency analyze clip.mov   # the latency lab
luchctl desktop | tray on|off|auto        # Linux: desktop integration, tray icon
```

On a Mac, `luchctl` talks to Luch.app over `~/Library/Application Support/Luch/control.sock`: JSON, one request and
one answer per line (`{"cmd":"receivers"}`). It is the stand-in for Linux's D-Bus API; `luchctl` is the thin client
over it (`Sources/LuchLocal` in luch-mac).

## Windows: `luch-win`

```text
luch-win list [--scan]                 the TVs on this network
luch-win add LINK|IP[:PORT]            add a TV by its QR link (luch://connect?...) or address
luch-win mirror --to IP [--guest] [--no-sound] [--input]
        [--sound-format auto|opus|pcm] [--quality auto|720p|1080p|2k|4k] [--bitrate 20M]
        [--codec avc|hevc|av1] [--size WxH] [--output N] [--window TITLE|HWND]
luch-win windows                       the windows --window can show
luch-win group IP[=video|audio|both] IP[=ROLE]... [--music] [--mode watch|interactive] [--calibrate] [--here]
luch-win cast --to IP FILE...          photos, a video, a sound or a PDF
luch-win present --to IP FILE...       slides with the presenter view
luch-win sound --to IP                 the TV as this PC's speaker
luch-win volume up|down|mute|unmute|0..100 --to IP
luch-win sleep --to IP                 turn the TV off
luch-win wake [TV [set mac|ble VALUE]] turn a TV on
luch-win reports [--log [--keep-names]]
luch-win report [--file F]... [--join ID] TEXT
luch-win browser install|uninstall [--all-users]
luch-win update [--check]
luch-win diag                          what the graphics cards and monitors allow
luch-win receive [--name NAME] [--port N] [--tls-port N] [--media-port N] [--prefer-pcm]
luch-win web [--port N] [--bind IP]    the web receiver
```
