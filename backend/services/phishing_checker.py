# services/phishing_checker.py
import os, joblib
from urllib.parse import urlparse

MODEL_PATH = os.path.join(os.path.dirname(__file__), '..', 'models', 'phishing_model.pkl')
model = joblib.load(MODEL_PATH)

def check_url_safety(url: str):
    p = urlparse(url)
    features = [[len(p.netloc), len(p.path)]]
    pred = model.predict(features)[0]
    alert = bool(pred)
    msg = "⚠️ Suspicious URL detected." if alert else "✅ URL appears safe."
    return {"alert": alert, "message": msg}
