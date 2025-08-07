// src/components/BrandMonitor.jsx
import React, { useState } from 'react';
import LoadingButton from './LoadingButton.jsx';

export default function BrandMonitor() {
  const [domain, setDomain] = useState('');
  const [alerts, setAlerts] = useState(null);
  const [error, setError]   = useState('');
  const [loading, setLoading] = useState(false);

  const handleScan = async () => {
    setLoading(true);
    setError('');
    setAlerts(null);
    try {
      const res = await fetch('/api/brand-monitor', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ domain }),
      });
      const data = await res.json();
      setAlerts(data.alerts);
    } catch {
      setError('Network error. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-xl max-w-md mx-auto border border-gray-200 dark:border-gray-700">
      <h2 className="text-xl font-bold mb-4 text-blue-600">Brand Monitor</h2>

      <input
        type="text"
        placeholder="Brand or Domain"
        value={domain}
        onChange={e => setDomain(e.target.value)}
        className="w-full mb-4 p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-400
                   dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white"
        required
      />

      <LoadingButton onClick={handleScan} isLoading={loading}>
        Scan Brand
      </LoadingButton>

      {error && <p className="mt-4 text-red-600 dark:text-red-400">{error}</p>}

      {alerts && (
        <ul className="mt-4 text-sm text-gray-800 dark:text-gray-200 space-y-2 max-h-48 overflow-auto">
          {alerts.length === 0
            ? <li>No impersonations detected.</li>
            : alerts.map((a,i) => <li key={i}>{a}</li>)}
        </ul>
      )}
    </div>
  );
}
