import React from 'react';

const ReasoningPanel = ({ data }) => {
  if (!data) return null;

  const { problem, judgement } = data;

  return (
    <div className="w-full max-w-7xl mx-auto h-[40vh] flex flex-col gap-4">
      {/* Problem statement */}
      <div className="bg-zinc-900 border border-zinc-800 rounded-lg p-4 shrink-0 shadow-sm">
        <h2 className="text-zinc-400 text-xs font-bold uppercase tracking-wider mb-2">Problem Statement</h2>
        <p className="text-zinc-200 text-sm">{problem}</p>
      </div>

      {/* Reasoning section */}
      <div className="flex-1 min-h-0 bg-zinc-900 border border-zinc-800 rounded-lg overflow-hidden flex flex-col shadow-sm">
         <div className="px-4 py-3 bg-zinc-800/50 border-b border-zinc-800 shrink-0">
           <h2 className="text-zinc-200 font-semibold text-sm flex items-center justify-between">
              AI Judge Reasoning
              <div className="flex gap-4 text-xs font-mono">
                 <span className="text-zinc-400">Score A: <span className="text-emerald-400 font-bold">{judgement.solution_A_score}/10</span></span>
                 <span className="text-zinc-400">Score B: <span className="text-emerald-400 font-bold">{judgement.solution_B_score}/10</span></span>
              </div>
           </h2>
         </div>
         
         <div className="flex-1 overflow-y-auto p-4 custom-scrollbar text-sm space-y-6">
            <div>
              <h4 className="text-zinc-400 font-bold mb-2">Assistant A Evaluation</h4>
              <p className="text-zinc-300 leading-relaxed">{judgement.solution_A_reasoning}</p>
            </div>
            <div className="h-px bg-zinc-800 w-full" />
            <div>
              <h4 className="text-zinc-400 font-bold mb-2">Assistant B Evaluation</h4>
              <p className="text-zinc-300 leading-relaxed">{judgement.solution_B_reasoning}</p>
            </div>
         </div>
      </div>
    </div>
  );
};

export default ReasoningPanel;
