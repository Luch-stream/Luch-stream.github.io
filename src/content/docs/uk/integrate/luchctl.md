---
title: luchctl і CLI
description: Кожна функція Luch із термінала - luchctl на Linux і macOS, luch-win на Windows.
---

Усе, що роблять меню, є й у вигляді команд. `luchctl` на Linux і macOS розуміє ті самі слова; у `luch-win` на Windows —
власні.

## Linux і macOS: `luchctl`

На Linux він спілкується з `luchd` через D-Bus. На macOS Luch.app під час кожного запуску створює на нього посилання в
`bin` Homebrew, з доповненням по Tab для zsh, bash і fish, і він спілкується із застосунком через Unix-сокет. На Linux
запустіть його без аргументів, щоб відкрити інтерактивний екран.

![luchctl: приймачі та затримка в реальному часі](../../../../assets/shots/linux-luchctl.png)

### Знайти та підключитися

```sh
luchctl list                              # приймачі в мережі
luchctl refresh                           # пошукати ще раз зараз
luchctl find                              # mDNS не допоміг: усі адреси, Bluetooth, звук телевізора, його QR-код
luchctl add 192.168.1.20                  # приймач за адресою ([2001:db8::20]:47800 для IPv6) або QR-посиланням
luchctl direct "Living room TV"           # спільної мережі немає: увійти у Wi-Fi Direct самого телевізора й потім повернутися
luchctl pair | paired | forget "TV"       # сполучення
luchctl known                             # усі бачені приймачі, увімкнені чи ні, і як їх увімкнути
luchctl wake "TV" [learn]                 # увімкнути; запам’ятати Bluetooth-сигнал живлення пульта
luchctl sleep                             # режим очікування
luchctl info                              # версія Android на приймачі та що на ньому працює гірше
```

### Показати

```sh
luchctl mirror                            # єдиний приймач, режим fast
luchctl mirror "TV" window                # fast | monitor | window | virtual | audio
luchctl mirror "TV" --way airplay         # інший спосіб замість автоматичного (luchctl ways "TV")
luchctl stats                             # затримка, fps, бітрейт у реальному часі
luchctl stop
luchctl cast film.mkv film.en.srt         # телевізор сам відтворює файл
luchctl cast https://example.com/v.m3u8 --relay
luchctl media [pause|play|toggle|seek 1:30|skip -10|rate 1.5|audio a2|sub s0|sub off|watch]
luchctl volume 30 | page next | blank on
luchctl present talk.odp                  # слайди на ТБ, вигляд доповідача тут
luchctl move "Bedroom TV"                 # перенести показ
luchctl group watch "TV" Kitchen Den --source audio
luchctl group add Den | group remove Kitchen | offset Kitchen 40
```

### Налаштування та інше

```sh
luchctl audio sync | audio format pcm     # звук: auto | on | off | sync; формат: auto | opus | pcm
luchctl receive on                        # цей комп’ютер як приймач
luchctl web                               # браузери, яким дозволено дивитися через приймач у браузері
luchctl browser install                   # під’єднати розширення браузера
luchctl report "HEVC stutters" [--send]   # звіт про проблему
luchctl reports [auto off]                # звіти про збої з телевізорів; вимкнути автоматичні звіти про збої
luchctl update [check|now|off]            # оновлення
luchctl latency on | latency analyze clip.mov   # лабораторія затримки
luchctl desktop | tray on|off|auto        # Linux: вбудовування в робочий стіл, значок у треї
```

На Mac `luchctl` спілкується з Luch.app через `~/Library/Application Support/Luch/control.sock`: JSON, один запит і одна
відповідь на рядок (`{"cmd":"receivers"}`). Це заміна D-Bus API з Linux; `luchctl` — лише тонкий клієнт поверх нього
(`Sources/LuchLocal` у luch-mac).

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
