import React, { createContext, useState } from 'react';

export const BattleContext = createContext();

export const BattleProvider = ({ children }) => {
  const [battleData, setBattleData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  return (
    <BattleContext.Provider value={{ battleData, setBattleData, loading, setLoading, error, setError }}>
      {children}
    </BattleContext.Provider>
  );
};
