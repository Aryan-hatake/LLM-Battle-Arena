import React, { useState } from 'react';

const PromptInput = ({ onSubmit, loading }) => {
  const [prompt, setPrompt] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!prompt.trim() || loading) return;
    onSubmit(prompt);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e);
    }
  };

  return (
    <div className="w-full max-w-3xl mx-auto mt-4 shrink-0 transition-all duration-300">
      <form 
        onSubmit={handleSubmit}
        className="relative flex items-center bg-zinc-900 border border-zinc-700 rounded-xl overflow-hidden focus-within:ring-2 focus-within:ring-emerald-500/50 focus-within:border-emerald-500 transition-all shadow-lg"
      >
        <textarea
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Ask followup..."
          className="w-full bg-transparent text-zinc-200 px-4 py-4 pr-16 outline-none resize-none custom-scrollbar"
          rows={1}
          style={{ minHeight: '60px', maxHeight: '200px' }}
        />
        <button 
          type="submit"
          disabled={!prompt.trim() || loading}
          className="absolute right-3 flex items-center justify-center w-10 h-10 bg-zinc-800 hover:bg-emerald-600 disabled:bg-zinc-800/50 disabled:text-zinc-600 text-white rounded-lg transition-colors cursor-pointer disabled:cursor-not-allowed"
        >
          {loading ? (
            <div className="w-4 h-4 border-2 border-zinc-400 border-t-white rounded-full animate-spin" />
          ) : (
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="22" y1="2" x2="11" y2="13"></line>
              <polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
            </svg>
          )}
        </button>
      </form>
    </div>
  );
};

export default PromptInput;
