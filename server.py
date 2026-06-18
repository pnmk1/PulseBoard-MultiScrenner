from __future__ import annotations

import json
import os
import re
import threading
import time
import urllib.error
import urllib.parse
import urllib.request
from http import HTTPStatus
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path


ROOT = Path(__file__).resolve().parent
DATA_DIR = ROOT / "data"
ALERTS_FILE = DATA_DIR / "server_alerts.json"


def load_local_env() -> None:
    env_path = ROOT / ".env"
    if not env_path.exists():
        return
    for line in env_path.read_text(encoding="utf-8").splitlines():
        line = line.strip()
        if not line or line.startswith("#") or "=" not in line:
            continue
        key, value = line.split("=", 1)
        os.environ.setdefault(key.strip(), value.strip().strip('"').strip("'"))


load_local_env()

HOST = os.environ.get("PULSEBOARD_HOST", "127.0.0.1")
PORT = int(os.environ.get("PULSEBOARD_PORT", "8090"))
ALLOWED_ORIGINS = {
    origin.strip()
    for origin in os.environ.get(
        "PULSEBOARD_ALLOWED_ORIGINS",
        "http://127.0.0.1:8080,http://localhost:8080,http://127.0.0.1:8090,http://localhost:8090",
    ).split(",")
    if origin.strip()
}
ALLOW_PUBLIC = os.environ.get("PULSEBOARD_ALLOW_PUBLIC", "").lower() in {"1", "true", "yes"}
TELEGRAM_BOT_TOKEN = os.environ.get("TELEGRAM_BOT_TOKEN", "")
TELEGRAM_CHAT_ID = os.environ.get("TELEGRAM_CHAT_ID", "")
SYMBOL_RE = re.compile(r"^[A-Z0-9_.:-]{1,80}$")
LOCAL_HOSTS = {"127.0.0.1", "localhost", "::1"}


class AlertStore:
    def __init__(self) -> None:
        self.lock = threading.Lock()
        self.alerts: list[dict] = []
        self.fired_count = 0
        self.last_error = ""
        self.load()

    def load(self) -> None:
        DATA_DIR.mkdir(exist_ok=True)
        if not ALERTS_FILE.exists():
            self.alerts = []
            return
        try:
            payload = json.loads(ALERTS_FILE.read_text(encoding="utf-8"))
            self.alerts = payload.get("alerts", [])
            self.fired_count = int(payload.get("firedCount", 0))
        except Exception as exc:
            self.last_error = f"load: {exc}"
            self.alerts = []

    def save(self) -> None:
        DATA_DIR.mkdir(exist_ok=True)
        payload = {"alerts": self.alerts, "firedCount": self.fired_count, "savedAt": time.time()}
        ALERTS_FILE.write_text(json.dumps(payload, ensure_ascii=False, indent=2), encoding="utf-8")

    def snapshot(self) -> dict:
        with self.lock:
            active = sum(1 for alert in self.alerts if alert.get("active", True))
            return {
                "alerts": list(self.alerts),
                "active": active,
                "firedCount": self.fired_count,
                "lastError": self.last_error if active else "",
            }

    def upsert(self, alert: dict) -> dict:
        normalized = normalize_alert(alert)
        with self.lock:
            self.alerts = [item for item in self.alerts if item.get("id") != normalized["id"]]
            self.alerts.append(normalized)
            self.save()
        return normalized

    def remove(self, alert_id: str) -> bool:
        with self.lock:
            before = len(self.alerts)
            self.alerts = [item for item in self.alerts if item.get("id") != alert_id]
            changed = len(self.alerts) != before
            if changed:
                self.save()
            return changed

    def clear(self) -> None:
        with self.lock:
            self.alerts = []
            self.last_error = ""
            self.save()

    def mark_fired(self, alert_id: str, price: float, message: str) -> None:
        with self.lock:
            for alert in self.alerts:
                if alert.get("id") == alert_id:
                    alert["active"] = False
                    alert["firedAt"] = time.time()
                    alert["lastPrice"] = price
                    alert["lastMessage"] = message
                    self.fired_count += 1
                    break
            self.save()

    def is_active(self, alert_id: str) -> bool:
        with self.lock:
            return any(alert.get("id") == alert_id and alert.get("active", True) for alert in self.alerts)


STORE = AlertStore()


