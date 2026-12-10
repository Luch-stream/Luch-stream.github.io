---
title: Расширение браузера
description: Кнопка «На ТВ» на каждом видео в интернете, для Chrome, Edge, Brave, Firefox и других.
---

Расширение Луча добавляет к видео на сайтах кнопку **To TV** (на ТВ). Телевизор играет видео сам, в лучшем качестве,
какое отдаёт сайт, а страница управляет телевизором через свой собственный плеер.

<div class="downloads">
  <a href="https://chromewebstore.google.com/detail/luch-%E2%80%94-send-videos-to-a-t/ekjbcgaelnobmdedabnbedpflgphhdfk">Добавить в Chrome</a>
  <a href="https://addons.mozilla.org/firefox/addon/luch-send-videos-to-a-tv/">Добавить в Firefox</a>
  <a href="https://github.com/Luch-stream/luch-linux/tree/main/browser-extension">Исходники</a>
</div>

Версия из Chrome Web Store работает в Chrome, Edge, Brave, Opera, Vivaldi и Яндекс Браузере.

## Установка

1. **Поставьте Луч на этот компьютер:** [Windows](/ru/install/windows/), [macOS](/ru/install/macos/) или [Linux](/ru/install/linux/).
   Расширение говорит с телевизором через него. Луч сам подключается к вашим браузерам при каждом запуске.
2. **Добавьте расширение** из [Chrome Web Store](https://chromewebstore.google.com/detail/luch-%E2%80%94-send-videos-to-a-t/ekjbcgaelnobmdedabnbedpflgphhdfk)
   или [Firefox Add-ons](https://addons.mozilla.org/firefox/addon/luch-send-videos-to-a-tv/).
3. **Наведите указатель на видео**: в его углу появится кнопка **To TV**.

Если приложения нет, оно слишком старое или не запущено, окно расширения на панели скажет об этом простыми словами и
первой даст ссылку на загрузку для вашей системы.

## Вручную

- **Chrome, Chromium, Brave, Edge:** распакуйте из релиза `luch-browser-extension-chrome-….zip`, откройте
  `chrome://extensions`, включите *Режим разработчика*, нажмите *Загрузить распакованное расширение* и выберите папку.
- **Firefox:** неподписанный zip из релиза загружается только на один сеанс: `about:debugging` → *Этот Firefox* →
  *Загрузить временное дополнение…*.
- **Браузер, установленный как Flatpak:** `luchctl browser install` всё настроит, но браузеру нужно разрешить запускать
  программы вне своей песочницы, а это решаете вы сами:
  `flatpak override --user --talk-name=org.freedesktop.Flatpak com.google.Chrome`.

Если браузеры не видят Луч, подключите их вручную: `luchctl browser install` на Linux и macOS,
`luch-win browser install` на Windows.

[Как пользоваться](/ru/use/browser/) · [Сообщения расширения, для разработчиков](/ru/integrate/browser-extension/)
