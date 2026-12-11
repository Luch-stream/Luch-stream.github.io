---
title: Повідомлення розширення браузера
description: Протокол native messaging між розширенням Luch для браузера та застосунком Luch.
---

Розширення спілкується із застосунком Luch на тому самому комп’ютері через **native messaging host**: `luchctl` на Linux і
macOS, `luch-win.exe` на Windows. Усі три розмовляють однаковими повідомленнями: 4 байти довжини в порядку байтів
платформи, далі JSON. Хости самі реєструються в кожному знайденому браузері (`luchctl browser install`,
`luch-win browser install`).

Ідентифікатор розширення для збірок, завантажених вручну, — `enoggfebgncdlpimolmheljkneecempd` (його зберігає `key` у
маніфесті).

## Запити

| Розширення → хост | Хост → розширення |
|---|---|
| `{"id":1,"op":"receivers"}` | `{"id":1,"ok":[{"id","name","model","connected","media","media_types","levels","move",…}]}` |
| `{"id":2,"op":"cast","receiver":R,"items":[link],"options":{…}}` | `{"id":2,"ok":"media"}` |
| `{"id":3,"op":"cmd","receiver":R,"cmd":{"do":"pause"}}` | `{"id":3,"ok":true}` |
| `{"id":4,"op":"state","receiver":R}` | `{"id":4,"ok":{media_state}}` |
| `{"id":5,"op":"stop","receiver":R}` | `{"id":5,"ok":true}` |
| `{"id":6,"op":"version"}` | `{"id":6,"ok":"0.7.0"}` |
| `{"id":7,"op":"levels"}` | рівні зараз, далі `{"event":"levels",…}` протягом 2,5 с |
| `{"id":8,"op":"nav","receiver":R,"nav":{…}}` | телевізор отримує попередню/наступну серію |
| `{"id":10,"op":"move","receiver":R,"to":T}` | `{"id":10,"ok":{"to":T,"words":"Moved to Bedroom TV"}}` |

Помилка має вигляд `{"id":n,"error":"<reason>"}`. Без запиту хост надсилає `{"event":"state","receiver":R,"state":{…}}`,
коли змінюється відтворення на телевізорі, `{"event":"moved",…}`, коли показ перенесено, і `{"event":"go",…}`, коли
телевізор хоче наступну серію. `options` — це [параметри `Cast`](/uk/integrate/dbus/) з luchd плюс `via`: `direct`,
`sender` або `browser`.

## Завантаження через браузер

З `via: browser` кожен запит телевізора стає fetch-запитом, який робить розширення, тож діють VPN, проксі та файли cookie
браузера:

1. хост → `{"t":"fetch","id":F,"url":U,"range":"bytes=…","referer":P}`
2. розширення → `{"t":"head","id":F,"status":206,"headers":{…}}`
3. розширення → `{"t":"body","id":F,"data":"<base64>"}`, до 256 КБ кожне
4. розширення → `{"t":"end","id":F}` або `{"t":"fail","id":F,"why":"…"}`

Керування потоком: розширення може випереджати на 8 МБ; кожне `{"t":"more","id":F}` дозволяє ще 4 МБ;
`{"t":"cancel","id":F}` зупиняє завантаження.

Усе повністю, з крайовими випадками:
[browser-extension/README.md](https://github.com/Luch-stream/luch-linux/blob/main/browser-extension/README.md).
