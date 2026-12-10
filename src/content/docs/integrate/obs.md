---
title: OBS plugin internals
description: How the Luch Receiver for OBS is built - a Rust receiver core with a C ABI under a C plugin.
---

```text
sender ── TLS control, UDP media ──> core/ (Rust staticlib)            src/ (C, the OBS plugin)
                                     luch-recv's network side    ──>   FFmpeg decode ──> obs_source_output_video
                                     (pinned luch-linux commit)  ──>   PCM, 5 ms     ──> obs_source_output_audio
                                     mDNS announcement (mdns-sd) ──>   state         ──> the properties
```

- **`core/`** is luch-linux's `luch-recv` without GStreamer and D-Bus (`default-features = false`), at the commit
  `core/Cargo.toml` pins: control, pairing, TLS, sealed media, sessions and the sound's playout are the Linux
  receiver's own code. It adds C callbacks for the picture and sound, the code and state for the properties, and its
  own mDNS responder (Avahi is not reachable from OBS's Flatpak, nor on Windows and macOS). Its C ABI:
  [`core/include/luch_core.h`](https://github.com/Luch-stream/luch-obs/blob/main/core/include/luch_core.h).
- **`src/`** is the plugin in C: the source, its properties, the FFmpeg decoder (VA-API when there is one). Each
  picture goes to OBS as soon as it is decoded: an unbuffered async source with the sender's timestamps.
- Only OBS's entry points (`obs_module_*`) are exported; the Rust standard library stays inside the module.

## Build and test

```sh
cmake -S . -B build -DCMAKE_BUILD_TYPE=RelWithDebInfo -DCMAKE_INSTALL_PREFIX=/usr
cmake --build build && sudo cmake --install build
cargo test --manifest-path core/Cargo.toml      # the core, end to end through its C ABI
```

The smoke test starts a real, headless libobs (Xvfb, Mesa), loads the module, and has a sender pair and mirror into
it; it passes once the source is the stream's size and the mixer has the tone. CI runs both on Ubuntu 24.04 with OBS 30,
and each release is installed and mirrored into on fresh Ubuntu, Fedora, Arch, ALT and OBS's Flatpak before it is
published. [Repository](https://github.com/Luch-stream/luch-obs).
