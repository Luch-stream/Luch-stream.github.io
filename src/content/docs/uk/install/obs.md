---
title: OBS Studio
description: Додайте в OBS джерело Luch Receiver і виводьте будь-який телефон чи комп’ютер просто у свою сцену.
---

Luch для OBS — це джерело, яке водночас є приймачем Luch. Додайте **Luch Receiver** у сцену, і він з’явиться у вашій
домашній мережі як телевізор із Luch: *OBS: (назва джерела) · Luch*. Будь-який відправник Luch (телефон з Android, Mac,
Windows, Linux, розширення браузера) показує в нього свій екран, картинку та звук, із затримкою як в ігровому стрімінгу.

<div class="downloads">
  <a href="https://github.com/Luch-stream/luch-obs/releases/latest">Завантажити для OBS</a>
  <a href="https://github.com/Luch-stream/luch-obs">Вихідний код</a>
</div>

OBS Studio 30 або новіший на Linux, x86_64 чи aarch64. Windows і macOS — наступні.

## Встановлення

Візьміть файл для своєї системи з [останнього релізу](https://github.com/Luch-stream/luch-obs/releases/latest)
(на ARM — файли `aarch64`, для `.deb` це `arm64`):

```sh
# OBS з Flathub (x86_64)
flatpak install --user luch-receiver-<version>-flatpak-x86_64.flatpak
# Ubuntu, Debian, Linux Mint
sudo apt install ./obs-luch-receiver_<version>_amd64.deb
# Fedora / openSUSE / ALT
sudo dnf install ./obs-luch-receiver-<version>-1.x86_64.rpm
sudo zypper install ./obs-luch-receiver-<version>-1.x86_64.rpm
sudo apt-get install ./obs-luch-receiver-<version>-1.x86_64.rpm
# будь-який дистрибутив, без root
tar xzf luch-receiver-<version>-linux-x86_64.tar.gz
sh luch-receiver-<version>-linux-x86_64/install.sh
```

У `SHA256SUMS` з релізу перелічено контрольні суми всіх файлів. Плагін містить власні декодери, тому завантажується в OBS
будь-якого дистрибутива.

## Перший запуск

Перезапустіть OBS і додайте джерело: **+ → Luch Receiver**. На телефоні чи комп’ютері виберіть *OBS: (назва джерела)*,
як будь-який телевізор. Першого разу відправник попросить код: він є у властивостях джерела (і в журналі OBS).

[Як користуватися](/uk/use/obs/) · [Як це влаштовано](/uk/integrate/obs/)
