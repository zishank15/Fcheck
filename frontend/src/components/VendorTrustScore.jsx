// src/components/VendorTrustScore.jsx
import React, { useState } from 'react';
import LoadingButton from './LoadingButton.jsx';

export default function VendorTrustScore() {
  const [vendor, setVendor] = useState('');
  const [score, setScore]   = useState(null);
  const [loading, setLoading] = useState(false);

  const handleCheck = async () => {
    setLoading(true);
    setScore(null);
    try {
      const res = await fetch('/api/vendor-score', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: vendor }),
      });
      const data = await res.json();
      setScore(data.score);
    } catch {
      setScore(-1);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-xl max-w-md mx-auto border border-gray-200 dark:border-gray-700">
      <h2 className="text-xl font-bold mb-4 text-blue-600">Vendor Trust Score</h2>

      <input
        type="text"
        placeholder="Vendor Email or Name"
        value={vendor}
        onChange={e => setVendor(e.target.value)}
        className="w-full mb-4 p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-400
                   dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white"
        required
      />

      <LoadingButton onClick={handleCheck} isLoading={loading}>
        Get Trust Score
      </LoadingButton>

      {score !== null && (
        <div className={`mt-4 p-4 rounded-md ${score >= 0 ? 'bg-indigo-100 text-indigo-800' : 'bg-red-100 text-red-800'}`}>
          {score >= 0 ? `Trust Score: ${score}/100` : 'Error fetching score.'}
        </div>
      )}
    </div>
  );
}

