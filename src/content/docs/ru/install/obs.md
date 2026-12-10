---
title: OBS Studio
description: Добавьте в OBS источник Luch Receiver и выводите любой телефон или компьютер прямо в сцену.
---

Луч для OBS это источник и одновременно приёмник Луча. Добавьте **Luch Receiver** в сцену, и он появится в
домашней сети как телевизор с Лучом: *OBS: (имя источника) · Luch*. Любой отправитель Луча (телефон на Android, Mac,
Windows, Linux, расширение браузера) показывает в него экран, картинку и звук, с задержкой как в игровом стриминге.

<div class="downloads">
  <a href="https://github.com/Luch-stream/luch-obs/releases/latest">Скачать для OBS</a>
  <a href="https://github.com/Luch-stream/luch-obs">Исходники</a>
</div>

OBS Studio 30 или новее на Linux, x86_64 или aarch64. Windows и macOS на очереди.

## Установка

Возьмите файл для своей системы из [последнего релиза](https://github.com/Luch-stream/luch-obs/releases/latest)
(на ARM файлы `aarch64`, для `.deb` это `arm64`):

```sh
# OBS из Flathub (x86_64)
flatpak install --user luch-receiver-<version>-flatpak-x86_64.flatpak
# Ubuntu, Debian, Linux Mint
sudo apt install ./obs-luch-receiver_<version>_amd64.deb
# Fedora / openSUSE / ALT
sudo dnf install ./obs-luch-receiver-<version>-1.x86_64.rpm
sudo zypper install ./obs-luch-receiver-<version>-1.x86_64.rpm
sudo apt-get install ./obs-luch-receiver-<version>-1.x86_64.rpm
# любой дистрибутив, без root
tar xzf luch-receiver-<version>-linux-x86_64.tar.gz
sh luch-receiver-<version>-linux-x86_64/install.sh
```

В `SHA256SUMS` из релиза есть контрольные суммы всех файлов. Плагин несёт свои декодеры, поэтому загружается в OBS
любого дистрибутива.

## Первый запуск

Перезапустите OBS и добавьте источник: **+ → Luch Receiver**. На телефоне или компьютере выберите *OBS: (имя
источника)*, как любой телевизор. В первый раз отправитель попросит код: он есть в свойствах источника (и в журнале OBS).

[Как пользоваться](/ru/use/obs/) · [Как это устроено](/ru/integrate/obs/)
