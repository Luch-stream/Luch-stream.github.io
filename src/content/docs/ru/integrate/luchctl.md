---
title: luchctl и CLI
description: Каждая функция Луча из терминала - luchctl на Linux и macOS, luch-win на Windows.
---

Всё, что делают меню, есть и в виде команд. `luchctl` на Linux и macOS понимает одни и те же слова; у `luch-win` на
Windows свои.

## Linux и macOS: `luchctl`

На Linux он общается с `luchd` по D-Bus. На macOS Luch.app при каждом запуске ставит на него ссылку в `bin` Homebrew,
с дополнением по Tab для zsh, bash и fish, и общается с приложением через Unix-сокет. На Linux без аргументов он
открывает интерактивный экран.

![luchctl: приёмники и задержка в реальном времени](../../../../assets/shots/linux-luchctl.png)

### Найти и подключиться

```sh
luchctl list                              # приёмники в сети
luchctl refresh                           # поискать ещё раз сейчас
luchctl find                              # mDNS не помог: все адреса, Bluetooth, звук ТВ, его QR-код
luchctl add 192.168.1.20                  # приёмник по адресу ([2001:db8::20]:47800 для IPv6) или QR-ссылке
luchctl direct "Living room TV"           # общей сети нет: подключиться к Wi-Fi Direct самого ТВ и потом вернуться
luchctl pair | paired | forget "TV"       # сопряжение
luchctl known                             # все знакомые приёмники, включённые и нет, и как их будить
luchctl wake "TV" [learn]                 # включить; запомнить Bluetooth-сигнал питания с пульта
luchctl sleep                             # режим ожидания
luchctl info                              # Android на приёмнике и что на нём работает хуже
```

### Показ

```sh
luchctl mirror                            # единственный приёмник, режим fast
luchctl mirror "TV" window                # fast | monitor | window | virtual | audio
luchctl mirror "TV" --way airplay         # другой способ вместо автоматического (luchctl ways "TV")
luchctl stats                             # задержка, fps, битрейт в реальном времени
luchctl stop
luchctl cast film.mkv film.en.srt         # ТВ сам играет файл
luchctl cast https://example.com/v.m3u8 --relay
luchctl media [pause|play|toggle|seek 1:30|skip -10|rate 1.5|audio a2|sub s0|sub off|watch]
luchctl volume 30 | page next | blank on
luchctl present talk.odp                  # слайды на ТВ, режим докладчика здесь
luchctl move "Bedroom TV"                 # перенести показ
luchctl group watch "TV" Kitchen Den --source audio
luchctl group add Den | group remove Kitchen | offset Kitchen 40
```

### Настройки и прочее

```sh
luchctl audio sync | audio format pcm     # звук: auto | on | off | sync; формат: auto | opus | pcm
luchctl receive on                        # этот компьютер как приёмник
luchctl web                               # браузеры, которым можно смотреть через веб-приёмник
luchctl browser install                   # подключить расширение для браузера
luchctl report "HEVC stutters" [--send]   # отчёт о проблеме
luchctl reports [auto off]                # отчёты о сбоях с ТВ; выключить автоматические отчёты о сбоях
luchctl update [check|now|off]            # обновления
luchctl latency on | latency analyze clip.mov   # лаборатория задержки
luchctl desktop | tray on|off|auto        # Linux: интеграция с рабочим столом, значок в трее
```

На Mac `luchctl` общается с Luch.app через `~/Library/Application Support/Luch/control.sock`: JSON, один запрос и один
ответ на строку (`{"cmd":"receivers"}`). Это замена D-Bus API из Linux; `luchctl` лишь тонкий клиент поверх него
(`Sources/LuchLocal` в luch-mac).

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
