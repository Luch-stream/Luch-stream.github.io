---
title: Як влаштований плагін OBS
description: Як побудовано приймач Luch для OBS - ядро приймача на Rust із C ABI під плагіном на C.
---

```text
sender ── TLS control, UDP media ──> core/ (Rust staticlib)            src/ (C, the OBS plugin)
                                     luch-recv's network side    ──>   FFmpeg decode ──> obs_source_output_video
                                     (pinned luch-linux commit)  ──>   PCM, 5 ms     ──> obs_source_output_audio
                                     mDNS announcement (mdns-sd) ──>   state         ──> the properties
```

- **`core/`** — це `luch-recv` із luch-linux без GStreamer і D-Bus (`default-features = false`), на коміті, який закріплено
  в `core/Cargo.toml`: керування, сполучення, TLS, запечатані медіа, сеанси та відтворення звуку — це власний код приймача
  для Linux. Ядро додає C-колбеки для картинки та звуку, код і стан для властивостей та власний mDNS-відповідач (Avahi
  недоступний із Flatpak-версії OBS, а також на Windows і macOS). Його C ABI:
  [`core/include/luch_core.h`](https://github.com/Luch-stream/luch-obs/blob/main/core/include/luch_core.h).
- **`src/`** — це плагін на C: джерело, його властивості, декодер FFmpeg (VA-API, коли він є). Кожен кадр іде в OBS, щойно
  декодований: асинхронне джерело без буфера з мітками часу відправника.
- Експортуються лише точки входу OBS (`obs_module_*`); стандартна бібліотека Rust лишається всередині модуля.

## Збірка та тести

```sh
cmake -S . -B build -DCMAKE_BUILD_TYPE=RelWithDebInfo -DCMAKE_INSTALL_PREFIX=/usr
cmake --build build && sudo cmake --install build
cargo test --manifest-path core/Cargo.toml      # ядро, наскрізний тест через його C ABI
```

Smoke-тест запускає справжній libobs без екрана (Xvfb, Mesa), завантажує модуль, а відправник сполучається з ним і
показує в нього екран; тест пройдено, коли розмір джерела збігається з потоком, а в мікшері є тон. CI запускає обидва на
Ubuntu 24.04 з OBS 30, а кожен реліз перед публікацією встановлюють на чисті Ubuntu, Fedora, Arch, ALT і Flatpak-версію
OBS та показують у нього екран. [Репозиторій](https://github.com/Luch-stream/luch-obs).
