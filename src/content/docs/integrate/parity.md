---
title: Parity tests
description: One set of scenarios and fake TVs that every Luch sender must pass the same way.
---

Luch has several senders (luchd on Linux, luch-win, the Mac app, the Android phone), written in three languages. Each
must find the same way to any TV (Luch, Google Cast, AirPlay of both kinds, DLNA, Miracast) and say the same things to
the person. Every feature gets a parity scenario, run against every platform.

```text
spec/scenarios.json ──> runner/parity.py ──> fake TVs on 127.0.0.1 (Python, real protocols)
                              │                         ▲
                              ▼                         │ HTTP, SOAP, RTSP as a TV gets them
                        drivers/<platform> ── the platform's own TV code
                              │
                              └── JSON lines: devices, the way chosen, states, errors
```

- **Scenarios** (language-neutral JSON): a TV made of fake ways at one address, an action (play a file, a link,
  photos, a PDF; mirror), and what must be seen: the way chosen, the requests on the wire in order, requests that
  must not come, the states told, what follows the stop, or an error and its class.
- **Fake TVs**: one implementation for every platform, speaking the real protocols and logging every request. A fake
  TV fetches the link it is given, as a real one does, which proves the sender serves its file.
- **Drivers**: the thinnest way into each platform's own code, without changing its repository. A new platform needs
  only a driver that prints the same JSON lines:

```json
{"ev":"devices","list":[…]}  {"ev":"chose","way":"dlna"}  {"ev":"started","kind":"media"}
{"ev":"state","v":{…}}  {"ev":"stopping"}  {"ev":"error","msg":"…","theirs":true}  {"ev":"done"}
```

Shared rules live as data too, so every platform reads the same table: how to pick a peer's address, when to send HDR,
how a show moves, which icon goes with which state, and how errors are worded.

```sh
runner/parity.py --platform luch-win     # or mac, luchd
runner/report.py                         # the results matrix
```

The parity repository is not public yet; the platforms' own tests name the scenario they cover.
