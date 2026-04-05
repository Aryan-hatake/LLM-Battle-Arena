import { useContext } from 'react';
import { BattleContext } from '../contexts/BattleContext';
import { fetchBattleData } from '../services/battle.service';

export const useBattleManager = () => {
  const { battleData, setBattleData, loading, setLoading, error, setError } = useContext(BattleContext);

  const loadData = async (prompt) => {
    if (!prompt || !prompt.trim()) return;
    
    try {
      setLoading(true);
      setError(null);
      // Pass prompt to service
      const data = await fetchBattleData(prompt);
      setBattleData(data);
    } catch (err) {
      setError(err.message || "Failed to fetch battle data");
    } finally {
      setLoading(false);
    }
  };

  return { battleData, loading, error, loadData };
};
