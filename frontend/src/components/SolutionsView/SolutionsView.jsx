
import React from 'react';
import SolutionCard from '../SolutionCard/SolutionCard';

const SolutionsView = ({ data }) => {
  if (!data) return null;

  const { solution_A, solution_B, judgement } = data;
  
  // Highlighting logic
  const aWins = judgement.solution_A_score > judgement.solution_B_score;
  const bWins = judgement.solution_B_score > judgement.solution_A_score;

  return (
    <div className="flex flex-col lg:flex-row gap-6 w-full max-w-7xl mx-auto mb-6">
      <SolutionCard 
        title="Assistant A" 
        content={solution_A} 
        isHighlighted={aWins} 
      />
      <SolutionCard 
        title="Assistant B" 
        content={solution_B} 
        isHighlighted={bWins} 
      />
    </div>
  );
};

export default SolutionsView;
