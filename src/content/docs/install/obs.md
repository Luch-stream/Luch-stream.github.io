---
title: OBS Studio
description: Add a Luch Receiver source to OBS, and mirror any phone or computer straight into your scene.
---

Luch for OBS is a source that is a Luch receiver. Add **Luch Receiver** to a scene and it shows up on your home network
like a Luch TV: *OBS: (source name) · Luch*. Any Luch sender (an Android phone, a Mac, Windows, Linux, the browser
extension) mirrors into it, picture and sound, with game-streaming delay.

<div class="downloads">
  <a href="https://github.com/Luch-stream/luch-obs/releases/latest">Download for OBS</a>
  <a href="https://github.com/Luch-stream/luch-obs">Source</a>
</div>

OBS Studio 30 or newer on Linux, x86_64 or aarch64. Windows and macOS are next.

## Install

Take the file for your system from the [latest release](https://github.com/Luch-stream/luch-obs/releases/latest)
(on ARM, the `aarch64` files, `arm64` for the `.deb`):

```sh
# OBS from Flathub (x86_64)
flatpak install --user luch-receiver-<version>-flatpak-x86_64.flatpak
# Ubuntu, Debian, Linux Mint
sudo apt install ./obs-luch-receiver_<version>_amd64.deb
# Fedora / openSUSE / ALT
sudo dnf install ./obs-luch-receiver-<version>-1.x86_64.rpm
sudo zypper install ./obs-luch-receiver-<version>-1.x86_64.rpm
sudo apt-get install ./obs-luch-receiver-<version>-1.x86_64.rpm
# any distribution, no root
tar xzf luch-receiver-<version>-linux-x86_64.tar.gz
sh luch-receiver-<version>-linux-x86_64/install.sh
```

`SHA256SUMS` in the release lists every file's checksum. The plugin carries its own decoders, so it loads in any
distribution's OBS.

## First run

Restart OBS and add a source: **+ → Luch Receiver**. On your phone or computer, pick *OBS: (source name)* like any TV.
The first time, the sender asks for a code: it is in the source's properties (and in OBS's log).

[Using it](/use/obs/) · [How it is made](/integrate/obs/)
