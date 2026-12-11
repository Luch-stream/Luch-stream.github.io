---
title: D-Bus API (Linux)
description: dev.luch.Luch1 — усе, що вміє luchd, для вашого застосунку, панелі чи віджета.
---

`luchd` володіє іменем **`dev.luch.Luch1`** на сеансовій шині та обслуговує один об’єкт, **`/dev/luch/Luch1`**, з одним
інтерфейсом, **`dev.luch.Luch1`**. Через нього працюють `luchctl`, розширення GNOME, віджет KDE, плитка Phosh і плагін
Decky для Steam Deck, тож ваш інтерфейс може робити все, що й вони.

```sh
gdbus introspect --session --dest dev.luch.Luch1 --object-path /dev/luch/Luch1
```

Повний довідник, кожен метод, сигнал і поле JSON:
**[docs/dbus.md](https://github.com/Luch-stream/luch-linux/blob/main/docs/dbus.md)**
([російською](https://github.com/Luch-stream/luch-linux/blob/main/docs/dbus.ru.md)).

## Швидкий старт

```sh
# приймачі
busctl --user call dev.luch.Luch1 /dev/luch/Luch1 dev.luch.Luch1 Receivers
# показати весь екран із найменшою затримкою, потім зупинити
busctl --user call dev.luch.Luch1 /dev/luch/Luch1 dev.luch.Luch1 Mirror ss "<id>" fast
busctl --user call dev.luch.Luch1 /dev/luch/Luch1 dev.luch.Luch1 StopMirror s "<id>"
# стежити за змінами
gdbus monitor --session --dest dev.luch.Luch1
```

## Основні виклики

| Область | Методи | Сигнали |
|---|---|---|
| Пошук телевізорів | `Receivers`, `Devices` (кожен ТБ, кожен спосіб, JSON), `Refresh`, `Find`, `AddReceiver`, `Direct`, `DirectOff` | `ReceiversChanged`, `FindProgress`, `DirectChanged` |
| Сполучення | `Pair`, `Pairing`, `Paired`, `Forget` | `PairChanged` |
| Показ екрана | `Mirror(id, source)`, `MirrorSized`, `StopMirror`, `Stats`, `Sources`, `Screens`, `Capabilities` | `MirrorProgress`, `MirrorFailed` |
| Групи | `MirrorGroup`, `AddToGroup`, `RemoveFromGroup`, `SetOffset` | |
| Медіа | `Cast(id, items, options)`, `MediaCmd`, `MediaState`, `StopCast`, `ShowControl`, `MoveShow` | `MediaStateChanged`, `ShowMoved` |
| Презентації | `Present`, `Annotate` | |
| Звук | `SetAudio`, `SetAudioFormat` | |
| Увімкнення | `Known`, `Wake`, `LearnWake`, `SetWake`, `Sleep` | |
| Рівні | `RefreshLevels` | `LevelsChanged` |
| ТБ просить екран | `ScreenAsks`, `AnswerScreenAsk` | `ScreenAsked` |
| Приймач у браузері | `WebClients`, `ApproveWeb`, `ForgetWeb` | `WebApproval` |
| Звіти | `Reports`, `Report`, `SendReport`, `TvReports` | `ReportStarted` |
| Робочий стіл | `Integrations`, `InstallIntegration`, `RemoveIntegration` | `IntegrationsChanged` |

Властивості: `LocalAudio`, `LocalInStep`, `Quiet`, `WatchDevice`, `Update`, `UpdateCheck`, `SenderId`, `WebUrl`,
`TrayIcon`, `DefaultAudioFormat`.

`source` у `Mirror` — це `fast` (KMS, найменша затримка), `monitor`, `window`, `virtual`, `audio` або на X11
`monitor:NAME` / `window:XID` з `Screens`. `options` у `Cast` — це JSON: `title`, `start`, `paused`, `rate`, `subs`,
`via` (`direct`, `sender`, `browser`), `headers`, `transport` (`luch`, `cast`, `dlna`) та інші.
