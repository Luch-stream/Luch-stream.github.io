---
title: Linux
description: Install Luch on any Linux with one line, and show your screen on a TV.
---

Luch for Linux does not care which distribution or desktop you run. One line installs it; it updates itself after
that.

<div class="downloads">
  <a href="https://github.com/Luch-stream/luch-linux/releases/latest">All releases</a>
  <a href="https://github.com/Luch-stream/luch-linux">Source</a>
</div>

## Install

Open a terminal, paste this line and press Enter. It asks for your password once.

```sh
curl -fsSL https://github.com/Luch-stream/luch-linux/releases/latest/download/install.sh | sh
```

Then open **Luch** on the TV, open **Luch** in your applications menu, and pick the TV.

The password is for what only the system can do: missing system packages, the fast mode's permission to read the
screen, network discovery and the firewall. Say no and Luch still installs, without the fast mode.

## What you get

On every desktop: the Luch window (the receivers, showing the screen, the settings; English, Ukrainian, Russian), an
icon in the system tray, and `luchctl` in a terminal.

Where you want it, from the window's **Settings → Desktop integration**:

| Integration | What it is |
|---|---|
| GNOME Shell | **Luch** in Quick Settings: a tap mirrors, the arrow lists every TV and mode |
| KDE Plasma | a widget in the system tray or a panel |
| Phosh (Linux phones) | a **Luch** tile in quick settings |
| GNOME Files, Dolphin | *Show on TV* when you right-click a file |

![The top-right menu: Luch, with Living room TV and Bedroom projector](../../../assets/shots/linux-menu.png)

## Requirements

- For the **fast** mode (the lowest delay): Mesa EGL and a VA-API encoder (Intel, AMD), NVENC on NVIDIA, or software
  H.264 (`libx264` or `libopenh264`).
- For the **monitor**, **window** and **virtual** modes: GNOME or KDE Plasma on Wayland (the screencast portal); on
  X11 without that portal (Cinnamon, MATE, Xfce, i3) Luch records from the X server itself.
- `avahi-daemon`, PipeWire, GStreamer 1.24 or newer, FFmpeg 6.1 or newer. The installer brings what is missing.

## Packages

ALT Linux has RPMs: `luch` (the core, nothing of GNOME or KDE) and separate packages for each desktop's part
(`gnome-shell-extension-luch`, `plasma-applet-luch`, `luch-phosh`, `luch-nautilus`, `luch-dolphin`). In ALT Atomic Niri
Luch comes out of the box. Release tarballs exist for x86_64 and aarch64.

To build from source: `git clone https://github.com/Luch-stream/luch-linux && cd luch-linux && ./install.sh`
([build details](https://github.com/Luch-stream/luch-linux)).

## NixOS

The repository is a flake with a NixOS module:

```nix
{
  inputs.luch.url = "github:Luch-stream/luch-linux";

  imports = [ inputs.luch.nixosModules.default ];
  services.luch = {
    enable = true;
    # users = [ "alice" ];        # added to video and render (fast mode, VA-API)
    # receive.enable = true;      # this computer as a receiver too
  };
}
```

It installs Luch with the fast mode's permission, luchd as a user service, Avahi, the firewall ports and the Wi-Fi
Direct permission. Luch then updates with `nixos-rebuild`, not by itself. `nix build github:Luch-stream/luch-linux`
builds the package alone ([details](https://github.com/Luch-stream/luch-linux/blob/main/docs/building.md#nixos)).

## Updates

Once a day luchd asks GitHub for the latest release; nothing about this computer goes with the question. When a new
one is out, one notification says so and the menu shows **Update to …**. Luch installed with the one line updates
itself: it downloads the release, checks its SHA-256 and restarts once nothing is shown on a TV. If the update brought
a new fast-mode helper, it asks for the password once more. A package from ALT or NixOS updates with the system.

![The Luch menu with Update to 0.5.1](../../../assets/shots/linux-update.png)

**Remove:** `sh ~/.local/share/luch/install.sh --uninstall` (your settings in `~/.config/luch` stay).
