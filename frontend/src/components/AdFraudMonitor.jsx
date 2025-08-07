// src/components/AdFraudMonitor.jsx
import React, { useState } from 'react';
import LoadingButton from './LoadingButton.jsx';

export default function AdFraudMonitor() {
  const [campaignId, setCampaignId] = useState('');
  const [metrics, setMetrics]       = useState(null);
  const [error, setError]           = useState('');
  const [loading, setLoading]       = useState(false);

  const handleCheck = async () => {
    setLoading(true);
    setError('');
    setMetrics(null);
    try {
      const res = await fetch('/api/ad-fraud', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ campaignId }),
      });
      const data = await res.json();
      setMetrics(data);
    } catch {
      setError('Network error. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-xl max-w-md mx-auto border border-gray-200 dark:border-gray-700">
      <h2 className="text-xl font-bold mb-4 text-blue-600">Ad Fraud Monitor</h2>

      <input
        type="text"
        placeholder="Campaign ID"
        value={campaignId}
        onChange={e => setCampaignId(e.target.value)}
        className="w-full mb-4 p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-400
                   dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white"
        required
      />

      <LoadingButton onClick={handleCheck} isLoading={loading}>
        Check Campaign
      </LoadingButton>

      {error && <p className="mt-4 text-red-600 dark:text-red-400">{error}</p>}

      {metrics && (
        <div className="mt-4 space-y-1 text-sm text-gray-800 dark:text-gray-200">
          <p><strong>Impressions:</strong> {metrics.impressions}</p>
          <p><strong>Clicks:</strong> {metrics.clicks}</p>
          <p><strong>CTR:</strong> {metrics.ctr}%</p>
          <p><strong>Conversions:</strong> {metrics.conversions}</p>
          <p><strong>Conversion Rate:</strong> {metrics.conversionRate}%</p>
        </div>
      )}
    </div>
  );
}
