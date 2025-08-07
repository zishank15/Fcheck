# services/vendor_score.py
import os, joblib

MODEL_PATH = os.path.join(os.path.dirname(__file__), '..', 'models', 'vendor_score_model.pkl')
model = joblib.load(MODEL_PATH)

def check_vendor_score(email: str):
    features = [[len(email), email.count('@')]]
    prob = model.predict_proba(features)[0][1]
    score = round(prob * 100, 2)
    return {"score": score}
