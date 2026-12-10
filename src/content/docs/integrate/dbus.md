---
title: D-Bus API (Linux)
description: dev.luch.Luch1 - everything luchd does, for your own app, panel or widget.
---

`luchd` owns **`dev.luch.Luch1`** on the session bus and serves one object, **`/dev/luch/Luch1`**, with one interface,
**`dev.luch.Luch1`**. `luchctl`, the GNOME extension, the KDE widget, the Phosh tile and the Steam Deck's Decky plugin
all go through it, so your front-end can do everything they do.

```sh
gdbus introspect --session --dest dev.luch.Luch1 --object-path /dev/luch/Luch1
```

The full reference, every method, signal and JSON field:
**[docs/dbus.md](https://github.com/Luch-stream/luch-linux/blob/main/docs/dbus.md)**
([по-русски](https://github.com/Luch-stream/luch-linux/blob/main/docs/dbus.ru.md)).

## Quick start

```sh
# the receivers
busctl --user call dev.luch.Luch1 /dev/luch/Luch1 dev.luch.Luch1 Receivers
# mirror the whole screen with the lowest latency, then stop
busctl --user call dev.luch.Luch1 /dev/luch/Luch1 dev.luch.Luch1 Mirror ss "<id>" fast
busctl --user call dev.luch.Luch1 /dev/luch/Luch1 dev.luch.Luch1 StopMirror s "<id>"
# watch for changes
gdbus monitor --session --dest dev.luch.Luch1
```

## The main calls

| Area | Methods | Signals |
|---|---|---|
| Finding TVs | `Receivers`, `Devices` (every TV, every way, JSON), `Refresh`, `Find`, `AddReceiver`, `Direct`, `DirectOff` | `ReceiversChanged`, `FindProgress`, `DirectChanged` |
| Pairing | `Pair`, `Pairing`, `Paired`, `Forget` | `PairChanged` |
| Mirroring | `Mirror(id, source)`, `MirrorSized`, `StopMirror`, `Stats`, `Sources`, `Screens`, `Capabilities` | `MirrorProgress`, `MirrorFailed` |
| Groups | `MirrorGroup`, `AddToGroup`, `RemoveFromGroup`, `SetOffset` | |
| Media | `Cast(id, items, options)`, `MediaCmd`, `MediaState`, `StopCast`, `ShowControl`, `MoveShow` | `MediaStateChanged`, `ShowMoved` |
| Presenting | `Present`, `Annotate` | |
| Sound | `SetAudio`, `SetAudioFormat` | |
| Waking | `Known`, `Wake`, `LearnWake`, `SetWake`, `Sleep` | |
| Levels | `RefreshLevels` | `LevelsChanged` |
| The TV asks | `ScreenAsks`, `AnswerScreenAsk` | `ScreenAsked` |
| Web receiver | `WebClients`, `ApproveWeb`, `ForgetWeb` | `WebApproval` |
| Reports | `Reports`, `Report`, `SendReport`, `TvReports` | `ReportStarted` |
| Desktop | `Integrations`, `InstallIntegration`, `RemoveIntegration` | `IntegrationsChanged` |

Properties: `LocalAudio`, `LocalInStep`, `Quiet`, `WatchDevice`, `Update`, `UpdateCheck`, `SenderId`, `WebUrl`,
`TrayIcon`, `DefaultAudioFormat`.

`Mirror`'s `source` is `fast` (KMS, the lowest delay), `monitor`, `window`, `virtual`, `audio`, or on X11
`monitor:NAME` / `window:XID` from `Screens`. `Cast`'s `options` is JSON: `title`, `start`, `paused`, `rate`, `subs`,
`via` (`direct`, `sender`, `browser`), `headers`, `transport` (`luch`, `cast`, `dlna`) and more.
