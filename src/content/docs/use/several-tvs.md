---
title: Several TVs in step
description: One screen, or one song, on several TVs and speakers at once, in step.
---

Play on several TVs at once, with one capture and one encode, and the sound in step across the rooms.

| On | How |
|---|---|
| Linux, GNOME | Luch → **Show on several TVs…** (with two receivers or more) |
| macOS | **Play on Several TVs…** in the menu |
| Windows | **Play on Several TVs…** in the menu |
| Terminal | `luchctl group …` (Linux, macOS), `luch-win group …` (Windows) |

Three ways to play:

- **This screen on all TVs:** the picture and sound everywhere, at one delay.
- **Music in every room:** your computer's sound only, the TVs (and AirPlay speakers) as speakers.
- **Screen here, sound there:** the picture on one TV at once, its sound on the others, which wait for it.

While it plays, the menu says how far behind your screen the TVs are, and lists them with **Remove**, and **Add** for
the others. A TV that joins starts at the next key frame; the last one out ends the group.

```sh
luchctl group watch "Living room TV" Kitchen Den --source audio   # sound on three TVs, one delay
luchctl group add Den                      # one more while it plays
luchctl group remove Kitchen               # one out, the others play on
luchctl offset Kitchen 40                  # its own correction, in ms (positive = later)
```

## Getting the timing right

Luch TVs keep time with your computer and play together to a few milliseconds. A soundbar or a projector adds its own
delay: **Calibrate with Microphone** (Mac, Windows) has each TV chirp in turn, hears them, and sets each one's delay so
all are heard together. Keep the room quiet for those few seconds.

## Your computer plays in step too

Left alone, your computer's own speakers would play ahead of every TV. **This computer plays in step** (Linux, on by
default), **This Mac Plays in Step** (macOS 14.2+) and *This PC's speakers too* (Windows 10 2004+) make them one more
member, playing as late as the TVs do. Only the sound waits: the picture on your own screen is the source.
