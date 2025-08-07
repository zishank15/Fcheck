# backend/app.py

from flask import Flask, request, jsonify
from flask_cors import CORS
from config import Config

from services.invoice_verifier  import verify_invoice
from services.phishing_checker  import check_url_safety
from services.vendor_score      import check_vendor_score
from services.access_logger     import fetch_access_logs
from services.ad_fraud          import analyze_ad_fraud
from services.chargeback_shield import check_chargeback
from services.brand_monitor     import scan_brand

app = Flask(__name__)
app.config.from_object(Config)
CORS(app, origins=Config.CORS_ORIGINS)

@app.errorhandler(Exception)
def handle_error(e):
    return jsonify({"error": str(e)}), 500

@app.route("/verify-invoice", methods=["POST"])
def invoice_route():
    d = request.get_json() or {}
    return jsonify(verify_invoice(d.get("upi",""), d.get("email","")))

@app.route("/scan-phishing", methods=["POST"])
def phishing_route():
    d = request.get_json() or {}
    return jsonify(check_url_safety(d.get("url","")))

@app.route("/vendor-score", methods=["POST"])
def vendor_route():
    d = request.get_json() or {}
    return jsonify(check_vendor_score(d.get("email","")))

@app.route("/access-logs", methods=["POST"])
def access_logs_route():
    d = request.get_json() or {}
    logs = fetch_access_logs(d.get("userId",""), d.get("startDate",""), d.get("endDate",""))
    return jsonify({"logs": logs})

@app.route("/ad-fraud", methods=["POST"])
def ad_fraud_route():
    d = request.get_json() or {}
    return jsonify(analyze_ad_fraud(d.get("campaignId","")))

@app.route("/chargeback-shield", methods=["POST"])
def chargeback_route():
    d = request.get_json() or {}
    return jsonify({"chargeback": check_chargeback(d.get("transactionId",""))})

@app.route("/brand-monitor", methods=["POST"])
def brand_route():
    d = request.get_json() or {}
    return jsonify({"alerts": scan_brand(d.get("domain",""))})

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000, debug=Config.DEBUG)