def normalize_alert(alert: dict) -> dict:
    alert_id = str(alert.get("id") or f"srv_{int(time.time() * 1000)}")
    base = str(alert.get("base", "")).upper().strip()
    exchange_id = str(alert.get("exchangeId", "")).upper().strip()
    symbol = str(alert.get("symbol", "")).upper().strip()
    direction = str(alert.get("direction", "above")).lower()
    price = float(alert.get("price", 0))
    if direction not in {"above", "below"}:
        raise ValueError("direction must be above or below")
    if not base or not SYMBOL_RE.match(base):
        raise ValueError("bad base")
    if exchange_id not in {"BI-F", "BI-S", "BY-F", "BY-S", "OK-F", "OK-S"}:
        raise ValueError("bad exchangeId")
    if symbol and not SYMBOL_RE.match(symbol):
        raise ValueError("bad symbol")
    if price <= 0:
        raise ValueError("bad price")
    if not symbol:
        symbol = default_symbol(base, exchange_id)
    return {
        "id": alert_id,
        "base": base,
        "exchangeId": exchange_id,
        "symbol": symbol,
        "price": price,
        "direction": direction,
        "active": bool(alert.get("active", True)),
        "createdAt": float(alert.get("createdAt") or time.time()),
        "source": "server",
    }


def default_symbol(base: str, exchange_id: str) -> str:
    if exchange_id.startswith("OK-"):
        return f"{base}-USDT-SWAP" if exchange_id == "OK-F" else f"{base}-USDT"
    return f"{base}USDT"


class PulseHandler(SimpleHTTPRequestHandler):
    server_version = "PulseBoardHTTP/0.1"

    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(ROOT), **kwargs)

    def is_origin_allowed(self) -> bool:
        origin = self.headers.get("Origin", "")
        return not origin or origin in ALLOWED_ORIGINS

    def end_headers(self) -> None:
        origin = self.headers.get("Origin", "")
        self.send_header("Cache-Control", "no-store")
        self.send_header("X-Content-Type-Options", "nosniff")
        self.send_header("Referrer-Policy", "no-referrer")
        if origin and origin in ALLOWED_ORIGINS:
            self.send_header("Access-Control-Allow-Origin", origin)
            self.send_header("Vary", "Origin")
            self.send_header("Access-Control-Allow-Methods", "GET,POST,DELETE,OPTIONS")
            self.send_header("Access-Control-Allow-Headers", "Content-Type")
        super().end_headers()

    def do_OPTIONS(self) -> None:
        if not self.is_origin_allowed():
            self.send_error(HTTPStatus.FORBIDDEN, "Origin is not allowed")
            return
        self.send_response(HTTPStatus.NO_CONTENT)
        self.end_headers()

    def do_GET(self) -> None:
        if not self.is_origin_allowed():
            self.send_error(HTTPStatus.FORBIDDEN, "Origin is not allowed")
            return
        parsed = urllib.parse.urlparse(self.path)
        if parsed.path == "/api/health":
            self.send_json(api_health())
            return
        if parsed.path == "/api/server-alerts":
            self.send_json(STORE.snapshot())
            return
        super().do_GET()

    def do_POST(self) -> None:
        if not self.is_origin_allowed():
            self.send_error(HTTPStatus.FORBIDDEN, "Origin is not allowed")
            return
        parsed = urllib.parse.urlparse(self.path)
        try:
            if parsed.path == "/api/server-alerts":
                payload = self.read_json()
                alert = STORE.upsert(payload)
                self.send_json({"ok": True, "alert": alert})
                return
            if parsed.path == "/api/server-alerts/clear":
                STORE.clear()
                self.send_json({"ok": True})
                return
            if parsed.path == "/api/telegram/test":
                ok, detail = send_telegram("PulseBoard: тестовое сообщение")
                self.send_json({"ok": ok, "detail": detail})
                return
            self.send_error(HTTPStatus.NOT_FOUND, "Unknown API path")
        except Exception as exc:
            STORE.last_error = str(exc)
            self.send_error(HTTPStatus.BAD_REQUEST, str(exc))

    def do_DELETE(self) -> None:
        if not self.is_origin_allowed():
            self.send_error(HTTPStatus.FORBIDDEN, "Origin is not allowed")
            return
        parsed = urllib.parse.urlparse(self.path)
        if parsed.path.startswith("/api/server-alerts/"):
            alert_id = urllib.parse.unquote(parsed.path.rsplit("/", 1)[-1])
            self.send_json({"ok": STORE.remove(alert_id)})
            return
        self.send_error(HTTPStatus.NOT_FOUND, "Unknown API path")

    def read_json(self) -> dict:
        length = int(self.headers.get("Content-Length", "0"))
        if length <= 0:
            return {}
        return json.loads(self.rfile.read(length).decode("utf-8"))

    def send_json(self, payload: dict, status: HTTPStatus = HTTPStatus.OK) -> None:
        body = json.dumps(payload, ensure_ascii=False).encode("utf-8")
        self.send_response(status)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)


