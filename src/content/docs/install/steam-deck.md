---
title: Steam Deck
description: Install Luch on a Steam Deck and play on the TV, no dock and no cable.
---

Play on your Steam Deck and show it on a TV, a projector or a phone in one press. The Deck stays in your hands; the
game is on the big screen.

<div class="downloads">
  <a href="https://github.com/Luch-stream/luch-linux/releases/download/deck-latest/Install-Luch.desktop">Download "Install Luch"</a>
  <a href="https://github.com/Luch-stream/luch-deck">Source</a>
</div>

![The Luch panel in Game Mode: receivers, mode and size](../../../assets/shots/deck-decky.webp)

## Install

1. **Switch to Desktop Mode:** Steam button → *Power* → *Switch to Desktop*.
2. **Set a password** if the Deck has none (it has none out of the box): open Konsole and type `passwd`. It is needed
   once, for the setup.
3. **Download "Install Luch"** ([the shortcut](https://github.com/Luch-stream/luch-linux/releases/download/deck-latest/Install-Luch.desktop))
   in the Deck's browser. It is a small shortcut, like Decky Loader's: it downloads the Luch Flatpak
   (`toxblh.luch.Luch`, about 8 MB) from GitHub, or from ALS when GitHub is not reachable, checks its checksum and
   starts the setup.
4. **Double-click it** in Downloads. Type the Deck's password once. A window shows the steps: Decky Loader (installed
   only if there is none), the Luch plugin, Luch itself, a check that it works. At the end Plasma flickers for a
   second: the Luch widget is now in the tray.
5. **Click Finish and go back to Game Mode.**

The same from a terminal: `flatpak run --command=luch-setup toxblh.luch.Luch`.

## Use

**In Game Mode:** press **···**, open the Decky tab, then **Luch**. Pick a TV, a mode and a size (from 1280×720 to
3840×2160, remembered per TV) and press it. Press again to stop.

**On the desktop:** the Luch widget in the tray does the same, plus one window and a second screen.

![The Luch widget in the Deck's tray: click the icon, pick a TV](../../../assets/shots/deck-widget.webp)

The first show to each TV starts with pairing: the TV shows a six-digit code, and the panel or the widget asks for it.

**Sound:** keep it on the TV only, or play it on the Deck too. **Screen dimming:** during a show the Deck's own screen
goes to minimum 4 seconds after you close the menu; press Steam or ··· (or stop the show) and it comes back.

## What gets installed

Nothing happens silently. `luch-setup --list` shows what goes where, `--dry-run` shows it and changes nothing,
`--remove` takes it all away:

```sh
flatpak run --command=luch-setup toxblh.luch.Luch --list
flatpak run --command=luch-setup toxblh.luch.Luch --remove
```

| Where | What |
|---|---|
| Decky Loader | only when there is none; an existing one is never replaced |
| `~/homebrew/plugins/Luch` | the Decky plugin and the fast-mode helper |
| `~/.config/systemd/user/luchd-flatpak.service` | starts Luch with your session, Game Mode too |
| `~/.local/share/plasma/plasmoids/toxblh.luch.panel` | the tray widget |
| `~/Desktop/Luch.desktop` | run it again to reinstall or remove |
| `/etc/systemd/system/luch-deckyheal.*`, `/var/lib/luch` | self-heal after SteamOS updates |

## Updates and SteamOS updates

A new Luch installs with the same shortcut: run it and choose *Reinstall*. The self-heal timer brings the new Decky
panel and helper along within 15 minutes, when nothing is shown. After a big SteamOS update it puts the plugin (and
Decky Loader, if it is gone altogether) back by itself; `journalctl -u luch-deckyheal` shows what it did.

**Without the panel:** the [Linux one-line install](/install/linux/) works on a Deck too. Luch then goes into your home
folder without the Game Mode panel, and the whole-screen mode works (the single-window modes need a GStreamer plugin
SteamOS lacks).
