---
title: Browser extension
description: A To TV button on every web video, for Chrome, Edge, Brave, Firefox and others.
---

The Luch extension puts a **To TV** button on web videos. The TV plays the video itself, in the best quality the site
offers, and the page gets the TV's controls over its own player.

<div class="downloads">
  <a href="https://chromewebstore.google.com/detail/luch-%E2%80%94-send-videos-to-a-t/ekjbcgaelnobmdedabnbedpflgphhdfk">Add to Chrome</a>
  <a href="https://addons.mozilla.org/firefox/addon/luch-send-videos-to-a-tv/">Add to Firefox</a>
  <a href="https://github.com/Luch-stream/luch-linux/tree/main/browser-extension">Source</a>
</div>

The Chrome Web Store version works in Chrome, Edge, Brave, Opera, Vivaldi and Yandex Browser.

## Install

1. **Install Luch on this computer:** [Windows](/install/windows/), [macOS](/install/macos/) or [Linux](/install/linux/).
   The extension talks to the TV through it. Luch connects itself to your browsers each time it starts.
2. **Add the extension** from the [Chrome Web Store](https://chromewebstore.google.com/detail/luch-%E2%80%94-send-videos-to-a-t/ekjbcgaelnobmdedabnbedpflgphhdfk)
   or [Firefox Add-ons](https://addons.mozilla.org/firefox/addon/luch-send-videos-to-a-tv/).
3. **Move the pointer over a video**: a **To TV** button appears in its corner.

When the app is missing, too old or not running, the toolbar popup says so in plain words, with the download link for
your system first.

## By hand

- **Chrome, Chromium, Brave, Edge:** unzip a release's `luch-browser-extension-chrome-….zip`, open
  `chrome://extensions`, turn on *Developer mode*, *Load unpacked*, pick the folder.
- **Firefox:** a release's unsigned zip loads only for the session: `about:debugging` → *This Firefox* → *Load
  Temporary Add-on…*.
- **A browser installed as a Flatpak:** `luchctl browser install` sets it up, but the browser must be allowed to start
  programs outside its sandbox, which you decide yourself:
  `flatpak override --user --talk-name=org.freedesktop.Flatpak com.google.Chrome`.

If the browsers don't see Luch, connect them by hand: `luchctl browser install` on Linux and macOS,
`luch-win browser install` on Windows.

[Using it](/use/browser/) · [Its messages, for developers](/integrate/browser-extension/)
