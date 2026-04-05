import React from 'react';
import { useBattleManager } from '../../hooks/useBattleManager';
import SolutionsView from '../SolutionsView/SolutionsView';
import ReasoningPanel from '../ReasoningPanel/ReasoningPanel';
import PromptInput from '../PromptInput/PromptInput';

const BattleArena = () => {
  const { battleData, loading, error, loadData } = useBattleManager();

  const handlePromptSubmit = (prompt) => {
    loadData(prompt);
  };

  return (
    <div className="min-h-screen bg-[#0E0E0E] p-6 flex flex-col font-sans">
      <header className="w-full max-w-7xl mx-auto mb-8 shrink-0">
        <h1 className="text-3xl font-bold text-white tracking-tight flex items-center gap-2">
          <span>Arena</span>
          <span className="text-xs align-top px-2 py-0.5 bg-zinc-800 rounded text-zinc-400 font-mono font-medium">v1.0</span>
        </h1>
        <p className="text-zinc-500 mt-1">Comparing LLM responses side-by-side.</p>
      </header>
      
      {/* Main Content Area */}
      <main className="flex-1 flex flex-col w-full h-full max-w-7xl mx-auto overflow-hidden relative">
        {loading && !battleData ? (
          <div className="flex-1 flex flex-col items-center justify-center gap-4">
            <div className="w-8 h-8 border-4 border-zinc-700 border-t-emerald-500 rounded-full animate-spin" />
            <p className="text-zinc-400 font-medium">Evaluating solutions...</p>
          </div>
        ) : error ? (
           <div className="flex-1 flex items-center justify-center">
             <div className="bg-red-500/10 border border-red-500/20 text-red-400 px-6 py-4 rounded-lg">
               Error loading battle string: {error}
             </div>
           </div>
        ) : !battleData ? (
           <div className="flex-1 flex items-center justify-center">
              <p className="text-zinc-500 text-lg">Enter a prompt below to start the battle!</p>
           </div>
        ) : (
          <div className="flex-1 flex flex-col customize-me  p-[1rem] overflow-auto max-h-[calc(100vh-250px)]">
            <SolutionsView data={battleData} />
            <ReasoningPanel data={battleData} />
          </div>
        )}
      </main>

      {/* Fixed form area at the bottom */}
      <div className="mt-4 shrink-0 w-full max-w-7xl mx-auto">
        <PromptInput onSubmit={handlePromptSubmit} loading={loading} />
      </div>
    </div>
  );
};

export default BattleArena;
