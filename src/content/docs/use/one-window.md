---
title: One window, or a second screen
description: Show one app's window on the TV, or use the TV as an extra monitor.
---

## One window

Only that window goes to the TV, fitted to its shape. The rest of your desktop stays yours.

| On | How |
|---|---|
| Windows | a TV's submenu → **One Window**. It is shown wherever it is and whatever covers it; resize it and it stays fitted; close it and the show ends. Windows 10 draws a yellow frame around it, Windows 11 does not. |
| macOS | the TV's **Screen** menu → a window, or `luchctl mirror "TV" window "Safari"` (an app's name or a title). It is followed as it moves. |
| Linux, Wayland | `luchctl mirror "TV" window`, or *Window* in the menu: the desktop asks which window. |
| Linux, X11 without a portal | the pointer becomes a crosshair: click the window (a right click cancels). `luchctl screens` lists windows to name instead. |

From a console on Windows: `luch-win windows` lists them, `luch-win mirror --to <ip> --window "Title"` shows one.

## A second screen

The TV becomes another monitor, to the right of yours, at the TV's own resolution. Drag windows onto it.

- **Linux, GNOME:** `luchctl mirror "TV" virtual` (or *Extend* in the menu). GNOME creates the monitor for the session.
  On Niri, a headless output of the stream's size.
- **macOS:** the TV's **Screen** menu → a second screen (`luchctl mirror "TV" virtual`).
- **TVs without Luch:** a second screen works over Google Cast, Miracast or AirPlay too, at the TV's size.

Handy for [presenting](/use/presenting/) from an app with its own presenter mode.
