---
title: Troubleshooting
description: The TV isn't in the list, a VPN, the firewall, macOS permissions, Gatekeeper and more.
---

## The TV isn't in the list

1. **Open Luch on the TV.** It must be running (it starts by itself at boot).
2. **Same network.** Both on the same Wi-Fi, or Wi-Fi and wired on the same router. Discovery (mDNS) does not cross
   routers, and a guest network often keeps devices apart.
3. **Look harder.** Luch also asks every address of your network and listens over Bluetooth by itself. `luchctl find`
   (Linux, Mac) or *Find Receivers* goes further: on the TV choose "Say the address by sound", or hold the camera up to
   the TV's QR code.
4. **Add it by hand:** `luchctl add 192.168.1.20`, *Add Receiver* (Mac), *Add TV by Address or Link…* (Windows), or the
   link from the TV's QR code.
5. **Hotel Wi-Fi that keeps devices apart:** `luchctl direct` (or *Connect directly*) asks the TV over Bluetooth for its
   own Wi-Fi Direct network and joins it while showing. Your laptop leaves its Wi-Fi meanwhile (Ethernet stays) and
   comes back after. Needs a TV that offers it, and NetworkManager on Linux.

On Linux, `avahi-daemon` must be running.

## VPN

Nothing to set. Luch binds every connection to the network the TV was found on, never to the default route, so a
full-tunnel VPN never carries the stream. If a corporate VPN blocks the local network altogether, use **Connect
directly** above.

A link that only your computer can open (behind the VPN, behind your login) won't play if the TV fetches it: cast it
with `--relay`, or let the browser extension fetch it [through the browser](/use/browser/#how-the-video-reaches-the-tv).

## Firewall

- **Windows:** the installer adds a rule for Luch on every network type, so nothing is asked. The portable
  `luch-win.exe` asks once: *Private networks* is enough.
- **macOS:** the first cast asks to let Luch accept incoming connections (the TV fetches files from it on port 47810):
  allow it.
- **Linux:** the one-line installer opens what discovery needs. Ports, if you keep your own rules: mDNS (UDP 5353),
  the control ports (TCP 47800 and 47802 on a receiver), the file server (TCP 47810), the web receiver (TCP 47801).

## macOS: Local Network

macOS 15 and newer ask for **Local Network** at the first launch. Without it Luch finds TVs but can't talk to them.
Turn it on in **System Settings › Privacy & Security › Local Network**. A new build of the app counts as a new app to
macOS: allow it again after building Luch yourself.

## Mac: "Luch" Not Opened

Releases from 0.7.0 on are notarized and open with a double-click. An older or self-built one may be stopped once:

- **macOS 15 and newer:** click **Done** (not Move to Trash). Open **System Settings › Privacy & Security**, scroll to
  **"Luch" was blocked to protect your Mac**, click **Open Anyway**, type your password, then **Open Anyway** once
  more. The button is there for about an hour after the blocked open.
- **macOS 14:** Control-click Luch in Applications, choose **Open**, then **Open**.

![Privacy & Security: "Luch" was blocked to protect your Mac. Open Anyway](../../../assets/shots/mac-gatekeeper-open-anyway.png)

From a terminal: `xattr -dr com.apple.quarantine /Applications/Luch.app`.

## Mac: Screen Recording

The first **Mirror Screen** asks for it: open System Settings, turn on Luch, then **Quit & Reopen**.

## Windows: SmartScreen

*Windows protected your PC*: click *More info*, then *Run anyway*. The browser may also say the file is not commonly
downloaded: *Keep* (in Edge, *…* → *Keep* → *Show more* → *Keep anyway*).

## Linux: "fast needs CAP_SYS_ADMIN"

The fast mode's helper lost its permission (a new helper has none until you give the password). Click *Allow the fast
mode again* in the menu, run `luchctl update now`, or run the install line again. Until then the other modes work.

## The show doesn't open on the TV

On Android 10 and newer the TV needs **display over other apps** to open a show by itself. Without it you get a
message "… is showing a video: open Luch". Grant it once:
`adb shell appops set ru.toxblh.luch SYSTEM_ALERT_WINDOW allow`.

## Sound and no picture

The receiver says why in plain words: the shared window was minimized, the sender's screen is off or locked, or the
picture is being lost on the way. Unlock the screen or bring the window back.

## The TV stopped asking for the code

After three wrong codes or refusals in an hour, the TV ignores that sender for an hour. **Unblock** it on the TV's
status screen, or restart Luch on the TV.

## The TV can't control the computer

Answer the computer's question ("May … control this computer?"). On Linux, gamepads and pen pressure need write access
to `/dev/uinput` (the `input` group, or Steam's `steam-devices` udev rules). On a Mac, allow Accessibility.

## Logs

- **Linux:** `journalctl --user -u luchd -f`; `LUCH_PROBE=1` in the service's environment prints the delay of each
  stage.
- **Mac:** `~/Library/Logs/Luch/luch.log`, also in Console.
- **Everywhere:** [Report a problem](/use/report/) collects your logs and the TVs' into one file.
