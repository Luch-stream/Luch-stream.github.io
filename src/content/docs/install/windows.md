---
title: Windows
description: Install Luch on Windows 10 or 11 and show your PC's screen on a TV.
---

Luch for Windows lives next to the clock. One click on a TV shows this PC's screen there, with its sound. It can
also be a receiver for other computers.

<div class="downloads">
  <a href="https://github.com/Luch-stream/luch-win/releases/latest/download/luch-win-setup.exe">Download luch-win-setup.exe</a>
  <a href="https://github.com/Luch-stream/luch-win/releases/latest">All releases</a>
  <a href="https://github.com/Luch-stream/luch-win">Source</a>
</div>

Nothing else to install: the encoders come with your graphics driver (NVIDIA, AMD, Intel), the decoders are built in.

## Install

1. **Download [luch-win-setup.exe](https://github.com/Luch-stream/luch-win/releases/latest/download/luch-win-setup.exe).**
   If the browser says the file is not commonly downloaded: in Edge, *…* → *Keep* → *Show more* → *Keep anyway*; in
   Chrome, *Keep*.
2. **Open it.** Windows may say *Windows protected your PC*: click *More info*, then *Run anyway*. Then *Yes* to let it
   make changes, and *Next*, *Install*, *Finish*.

   ![Luch Setup: Welcome](../../../assets/shots/win-setup-welcome.png)

3. **Click Luch's icon next to the clock and pick your TV.** Windows may hide it under the **^** arrow. The TV needs
   [Luch for Android](/install/android-tv/); the first time it shows a code to type here.

   ![Luch's menu: the TVs found, then the settings](../../../assets/shots/win-tray-menu.png)

That is all: Windows does not ask about the firewall, and Luch starts with Windows.

## What the installer does

It installs Luch for every user of this PC: Program Files, a Start menu shortcut, a firewall rule for Luch on every
network type (a home network Windows calls Public has TVs too), the browser extension's link for every browser, and,
if you choose, starting with Windows. It is removed in *Apps & features*; your settings and paired TVs stay in
`%APPDATA%\Luch` unless you say to delete them. `/S` installs or removes it silently.

**Portable.** `luch-win.exe` from the release's `.zip` runs from anywhere. It asks the firewall once (*Private
networks* is enough), and *Start with Windows* is per user. It does not update itself: its menu offers *Download
Luch …* instead.

## Updates

Once a day Luch asks GitHub whether there is a newer Luch (nothing about this PC is sent), downloads it and checks it.
A notification says so; click it, or *Update to …* at the top of the menu, and Windows asks once more (*Yes*). Never in
the middle of a show: it waits until the show ends. *Check for Updates Automatically* in the menu turns this off.

![Update to 0.5.1 at the top of the menu](../../../assets/shots/win-tray-update.png)

## From a console

Everything in the menu is also a command: `luch-win list`, `luch-win mirror --to <ip>`, `luch-win cast --to <ip> film.mkv`
and more. See [luchctl and the CLIs](/integrate/luchctl/#windows-luch-win).
