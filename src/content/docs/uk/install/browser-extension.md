---
title: Розширення браузера
description: Кнопка «На ТБ» на кожному відео в інтернеті, для Chrome, Edge, Brave, Firefox та інших.
---

Розширення Luch додає до відео на сайтах кнопку **На ТБ**. Телевізор відтворює відео сам, у найкращій якості, яку
пропонує сайт, а над плеєром сторінки з’являються кнопки керування телевізором.

<div class="downloads">
  <a href="https://chromewebstore.google.com/detail/luch-%E2%80%94-send-videos-to-a-t/ekjbcgaelnobmdedabnbedpflgphhdfk">Додати в Chrome</a>
  <a href="https://addons.mozilla.org/firefox/addon/luch-send-videos-to-a-tv/">Додати в Firefox</a>
  <a href="https://github.com/Luch-stream/luch-linux/tree/main/browser-extension">Вихідний код</a>
</div>

Версія з Chrome Web Store працює в Chrome, Edge, Brave, Opera, Vivaldi та Yandex Browser.

## Встановлення

1. **Встановіть Luch на цей комп’ютер:** [Windows](/uk/install/windows/), [macOS](/uk/install/macos/) або
   [Linux](/uk/install/linux/). Розширення спілкується з телевізором через нього. Luch сам під’єднується до ваших
   браузерів під час кожного запуску.
2. **Додайте розширення** з [Chrome Web Store](https://chromewebstore.google.com/detail/luch-%E2%80%94-send-videos-to-a-t/ekjbcgaelnobmdedabnbedpflgphhdfk)
   або [Firefox Add-ons](https://addons.mozilla.org/firefox/addon/luch-send-videos-to-a-tv/).
3. **Наведіть вказівник на відео**: у його кутку з’явиться кнопка **На ТБ**.

Якщо застосунку немає, він застарий або не запущений, спливне вікно розширення на панелі інструментів скаже про це
простими словами й насамперед дасть посилання на завантаження для вашої системи.

## Вручну

- **Chrome, Chromium, Brave, Edge:** розпакуйте з релізу `luch-browser-extension-chrome-….zip`, відкрийте
  `chrome://extensions`, увімкніть *Developer mode* («Режим розробника»), натисніть *Load unpacked* («Завантажити
  розпаковане») і виберіть теку.
- **Firefox:** непідписаний zip із релізу завантажується лише на один сеанс: `about:debugging` → *This Firefox* («Цей
  Firefox») → *Load Temporary Add-on…* («Завантажити тимчасовий додаток…»).
- **Браузер, встановлений як Flatpak:** `luchctl browser install` усе налаштує, але браузеру треба дозволити запускати
  програми поза своєю пісочницею, а це ви вирішуєте самі:
  `flatpak override --user --talk-name=org.freedesktop.Flatpak com.google.Chrome`.

Якщо браузери не бачать Luch, під’єднайте їх вручну: `luchctl browser install` на Linux і macOS,
`luch-win browser install` на Windows.

[Як користуватися](/uk/use/browser/) · [Повідомлення розширення, для розробників](/uk/integrate/browser-extension/)
