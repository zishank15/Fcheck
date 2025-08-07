// src/components/ChargebackShield.jsx
import React, { useState } from 'react';
import LoadingButton from './LoadingButton.jsx';

export default function ChargebackShield() {
  const [transactionId, setTransactionId] = useState('');
  const [result, setResult]               = useState(null);
  const [error, setError]                 = useState('');
  const [loading, setLoading]             = useState(false);

  const handleCheck = async () => {
    setLoading(true);
    setError('');
    setResult(null);
    try {
      const res = await fetch('/api/chargeback-shield', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ transactionId }),
      });
      const data = await res.json();
      setResult(data);
    } catch {
      setError('Network error. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-xl max-w-md mx-auto border border-gray-200 dark:border-gray-700">
      <h2 className="text-xl font-bold mb-4 text-blue-600">Chargeback Shield</h2>

      <input
        type="text"
        placeholder="Transaction ID"
        value={transactionId}
        onChange={e => setTransactionId(e.target.value)}
        className="w-full mb-4 p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-400
                   dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white"
        required
      />

      <LoadingButton onClick={handleCheck} isLoading={loading}>
        Check Chargeback
      </LoadingButton>

      {error && <p className="mt-4 text-red-600 dark:text-red-400">{error}</p>}

      {result && (
        <div className={`mt-4 p-4 rounded-md ${result.chargeback ? 'bg-red-100 text-red-800' : 'bg-green-100 text-green-800'}`}>
          {result.chargeback ? '⚠️ Chargeback detected.' : '✅ No chargebacks.'}
        </div>
      )}
    </div>
  );
}

