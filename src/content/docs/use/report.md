---
title: Reporting a problem
description: One file with everything we need, or one press to send it to the developers.
---

Something went wrong? **Report a problem** makes one file with everything needed to find out why: the logs of your
computer and of the paired TVs that are on, the versions, the last show's settings and numbers, and what you wrote.
Addresses and names are replaced (your computer becomes "Computer", TVs "Receiver 1"…) unless you choose otherwise.

| On | How |
|---|---|
| Linux | **Report a problem…** in the menu, or `luchctl report "HEVC stutters"` |
| macOS | **Report a Problem…** in the menu, or `luchctl report` |
| Windows | **Report a Problem…** in the menu, or `luch-win report "…"` |
| Android TV and phone | **Report a problem** in Luch: say or type what went wrong |

Then:

- **Send to the developers** (or `luchctl report --send`) sends it with one press, no account. You get a number like
  `LUCH-1A2B3C4D` to tell us in a chat or an issue. Only when you press it.
- Or keep the file and attach it to an [issue](https://github.com/Luch-stream) yourself.

When a TV's person starts a report, your paired computer gets a notification ("The TV … is reporting a problem") to
add its side under the same number.

## Crash reports

A TV keeps short reports of its crashes and errors (no logs, addresses or names) and hands them to a paired computer,
which shows a notification: click it to open a filled-in issue. Nothing is sent unless you file it.

Release builds also send their own crashes and the failures that end a show, by themselves: what failed, where in the
code, the versions, the system and the device model. Never your files, names, addresses or logs; the same failure at
most once an hour, at most 30 a day. Turn it off with `luchctl reports auto off`, **Send Crash Reports
Automatically** (Mac, Windows), or "Send crash reports by themselves" on the TV.

Details: [crash-reports.md](https://github.com/Luch-stream/luch-linux/blob/main/docs/crash-reports.md).
