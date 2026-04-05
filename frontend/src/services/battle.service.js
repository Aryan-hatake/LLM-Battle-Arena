import { MOCK_BATTLE_DATA } from './mockData';
import axios from 'axios'


export const fetchBattleData = async (prompt) => {
  try {
   
   const response = await axios.post('http://localhost:3000/result',{problem:prompt});
   if(response.data) return response.data.result
   return MOCK_BATTLE_DATA
  } catch (error) {
    console.error("Failed to fetch battle data:", error);
    throw error;
  }
};

