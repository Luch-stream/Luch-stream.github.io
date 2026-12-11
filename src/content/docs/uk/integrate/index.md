---
title: Інтеграція та вбудовування
description: Будуйте на Luch — протокол, CLI, D-Bus API, повідомлення розширення браузера та parity-тести.
---

Luch відкритий на кожному рівні. Виберіть той, що підходить під ваше завдання:

| Ви хочете | Що використати |
|---|---|
| Керувати Luch із термінала, гарячою клавішею, зі Stream Deck | [`luchctl` і CLI](/uk/integrate/luchctl/) |
| Вбудувати Luch у власний застосунок, панель чи віджет для Linux | [D-Bus API, `dev.luch.Luch1`](/uk/integrate/dbus/) |
| Надсилати екран або медіа зі своєї програми | [написати відправника](/uk/integrate/sender/) |
| Показувати потоки Luch у власному застосунку чи пристрої | [написати приймач](/uk/integrate/receiver/) |
| Надсилати на ТБ з вебсторінки чи розширення | [повідомлення розширення браузера](/uk/integrate/browser-extension/) |
| Додати Luch у відеоконвеєр | [як влаштований плагін OBS](/uk/integrate/obs/) |
| Перевірити, що ваша платформа поводиться як інші | [parity-тести](/uk/integrate/parity/) |
| Дати цю документацію LLM | [llms.txt](/uk/integrate/llms/) |
| Узятися за роботу, для якої в нас немає заліза (консолі, справжні ТБ, відеокарти) | [потрібна допомога: потрібне залізо](/uk/integrate/needs-hardware/) |

Усе тримається на одному [протоколі](/uk/integrate/protocol/), спільному для всіх відправників і приймачів: пошук через
mDNS, канал керування на JSON поверх TLS та медіа через UDP із 24-байтним заголовком.

## Джерело істини

Документація тут лише переказує; вирішують код і ці файли:

- [PROTOCOL.md](https://github.com/Luch-stream/luch-android/blob/main/PROTOCOL.md) та його JSON Schema в
  [protocol/schema](https://github.com/Luch-stream/luch-android/tree/main/protocol/schema) (luch-android)
- [docs/dbus.md](https://github.com/Luch-stream/luch-linux/blob/main/docs/dbus.md) (luch-linux)
- [browser-extension/README.md](https://github.com/Luch-stream/luch-linux/blob/main/browser-extension/README.md) (luch-linux)
- [assets/transports](https://github.com/Luch-stream/luch-linux/tree/main/assets/transports): значки та слова, якими кожен
  застосунок називає способи дістатися до телевізора

Усе має ліцензію GPL-3.0-or-later.
