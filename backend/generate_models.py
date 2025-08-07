# backend/generate_models.py

import os
import joblib
import numpy as np
from sklearn.linear_model import LogisticRegression

# Ensure models directory exists
MODELS_DIR = os.path.join(os.path.dirname(__file__), 'models')
os.makedirs(MODELS_DIR, exist_ok=True)

# 1) Invoice Verifier model
X_inv = np.array([[5,10],[10,20],[3,5],[20,2],[8,15]])
y_inv = np.array([1,1,0,0,1])
inv_model = LogisticRegression()
inv_model.fit(X_inv, y_inv)
joblib.dump(inv_model, os.path.join(MODELS_DIR, 'invoice_model.pkl'))
print("✅ Created invoice_model.pkl")

# 2) Phishing Checker model
from urllib.parse import urlparse
# we’ll simulate features for phishing model
X_phy = np.array([[5,1],[5,10],[10,0],[2,20],[8,3]])
y_phy = np.array([0,1,0,1,0])
phy_model = LogisticRegression()
phy_model.fit(X_phy, y_phy)
joblib.dump(phy_model, os.path.join(MODELS_DIR, 'phishing_model.pkl'))
print("✅ Created phishing_model.pkl")

# 3) Vendor Score model
X_ven = np.array([[10,1],[20,1],[5,0],[30,2],[15,1]])
y_ven = np.array([1,1,0,1,1])
ven_model = LogisticRegression()
ven_model.fit(X_ven, y_ven)
joblib.dump(ven_model, os.path.join(MODELS_DIR, 'vendor_score_model.pkl'))
print("✅ Created vendor_score_model.pkl")
