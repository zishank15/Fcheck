# services/brand_monitor.py
import requests
from config import Config

def scan_brand(domain: str):
    """
    Calls an external brand-reputation API.
    """
    if not Config.BRAND_API_KEY:
        return ["Error: BRAND_API_KEY not set"]
    url = f"https://malicious-domain-checker.example.com/api?domain={domain}"
    headers = {"Authorization": f"Bearer {Config.BRAND_API_KEY}"}
    resp = requests.get(url, headers=headers, timeout=5)
    if resp.status_code != 200:
        return [f"API error: {resp.status_code}"]
    data = resp.json()
    alerts = []
    if data.get("is_malicious"):
        alerts.append(f"⚠️ {domain} marked as malicious")
    return alerts
