import React, { createContext, useContext, useState } from 'react';

const SettingsContext = createContext(null);

export function SettingsProvider({ children }) {
  const [realtimeEnabled, setRealtimeEnabled] = useState(() => {
    const saved = localStorage.getItem('realtimeEnabled');
    return saved ? JSON.parse(saved) : true;
  });

  const toggleRealtime = () => {
    const newValue = !realtimeEnabled;
    setRealtimeEnabled(newValue);
    localStorage.setItem('realtimeEnabled', JSON.stringify(newValue));
  };

  return (
    <SettingsContext.Provider value={{ realtimeEnabled, toggleRealtime }}>
      {children}
    </SettingsContext.Provider>
  );
}

export function useSettings() {
  return useContext(SettingsContext);
}