def api_health() -> dict:
    snapshot = STORE.snapshot()
    return {
        "ok": True,
        "telegramConfigured": bool(TELEGRAM_BOT_TOKEN and TELEGRAM_CHAT_ID),
        "activeAlerts": snapshot["active"],
        "alerts": len(snapshot["alerts"]),
        "firedCount": snapshot["firedCount"],
        "lastError": snapshot["lastError"],
        "time": time.time(),
    }


def alert_worker() -> None:
    while True:
        try:
            active = [alert for alert in STORE.snapshot()["alerts"] if alert.get("active", True)]
            for alert in active:
                try:
                    price = fetch_price(alert)
                    if not STORE.is_active(alert["id"]):
                        continue
                    if price <= 0:
                        continue
                    fired = price >= alert["price"] if alert["direction"] == "above" else price <= alert["price"]
                    if fired:
                        message = alert_message(alert, price)
                        send_telegram(message)
                        STORE.mark_fired(alert["id"], price, message)
                except Exception as exc:
                    if STORE.is_active(alert.get("id", "")):
                        STORE.last_error = f"{alert.get('base', '?')}: {exc}"
            time.sleep(4)
        except Exception as exc:
            STORE.last_error = f"worker: {exc}"
            time.sleep(8)


def fetch_price(alert: dict) -> float:
    exchange_id = alert["exchangeId"]
    symbol = alert["symbol"]
    if exchange_id == "BI-F":
        data = get_json(f"https://fapi.binance.com/fapi/v1/ticker/price?symbol={urllib.parse.quote(symbol)}")
        return float(data["price"])
    if exchange_id == "BI-S":
        data = get_json(f"https://api.binance.com/api/v3/ticker/price?symbol={urllib.parse.quote(symbol)}")
        return float(data["price"])
    if exchange_id in {"BY-F", "BY-S"}:
        category = "linear" if exchange_id == "BY-F" else "spot"
        data = get_json(f"https://api.bybit.com/v5/market/tickers?category={category}&symbol={urllib.parse.quote(symbol)}")
        return float(data["result"]["list"][0]["lastPrice"])
    if exchange_id in {"OK-F", "OK-S"}:
        data = get_json(f"https://www.okx.com/api/v5/market/ticker?instId={urllib.parse.quote(symbol)}")
        return float(data["data"][0]["last"])
    raise ValueError("unsupported exchange")


def get_json(url: str, timeout: float = 8) -> dict:
    request = urllib.request.Request(url, headers={"User-Agent": "PulseBoard/0.1"})
    with urllib.request.urlopen(request, timeout=timeout) as response:
        return json.loads(response.read().decode("utf-8"))


def alert_message(alert: dict, price: float) -> str:
    sign = ">=" if alert["direction"] == "above" else "<="
    return f"PulseBoard alert: {alert['base']} {alert['exchangeId']} {price:g} {sign} {alert['price']:g}"


def send_telegram(text: str) -> tuple[bool, str]:
    if not TELEGRAM_BOT_TOKEN or not TELEGRAM_CHAT_ID:
        return False, "telegram env is not configured"
    url = f"https://api.telegram.org/bot{TELEGRAM_BOT_TOKEN}/sendMessage"
    payload = urllib.parse.urlencode({"chat_id": TELEGRAM_CHAT_ID, "text": text}).encode("utf-8")
    request = urllib.request.Request(url, data=payload, method="POST")
    try:
        with urllib.request.urlopen(request, timeout=8) as response:
            return True, response.read().decode("utf-8")
    except urllib.error.URLError as exc:
        STORE.last_error = f"telegram: {exc}"
        return False, str(exc)


def main() -> None:
    if HOST not in LOCAL_HOSTS and not ALLOW_PUBLIC:
        raise SystemExit(
            "Refusing to listen on a non-local host. "
            "Keep PULSEBOARD_HOST=127.0.0.1 for local use, or set PULSEBOARD_ALLOW_PUBLIC=1 only behind a trusted proxy/VPN."
        )
    DATA_DIR.mkdir(exist_ok=True)
    threading.Thread(target=alert_worker, daemon=True).start()
    httpd = ThreadingHTTPServer((HOST, PORT), PulseHandler)
    print(f"PulseBoard server on http://{HOST}:{PORT}")
    print(f"Telegram configured: {bool(TELEGRAM_BOT_TOKEN and TELEGRAM_CHAT_ID)}")
    httpd.serve_forever()


if __name__ == "__main__":
    main()
