---
title: Интеграция и встраивание
description: Стройте на Луче - протокол, CLI, D-Bus API, сообщения расширения для браузера и parity-тесты.
---

Луч открыт на каждом уровне. Выберите тот, что подходит для вашей задачи:

| Вы хотите | Что взять |
|---|---|
| Управлять Лучом из терминала, горячей клавишей, со Stream Deck | [`luchctl` и CLI](/ru/integrate/luchctl/) |
| Встроить Луч в своё приложение, панель или виджет на Linux | [D-Bus API, `dev.luch.Luch1`](/ru/integrate/dbus/) |
| Отправлять экран или медиа из своей программы | [написать отправитель](/ru/integrate/sender/) |
| Показывать потоки Луча в своём приложении или устройстве | [написать приёмник](/ru/integrate/receiver/) |
| Отправлять на ТВ из веб-страницы или расширения | [сообщения расширения для браузера](/ru/integrate/browser-extension/) |
| Встроить Луч в видеоконвейер | [как устроен плагин OBS](/ru/integrate/obs/) |
| Проверить, что ваша платформа ведёт себя как остальные | [parity-тесты](/ru/integrate/parity/) |
| Скормить эту документацию LLM | [llms.txt](/ru/integrate/llms/) |
| Взяться за работу, для которой у нас нет железа (приставки, настоящие ТВ, видеокарты) | [нужна помощь: нужно железо](/ru/integrate/needs-hardware/) |

Всё держится на одном [протоколе](/ru/integrate/protocol/), общем для всех отправителей и приёмников: поиск через
mDNS, канал управления на JSON поверх TLS и медиа по UDP с 24-байтным заголовком.

## Источник истины

Здесь документация пересказывает; решают код и эти файлы:

- [PROTOCOL.md](https://github.com/Luch-stream/luch-android/blob/main/PROTOCOL.md) и его JSON Schema в
  [protocol/schema](https://github.com/Luch-stream/luch-android/tree/main/protocol/schema) (luch-android)
- [docs/dbus.md](https://github.com/Luch-stream/luch-linux/blob/main/docs/dbus.md) (luch-linux)
- [browser-extension/README.md](https://github.com/Luch-stream/luch-linux/blob/main/browser-extension/README.md) (luch-linux)
- [assets/transports](https://github.com/Luch-stream/luch-linux/tree/main/assets/transports): значки и слова, которыми
  каждое приложение называет способы добраться до ТВ

Всё под лицензией GPL-3.0-or-later.
