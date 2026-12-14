---
title: Linux
description: Встановіть Luch на будь-який Linux одним рядком і показуйте екран на телевізорі.
---

Luch для Linux байдуже, який у вас дистрибутив і робочий стіл. Встановлюється він одним рядком, а далі
оновлюється сам.

<div class="downloads">
  <a href="https://github.com/Luch-stream/luch-linux/releases/latest">Усі релізи</a>
  <a href="https://github.com/Luch-stream/luch-linux">Вихідний код</a>
</div>

## Встановлення

Відкрийте термінал, вставте цей рядок і натисніть Enter. Один раз він попросить пароль.

```sh
curl -fsSL https://github.com/Luch-stream/luch-linux/releases/latest/download/install.sh | sh
```

Потім відкрийте **Luch** на телевізорі, відкрийте **Luch** у меню застосунків і виберіть телевізор.

Пароль потрібен для того, що може зробити лише система: встановити відсутні пакунки, дозволити швидкому режиму читати
екран, увімкнути пошук пристроїв у мережі та налаштувати брандмауер. Якщо відмовитися, Luch однаково встановиться, лише
без швидкого режиму.

## Що ви отримаєте

На будь-якому робочому столі: вікно Luch (приймачі, показ екрана, налаштування; англійською, українською та
російською), значок у системному треї та `luchctl` у терміналі.

Там, де захочете, — через **Налаштування → Вбудовування в робочий стіл** у вікні:

| Інтеграція | Що це |
|---|---|
| GNOME Shell | **Luch** у швидких налаштуваннях: дотик показує екран, стрілка відкриває список усіх ТБ і режимів |
| KDE Plasma | віджет у системному треї або на панелі |
| Phosh (телефони з Linux) | плитка **Luch** у швидких налаштуваннях |
| GNOME Files, Dolphin | *Show on TV* (показати на ТБ), коли клацаєте файл правою кнопкою |

![Меню у правому верхньому куті: Luch із телевізором Living room TV і проєктором Bedroom projector](../../../../assets/shots/linux-menu.png)

## Вимоги

- Для **швидкого** режиму (fast, найменша затримка): Mesa EGL і кодер VA-API (Intel, AMD), NVENC на NVIDIA або
  програмний H.264 (`libx264` чи `libopenh264`).
- Для режимів **monitor**, **window** і **virtual**: GNOME або KDE Plasma на Wayland (портал запису екрана); на X11 без
  цього порталу (Cinnamon, MATE, Xfce, i3) Luch записує просто із самого X-сервера.
- `avahi-daemon`, PipeWire, GStreamer 1.24 або новіший, FFmpeg 6.1 або новіший. Чого бракує, інсталятор встановить сам.

## Пакунки

Для ALT Linux є RPM: `luch` (ядро, нічого від GNOME чи KDE) та окремі пакунки для кожного робочого столу
(`gnome-shell-extension-luch`, `plasma-applet-luch`, `luch-phosh`, `luch-nautilus`, `luch-dolphin`). В ALT Atomic Niri
Luch є з коробки. Архіви релізів є для x86_64 та aarch64.

Щоб зібрати з вихідного коду: `git clone https://github.com/Luch-stream/luch-linux && cd luch-linux && ./install.sh`
([докладніше про збірку](https://github.com/Luch-stream/luch-linux)).

## NixOS

Репозиторій — це flake з модулем NixOS:

```nix
{
  inputs.luch.url = "github:Luch-stream/luch-linux";

  imports = [ inputs.luch.nixosModules.default ];
  services.luch = {
    enable = true;
    # users = [ "alice" ];        # до груп video і render (швидкий режим, VA-API)
    # receive.enable = true;      # цей комп’ютер ще й приймач
  };
}
```

Він встановлює Luch із дозволом для швидкого режиму, luchd як службу користувача, Avahi, порти у файрволі та дозвіл на
Wi-Fi Direct. Оновлюється Luch тоді через `nixos-rebuild`, а не сам. `nix build github:Luch-stream/luch-linux` збирає
лише пакунок ([докладніше](https://github.com/Luch-stream/luch-linux/blob/main/docs/building.md#nixos)).

## Оновлення

Раз на день luchd запитує в GitHub останній реліз; нічого про цей комп’ютер разом із запитом не передається. Коли
виходить новий, про це каже одне сповіщення, а в меню з’являється **Оновити до …**. Luch, встановлений
одним рядком, оновлюється сам: завантажує реліз, перевіряє його SHA-256 і перезапускається, щойно на телевізорі нічого не
показується. Якщо з оновленням прийшов новий помічник швидкого режиму, він ще раз попросить пароль. Пакунок з ALT чи NixOS
оновлюється разом із системою.

![Меню Luch з Update to 0.5.1](../../../../assets/shots/linux-update.png)

**Вилучити:** `sh ~/.local/share/luch/install.sh --uninstall` (ваші налаштування в `~/.config/luch` лишаться).
