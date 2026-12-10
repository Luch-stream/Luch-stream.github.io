---
title: Сообщения расширения для браузера
description: Протокол native messaging между расширением Луча для браузера и приложением Луча.
---

Расширение общается с приложением Луча на том же компьютере через **native messaging host**: `luchctl` на Linux и
macOS, `luch-win.exe` на Windows. Все три говорят одними и теми же сообщениями: 4 байта длины в порядке байтов
платформы, затем JSON. Хосты сами регистрируются во всех браузерах, которые находят (`luchctl browser install`,
`luch-win browser install`).

Идентификатор расширения для сборок, загруженных вручную: `enoggfebgncdlpimolmheljkneecempd` (его сохраняет `key` в
манифесте).

## Запросы

| Расширение → хост | Хост → расширение |
|---|---|
| `{"id":1,"op":"receivers"}` | `{"id":1,"ok":[{"id","name","model","connected","media","media_types","levels","move",…}]}` |
| `{"id":2,"op":"cast","receiver":R,"items":[link],"options":{…}}` | `{"id":2,"ok":"media"}` |
| `{"id":3,"op":"cmd","receiver":R,"cmd":{"do":"pause"}}` | `{"id":3,"ok":true}` |
| `{"id":4,"op":"state","receiver":R}` | `{"id":4,"ok":{media_state}}` |
| `{"id":5,"op":"stop","receiver":R}` | `{"id":5,"ok":true}` |
| `{"id":6,"op":"version"}` | `{"id":6,"ok":"0.7.0"}` |
| `{"id":7,"op":"levels"}` | уровни сейчас, затем `{"event":"levels",…}` в течение 2,5 с |
| `{"id":8,"op":"nav","receiver":R,"nav":{…}}` | ТВ получает предыдущую/следующую серию |
| `{"id":10,"op":"move","receiver":R,"to":T}` | `{"id":10,"ok":{"to":T,"words":"Moved to Bedroom TV"}}` |

Ошибка выглядит как `{"id":n,"error":"<reason>"}`. Без запроса хост присылает `{"event":"state","receiver":R,"state":{…}}`,
когда меняется воспроизведение на ТВ, `{"event":"moved",…}`, когда показ перенесён, и `{"event":"go",…}`, когда ТВ
хочет следующую серию. `options` — это [опции `Cast`](/ru/integrate/dbus/) из luchd плюс `via`: `direct`, `sender` или
`browser`.

## Загрузка через браузер

С `via: browser` каждый запрос ТВ превращается в fetch, который делает расширение, поэтому действуют VPN, прокси и
cookie браузера:

1. хост → `{"t":"fetch","id":F,"url":U,"range":"bytes=…","referer":P}`
2. расширение → `{"t":"head","id":F,"status":206,"headers":{…}}`
3. расширение → `{"t":"body","id":F,"data":"<base64>"}`, до 256 КБ каждое
4. расширение → `{"t":"end","id":F}` или `{"t":"fail","id":F,"why":"…"}`

Управление потоком: расширение может уйти вперёд на 8 МБ; каждое `{"t":"more","id":F}` разрешает ещё 4 МБ;
`{"t":"cancel","id":F}` останавливает загрузку.

Всё целиком, с крайними случаями:
[browser-extension/README.md](https://github.com/Luch-stream/luch-linux/blob/main/browser-extension/README.md).
