---
title: Presenting
description: Slides sharp on the TV, notes and a timer on your laptop, the mouse as a laser pointer.
---

Present a PDF or a presentation: the slides are drawn sharp on the TV at its own resolution, and your computer opens
a presenter view with the next slide, your speaker notes and a timer.

| On | How |
|---|---|
| Linux | `luchctl present talk.odp`, *Present…* in the GNOME menu, or right-click → *Present on …* |
| macOS | `luchctl present talk.pptx`, *Present…* in a TV's menu, or Finder → *Quick Actions* → **Present on TV with Luch** |
| Windows | a TV's submenu → *Present…* (a PDF or photos), or `luch-win present --to <ip> talk.pdf` |

## In the presenter view

- The arrow keys, Page Up/Down or a clicker turn the slides.
- The mouse over the slide is a **laser pointer** on the TV; **dragging draws** on the slide. The TV draws both
  itself, sharp.
- **B** (or *Black Screen*, `luchctl blank on`) blacks the TV out.
- Notes come from the `.pptx` or `.odp` itself, or a PDF's `.pdfpc` file.
- Notifications stay hidden while you present (on a Mac, through two Focus shortcuts it asks to add once).

On a TV without Luch, slides go as pictures (no laser or ink). For animations or embedded videos, show
[a second screen](/use/one-window/#a-second-screen) and use your presentation app's own presenter mode instead.
