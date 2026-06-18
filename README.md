# PulseBoard Screener

Personal multi-exchange crypto screener for fast market scanning, chart boards, order-book density context, local/server alerts, and PWA usage.

The project is an independent implementation inspired by public descriptions of a scalp-trading workflow. It does not copy private code, private APIs, branding, or assets from any reference product.

## Highlights

- Multi-exchange market scanner: Binance Spot/Futures, Bybit Spot/Futures, OKX Spot/Futures.
- Unified coin list with exchange priority, deduplication, volume filters, hidden coins, and color groups.
- Chart board with pagination, fullscreen chart view, focus mode, live candle updates, log scale, and up to 7x7 desktop layouts.
- Sorting by 24h/7d change and range, volume, trades, NATR, volume/trade spikes, BTC correlation, and funding.
- Order-book density map for visible markets using public order-book data, with fallback clustering when strict BRP thresholds are too high.
- Drawing tools: alert line, trend line, ray, rectangle, Fibonacci, pencil, magnet mode, undo/redo/delete.
- Local price alerts plus optional backend alerts with Telegram notifications.
- Events panel for listings, funding, and 1m/5m impulse alerts.
- PWA support with `manifest.webmanifest` and service worker.
- Settings export/import for portable profiles.

## Tech Stack

- Vanilla JavaScript
- HTML/CSS
- Python standard library HTTP backend
- Public REST/WebSocket APIs from Binance, Bybit, and OKX

No npm dependencies are required for the current prototype.

## Run

Static frontend mode:

```powershell
py -m http.server 8080
```

Open:

```text
http://127.0.0.1:8080
```

Backend mode with server-side alerts:

```powershell
py server.py
```

Open:

```text
http://127.0.0.1:8090
```

Optional Telegram notifications:

```powershell
Copy-Item .env.example .env
```

Fill `.env` with your Telegram bot token and chat ID, then start the server:

```powershell
py server.py
```

## Current Status

This is a working prototype focused on personal research and workflow exploration. It is not a trading bot and does not place real orders.

## Security Notes

- Keep `.env` private. Real Telegram tokens and chat IDs must never be committed.
- The backend is local-first and listens on `127.0.0.1` by default.
- CORS is restricted to local development origins by default via `PULSEBOARD_ALLOWED_ORIGINS`.
- The server refuses non-local hosts unless `PULSEBOARD_ALLOW_PUBLIC=1` is set explicitly.
- Do not expose `server.py` directly to the public internet. If remote access is needed, put it behind a trusted VPN/reverse proxy and add real authentication first.
- The frontend uses public market APIs only; private exchange keys are not used.

Known limitations:

- Some exchanges can temporarily fail from the browser because of CORS, geo restrictions, or public API rate limits.
- Server-side alerts currently track price thresholds; moving listing/impulse alerts fully to the backend is planned.
- Order-book density logic is heuristic and based on public market data.
- Telegram setup is environment-variable based; account binding/login is not implemented yet.

## Documentation

Detailed development notes and roadmap live in [docs/SCREENER_SPEC.md](docs/SCREENER_SPEC.md).

## Disclaimer

PulseBoard Screener is an analytics and paper-workflow prototype. It is not financial advice. Live trading would require a separate broker/exchange execution module, API key management, risk limits, and a kill switch.
