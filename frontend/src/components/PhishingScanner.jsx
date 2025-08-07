// src/components/PhishingScanner.jsx
import React, { useState } from 'react';
import LoadingButton from './LoadingButton.jsx';

export default function PhishingScanner() {
  const [url, setUrl]       = useState('');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleScan = async () => {
    setLoading(true);
    setResult(null);
    try {
      const res = await fetch('/api/scan-phishing', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ url }),
      });
      const data = await res.json();
      setResult(data);
    } catch {
      setResult({ alert: false, message: 'Network error. Please try again.' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-xl max-w-md mx-auto border border-gray-200 dark:border-gray-700">
      <h2 className="text-xl font-bold mb-4 text-blue-600">Phishing Link Scanner</h2>

      <input
        type="url"
        placeholder="Enter URL"
        value={url}
        onChange={e => setUrl(e.target.value)}
        className="w-full mb-4 p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-400
                   dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white"
        required
      />

      <LoadingButton onClick={handleScan} isLoading={loading}>
        Check Safety
      </LoadingButton>

      {result && (
        <div className={`mt-4 p-4 rounded-md ${result.alert ? 'bg-yellow-100 text-yellow-800' : 'bg-green-100 text-green-800'}`}>
          {result.message}
        </div>
      )}
    </div>
  );
}

