# services/invoice_verifier.py
import os, joblib

MODEL_PATH = os.path.join(os.path.dirname(__file__), '..', 'models', 'invoice_model.pkl')
model = joblib.load(MODEL_PATH)

def verify_invoice(upi: str, email: str):
    features = [[len(upi), len(email)]]
    pred = model.predict(features)[0]
    label = 'valid' if pred == 1 else 'invalid'
    return {"message": f"Invoice is predicted {label}.", "prediction": int(pred)}
