import React from 'react';
import './App.css';
import { BattleProvider } from '../contexts/BattleContext';
import BattleArena from '../components/BattleArena/BattleArena';

function App() {
  return (
    <BattleProvider>
      <BattleArena />
    </BattleProvider>
  );
}

export default App;
