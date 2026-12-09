# Identity map - Egy Store

> **This project's address is `http://egy-store.test`** - use it in reports, docs and links.
> The port `9142` is an **internal proxy detail** - never quote it as the app's address.
> Central source: `localhost-dashboard\projects.json` (edit there, not here).
> Rules: `D:\000_My Programs\AGENTS.md`

| Field | Value |
|---|---|
| **URL (use this)** | `http://egy-store.test` |
| **Internal port** | `9142` (proxy only) |
| **Autostart** | `False` |
| **Folder** | `Egystore` |
| **Type** | Static HTML |
| **Status** | READY |
| **Runner** | node (server.cjs) |
| **Windows service** | (not installed - unified supervisor) |

## Manual run

```
cd "D:\000_My Programs\Egystore"
C:\Program Files\nodejs\node.exe server.cjs 9142
```

Open: http://egy-store.test

## Environment variables

- (none)

## Process control (no Windows service)

Supervisor: **http://127.0.0.1:7790/status** - or dashboard **http://127.0.0.1:7777/**.

```
curl -X POST "http://127.0.0.1:7790/start?id=proj-egy-store"
curl -X POST "http://127.0.0.1:7790/stop?id=proj-egy-store"
curl -X POST "http://127.0.0.1:7790/restart?id=proj-egy-store"
```

Generated: 2026-12-09 17:32 by tools\register-project.ps1