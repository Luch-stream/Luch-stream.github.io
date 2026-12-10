---
title: Waking a TV
description: Turn a TV or projector on from your computer, and put it to sleep after.
---

Luch remembers every TV it has connected to, so it can turn one on that is off. TVs seen before stay in the list while
they're off (*· off*), with **Turn On**. Nothing goes through the internet. There are two ways, and Luch tries each one
it knows for that TV:

- **Wake-on-LAN**, for TVs that stay on the network in standby (Sony "Remote start", TCL "Network standby", LG,
  Samsung). Luch notes the TV's network address while it is on. Turn that setting on in the TV.
- **The remote's Bluetooth signal**, for projectors and TVs that leave the network in standby (XGIMI and other
  MediaTek-based Google TVs). With the TV off, run `luchctl wake "TV" learn` and press the power key on its remote near
  the computer. Luch then sends that signal itself, as the remote does.

```sh
luchctl known                       # every TV seen, on or off, and how each wakes
luchctl wake "Living room TV"       # turn it on and wait for it
luchctl wake "Projector" learn      # learn its remote's power signal (TV off)
luchctl sleep                       # standby, like the remote's power key
```

A Mac can learn the remote's signal but can't send it (macOS lets no app do that): another Luch device that is on
sends it for the Mac. Windows: *Turn On* in the menu, `luch-win wake`; the Bluetooth signal also goes through another
Luch device.

**Sleep** needs Luch turned on in the TV's Accessibility settings, once ([why](/install/android-tv/#permissions)).
*Turn Off the TV* is in each TV's menu on Windows; `luchctl sleep` on Linux and macOS.

A box on HDMI-CEC also turns the TV on when a show comes ([how](/install/android-tv/#permissions)).
