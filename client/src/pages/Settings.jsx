import React from 'react';
import { useSettings } from '../context/SettingsContext';

export default function Settings() {
  const { realtimeEnabled, toggleRealtime } = useSettings();

  return (
    <div className="container">
      <h1>Settings</h1>
      <div className="card">
        <h3>Real-time Updates</h3>
        <label style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <input
            type="checkbox"
            checked={realtimeEnabled}
            onChange={toggleRealtime}
          />
          Enable real-time updates across tabs
        </label>
        <p style={{ fontSize: '14px', color: '#6b7280', marginTop: '8px' }}>
          When enabled, changes made in one tab will automatically appear in other open tabs.
        </p>
      </div>
    </div>
  );
}
