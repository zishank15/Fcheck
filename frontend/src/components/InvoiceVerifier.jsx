// src/components/InvoiceVerifier.jsx
import React, { useState } from 'react';
import LoadingButton from './LoadingButton.jsx';

export default function InvoiceVerifier() {
  const [upi, setUpi]       = useState('');
  const [email, setEmail]   = useState('');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleVerify = async () => {
    setLoading(true);
    setResult(null);
    try {
      const res = await fetch('/api/verify-invoice', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ upi, email }),
      });
      const data = await res.json();
      setResult({ ok: true, message: data.message });
    } catch {
      setResult({ ok: false, message: 'Network error. Please try again.' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-xl max-w-md mx-auto border border-gray-200 dark:border-gray-700">
      <h2 className="text-xl font-bold mb-4 text-blue-600">Invoice Verifier</h2>

      <input
        type="text"
        placeholder="Vendor UPI ID"
        value={upi}
        onChange={e => setUpi(e.target.value)}
        className="w-full mb-4 p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-400
                   dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white"
        required
      />

      <input
        type="email"
        placeholder="Vendor Email"
        value={email}
        onChange={e => setEmail(e.target.value)}
        className="w-full mb-6 p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-400
                   dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white"
        required
      />

      <LoadingButton onClick={handleVerify} isLoading={loading}>
        Verify Invoice
      </LoadingButton>

      {result && (
        <div className={`mt-4 p-4 rounded-md ${result.ok ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
          {result.message}
        </div>
      )}
    </div>
  );
}
