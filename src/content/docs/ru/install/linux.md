---
title: Linux
description: Установите Луч на любой Linux одной строкой и показывайте экран на телевизоре.
---

Луч для Linux всё равно, какой у вас дистрибутив и рабочий стол. Ставится он одной строкой, а дальше обновляется сам.

<div class="downloads">
  <a href="https://github.com/Luch-stream/luch-linux/releases/latest">Все релизы</a>
  <a href="https://github.com/Luch-stream/luch-linux">Исходники</a>
</div>

## Установка

Откройте терминал, вставьте эту строку и нажмите Enter. Один раз она спросит пароль.

```sh
curl -fsSL https://github.com/Luch-stream/luch-linux/releases/latest/download/install.sh | sh
```

Затем откройте **Луч** на телевизоре, откройте **Луч** в меню приложений и выберите телевизор.

Пароль нужен для того, что может сделать только система: поставить недостающие пакеты, разрешить быстрому режиму
читать экран, включить поиск устройств в сети и настроить файрвол. Если отказаться, Луч всё равно установится, только
без быстрого режима.

## Что вы получите

На любом рабочем столе: окно Луча (приёмники, показ экрана, настройки; на английском, украинском и русском), значок в
системном трее и `luchctl` в терминале.

Где захотите, через **Settings → Desktop integration** в окне:

| Интеграция | Что это |
|---|---|
| GNOME Shell | **Луч** в быстрых настройках: нажатие показывает экран, стрелка открывает список всех ТВ и режимов |
| KDE Plasma | виджет в системном трее или на панели |
| Phosh (телефоны на Linux) | плитка **Луч** в быстрых настройках |
| GNOME Files, Dolphin | *Показать на ТВ* по правому щелчку на файле |

![Меню в правом верхнем углу: Луч, с телевизором в гостиной и проектором в спальне](../../../../assets/shots/linux-menu.png)

## Что нужно

- Для **быстрого** режима (fast, самая малая задержка): Mesa EGL и кодировщик VA-API (Intel, AMD), NVENC на NVIDIA или
  программный H.264 (`libx264` или `libopenh264`).
- Для режимов **monitor**, **window** и **virtual**: GNOME или KDE Plasma на Wayland (портал записи экрана); на X11 без
  этого портала (Cinnamon, MATE, Xfce, i3) Луч снимает картинку прямо с X-сервера.
- `avahi-daemon`, PipeWire, GStreamer 1.24 или новее, FFmpeg 6.1 или новее. Чего не хватает, установщик поставит сам.

## Пакеты

Для ALT Linux есть RPM: `luch` (ядро, ничего от GNOME или KDE) и отдельные пакеты для каждого рабочего стола
(`gnome-shell-extension-luch`, `plasma-applet-luch`, `luch-phosh`, `luch-nautilus`, `luch-dolphin`). В ALT Atomic Niri
Луч есть из коробки. Архивы релизов есть для x86_64 и aarch64.

Собрать из исходников: `git clone https://github.com/Luch-stream/luch-linux && cd luch-linux && ./install.sh`
([подробнее о сборке](https://github.com/Luch-stream/luch-linux)).

## NixOS

Репозиторий — это flake с модулем NixOS:

```nix
{
  inputs.luch.url = "github:Luch-stream/luch-linux";

  imports = [ inputs.luch.nixosModules.default ];
  services.luch = {
    enable = true;
    # users = [ "alice" ];        # в группы video и render (быстрый режим, VA-API)
    # receive.enable = true;      # этот компьютер ещё и приёмник
  };
}
```

Он ставит Луч с разрешением для быстрого режима, luchd как пользовательскую службу, Avahi, порты в файрволе и разрешение
на Wi-Fi Direct. Обновляется Луч тогда через `nixos-rebuild`, а не сам. `nix build github:Luch-stream/luch-linux`
собирает только пакет ([подробнее](https://github.com/Luch-stream/luch-linux/blob/main/docs/building.md#nixos)).

## Обновления

Раз в день luchd спрашивает у GitHub последний релиз; ничего об этом компьютере вместе с вопросом не уходит. Когда
выходит новый, одно уведомление скажет об этом, а в меню появится **Update to …**. Луч, установленный одной строкой,
обновляется сам: скачивает релиз, проверяет его SHA-256 и перезапускается, как только на ТВ ничего не показывается.
Если с обновлением пришёл новый помощник быстрого режима, он ещё раз спросит пароль. Пакет из ALT или NixOS обновляется вместе с
системой.

![Меню Луча с Update to 0.5.1](../../../../assets/shots/linux-update.png)

**Удалить:** `sh ~/.local/share/luch/install.sh --uninstall` (ваши настройки в `~/.config/luch` останутся).
