# services/ad_fraud.py
def analyze_ad_fraud(campaign_id: str):
    # TODO: replace with real model or external ad-stats API
    impressions = 12000
    clicks      = 850
    ctr         = round(clicks / impressions * 100, 2)
    conversions = 120
    conv_rate   = round(conversions / clicks * 100, 2) if clicks else 0

    return {
        "impressions":    impressions,
        "clicks":         clicks,
        "ctr":            ctr,
        "conversions":    conversions,
        "conversionRate": conv_rate,
    }
