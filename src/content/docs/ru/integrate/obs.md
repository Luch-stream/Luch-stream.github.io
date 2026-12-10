---
title: Как устроен плагин OBS
description: Как сделан приёмник Луча для OBS - ядро приёмника на Rust с C ABI под плагином на C.
---

```text
sender ── TLS control, UDP media ──> core/ (Rust staticlib)            src/ (C, the OBS plugin)
                                     luch-recv's network side    ──>   FFmpeg decode ──> obs_source_output_video
                                     (pinned luch-linux commit)  ──>   PCM, 5 ms     ──> obs_source_output_audio
                                     mDNS announcement (mdns-sd) ──>   state         ──> the properties
```

- **`core/`** — это `luch-recv` из luch-linux без GStreamer и D-Bus (`default-features = false`), на том коммите,
  который закреплён в `core/Cargo.toml`: управление, сопряжение, TLS, запечатанные медиа, сеансы и воспроизведение
  звука здесь собственный код приёмника для Linux. Ядро добавляет C-колбэки для картинки и звука, код и состояние для
  свойств и свой mDNS-ответчик (Avahi недоступен из Flatpak-версии OBS, а также на Windows и macOS). Его C ABI:
  [`core/include/luch_core.h`](https://github.com/Luch-stream/luch-obs/blob/main/core/include/luch_core.h).
- **`src/`** — сам плагин на C: источник, его свойства, декодер FFmpeg (VA-API, если есть). Каждый кадр уходит в OBS
  сразу после декодирования: асинхронный источник без буфера, с метками времени отправителя.
- Экспортируются только точки входа OBS (`obs_module_*`); стандартная библиотека Rust остаётся внутри модуля.

## Сборка и тесты

```sh
cmake -S . -B build -DCMAKE_BUILD_TYPE=RelWithDebInfo -DCMAKE_INSTALL_PREFIX=/usr
cmake --build build && sudo cmake --install build
cargo test --manifest-path core/Cargo.toml      # ядро, сквозной тест через его C ABI
```

Smoke-тест запускает настоящий libobs без экрана (Xvfb, Mesa), загружает модуль, а отправитель сопрягается с ним и
показывает в него экран; тест проходит, когда размер источника совпал с потоком, а в микшере есть тон. CI гоняет оба
теста на Ubuntu 24.04 с OBS 30, а каждый релиз перед публикацией ставится на чистые Ubuntu, Fedora, Arch, ALT и
Flatpak-версию OBS, и в него показывают экран. [Репозиторий](https://github.com/Luch-stream/luch-obs).
