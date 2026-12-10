---
title: D-Bus API (Linux)
description: dev.luch.Luch1 - всё, что умеет luchd, для вашего приложения, панели или виджета.
---

`luchd` владеет именем **`dev.luch.Luch1`** на сессионной шине и обслуживает один объект, **`/dev/luch/Luch1`**, с
одним интерфейсом, **`dev.luch.Luch1`**. Через него работают `luchctl`, расширение GNOME, виджет KDE, плитка Phosh и
плагин Decky для Steam Deck, так что ваш интерфейс может делать всё то же, что и они.

```sh
gdbus introspect --session --dest dev.luch.Luch1 --object-path /dev/luch/Luch1
```

Полный справочник, каждый метод, сигнал и поле JSON:
**[docs/dbus.md](https://github.com/Luch-stream/luch-linux/blob/main/docs/dbus.md)**
([по-русски](https://github.com/Luch-stream/luch-linux/blob/main/docs/dbus.ru.md)).

## Быстрый старт

```sh
# приёмники
busctl --user call dev.luch.Luch1 /dev/luch/Luch1 dev.luch.Luch1 Receivers
# показать весь экран с наименьшей задержкой, затем остановить
busctl --user call dev.luch.Luch1 /dev/luch/Luch1 dev.luch.Luch1 Mirror ss "<id>" fast
busctl --user call dev.luch.Luch1 /dev/luch/Luch1 dev.luch.Luch1 StopMirror s "<id>"
# следить за изменениями
gdbus monitor --session --dest dev.luch.Luch1
```

## Основные вызовы

| Область | Методы | Сигналы |
|---|---|---|
| Поиск ТВ | `Receivers`, `Devices` (каждый ТВ, каждый способ, JSON), `Refresh`, `Find`, `AddReceiver`, `Direct`, `DirectOff` | `ReceiversChanged`, `FindProgress`, `DirectChanged` |
| Сопряжение | `Pair`, `Pairing`, `Paired`, `Forget` | `PairChanged` |
| Повтор экрана | `Mirror(id, source)`, `MirrorSized`, `StopMirror`, `Stats`, `Sources`, `Screens`, `Capabilities` | `MirrorProgress`, `MirrorFailed` |
| Группы | `MirrorGroup`, `AddToGroup`, `RemoveFromGroup`, `SetOffset` | |
| Медиа | `Cast(id, items, options)`, `MediaCmd`, `MediaState`, `StopCast`, `ShowControl`, `MoveShow` | `MediaStateChanged`, `ShowMoved` |
| Презентации | `Present`, `Annotate` | |
| Звук | `SetAudio`, `SetAudioFormat` | |
| Включение | `Known`, `Wake`, `LearnWake`, `SetWake`, `Sleep` | |
| Уровни | `RefreshLevels` | `LevelsChanged` |
| ТВ просит экран | `ScreenAsks`, `AnswerScreenAsk` | `ScreenAsked` |
| Веб-приёмник | `WebClients`, `ApproveWeb`, `ForgetWeb` | `WebApproval` |
| Отчёты | `Reports`, `Report`, `SendReport`, `TvReports` | `ReportStarted` |
| Рабочий стол | `Integrations`, `InstallIntegration`, `RemoveIntegration` | `IntegrationsChanged` |

Свойства: `LocalAudio`, `LocalInStep`, `Quiet`, `WatchDevice`, `Update`, `UpdateCheck`, `SenderId`, `WebUrl`,
`TrayIcon`, `DefaultAudioFormat`.

`source` у `Mirror` бывает `fast` (KMS, наименьшая задержка), `monitor`, `window`, `virtual`, `audio`, а на X11
`monitor:NAME` / `window:XID` из `Screens`. `options` у `Cast` задаются в JSON: `title`, `start`, `paused`, `rate`,
`subs`, `via` (`direct`, `sender`, `browser`), `headers`, `transport` (`luch`, `cast`, `dlna`) и другие.
