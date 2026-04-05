import { MOCK_BATTLE_DATA } from './mockData';

// TODO: Replace with actual backend API call when ready
export const fetchBattleData = async () => {
  try {
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 800));
    
    // Simulate backend response
    return MOCK_BATTLE_DATA;
    
    /* Example actual fetch:
    const response = await fetch('/api/battle');
    if (!response.ok) throw new Error('Network response failed');
    return response.json();
    */
  } catch (error) {
    console.error("Failed to fetch battle data:", error);
    throw error;
  }
};

