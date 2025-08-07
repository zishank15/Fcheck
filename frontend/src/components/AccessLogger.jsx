// src/components/AccessLogger.jsx
import React, { useState } from 'react';
import LoadingButton from './LoadingButton.jsx';

export default function AccessLogger() {
  const [userId, setUserId]       = useState('');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate]     = useState('');
  const [logs, setLogs]           = useState(null);
  const [error, setError]         = useState('');
  const [loading, setLoading]     = useState(false);

  const handleFetch = async () => {
    setLoading(true);
    setError('');
    setLogs(null);
    try {
      const res = await fetch('/api/access-logs', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userId, startDate, endDate }),
      });
      const data = await res.json();
      setLogs(data.logs);
    } catch {
      setError('Network error. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-xl max-w-md mx-auto border border-gray-200 dark:border-gray-700">
      <h2 className="text-xl font-bold mb-4 text-blue-600">Access Logger</h2>

      <input
        type="text"
        placeholder="User ID or Email"
        value={userId}
        onChange={e => setUserId(e.target.value)}
        className="w-full mb-4 p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-400
                   dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white"
        required
      />

      <div className="grid grid-cols-2 gap-3 mb-4">
        <input
          type="date"
          value={startDate}
          onChange={e => setStartDate(e.target.value)}
          className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-400
                     dark:bg-gray-700 dark:border-gray-600"
        />
        <input
          type="date"
          value={endDate}
          onChange={e => setEndDate(e.target.value)}
          className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-400
                     dark:bg-gray-700 dark:border-gray-600"
        />
      </div>

      <LoadingButton onClick={handleFetch} isLoading={loading}>
        Fetch Logs
      </LoadingButton>

      {error && <p className="mt-4 text-red-600 dark:text-red-400">{error}</p>}

      {logs && (
        <ul className="mt-4 text-sm text-gray-800 dark:text-gray-200 space-y-2 max-h-48 overflow-auto">
          {logs.length === 0
            ? <li>No records found.</li>
            : logs.map((l,i) => (
                <li key={i}>
                  <strong>{l.timestamp}:</strong> {l.action}
                </li>
              ))
          }
        </ul>
      )}
    </div>
  );
}
