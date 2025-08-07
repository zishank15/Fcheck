# backend/config.py
import os
from dotenv import load_dotenv

# Load variables from .env
load_dotenv()

class Config:
    DEBUG        = os.getenv("FLASK_DEBUG", "false").lower() == "true"
    CORS_ORIGINS = os.getenv("CORS_ORIGINS", "*")
    BRAND_API_KEY = os.getenv("BRAND_API_KEY", "")
