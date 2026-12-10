---
title: The TV drives the computer
description: A keyboard, mouse, gamepad or touch screen at the TV controls the computer it shows.
---

While a TV or tablet shows your computer, what is plugged into it can drive the computer: a keyboard types as if
plugged in here, a mouse moves your pointer, a touch screen is real multitouch where you see it (or a touchpad), a
stylus is a pen with pressure, and a gamepad is a gamepad.

**The computer asks first:** "May Living room TV control this computer?" You allow it once or always. Turned off during
a session, control is taken back at once.

| Computer | Turn it on | Notes |
|---|---|---|
| Linux | answer the notification | GNOME and KDE through the desktop's remote-desktop permission (one dialog for the screen and the control); X11 through XTest; gamepads, pen pressure and Niri/wlroots through `/dev/uinput` |
| macOS | **Allow TV to Control This Mac** in the TV's menu | macOS asks once for Accessibility; **Take Back Control** ends it |
| Windows | **Allow TV to Control This PC** | a stylus is a real pen: pressure, tilt, rotation, eraser, hover (Windows 10 1809+) |

On a paired TV, what you type there comes encrypted with the session's key.

## The other way: a computer showing a computer

A Mac, a PC or a Linux computer [receiving another's screen](/use/receive/) drives it from its window: click the
picture and your keyboard, mouse, pen and gamepads go to the sender. On a Mac ⌘ goes as Ctrl to a PC, so ⌘C and ⌘V do
there what they do here; **⌃⌥** gives control back. On Windows, **Right Ctrl** takes control back and gives it again.

iPad (coming): fingers are multitouch, the Apple Pencil a pen with pressure and tilt, and a keyboard, trackpad and
gamepads go to the computer.

Details: [input.md](https://github.com/Luch-stream/luch-linux/blob/main/docs/input.md).
