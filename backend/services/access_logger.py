# services/access_logger.py
def fetch_access_logs(user_id: str, start: str, end: str):
    # TODO: replace with real DB or API call
    return [
        {"timestamp": start, "action": "User logged in"},
        {"timestamp": end,   "action": "Viewed invoice"},
    ]
