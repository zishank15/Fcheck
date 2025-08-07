# services/chargeback_shield.py
def check_chargeback(transaction_id: str):
    # TODO: real gateway or database lookup
    return transaction_id.endswith("X")
