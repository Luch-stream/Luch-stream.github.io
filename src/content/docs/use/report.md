---
title: Reporting a problem
description: "Say what went wrong and press Send: the logs, the TVs' side and your files go to the developers at once."
---

Something went wrong? Open **Report a problem**, say or type what happened and press **Send**. Everything needed to
find out why goes with it at once: the logs of your computer and of the paired TVs that are on, the versions, the last
show's settings and numbers, the crash reports, and the files or voice you added.
Addresses and names are replaced (your computer becomes "Computer", TVs "Receiver 1"…) unless you choose otherwise.

| On | How |
|---|---|
| Linux | **Report a problem…** in the menu, or `luchctl report "HEVC stutters"` |
| macOS | **Report a Problem…** in the menu, or `luchctl report` |
| Windows | **Report a Problem…** in the menu, or `luch-win report "…"` |
| Android TV and phone | **Report a problem** in Luch: say or type what went wrong |

Then:

- Once it is in, Luch says **Thanks for the feedback!** with the report's number, like `LUCH-1A2B3C4D`, to tell us in
  a chat or an issue. No account; nothing goes until you press Send.
- No network or the server busy? The report is kept and goes by itself later, also after a restart, and a notification
  says when it is delivered.
- In a terminal, `luchctl report "…"` only makes the file, to attach to an [issue](https://github.com/Luch-stream)
  yourself; `luchctl report --send "…"` sends it.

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
