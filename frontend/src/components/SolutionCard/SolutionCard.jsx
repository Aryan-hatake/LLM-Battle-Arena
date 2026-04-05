import React from 'react';
import ReactMarkdown from 'react-markdown';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { vscDarkPlus } from 'react-syntax-highlighter/dist/esm/styles/prism';

const SolutionCard = ({ title, content, isHighlighted }) => {
  return (
    <div 
      className={`flex-1 flex flex-col h-[60vh] bg-zinc-900 border border-zinc-800 rounded-lg overflow-hidden transition-all duration-300 ${
        isHighlighted ? 'ring-2 ring-emerald-500 shadow-[0_0_15px_rgba(16,185,129,0.3)]' : ''
      }`}
    >
      <div className="flex items-center justify-between px-4 py-3 bg-zinc-800/50 border-b border-zinc-800">
        <h3 className="text-zinc-200 font-semibold text-sm">{title}</h3>
        {isHighlighted && <span className="text-xs font-bold text-emerald-400 bg-emerald-400/10 px-2 py-1 rounded">Winner</span>}
      </div>
      
      {/* Custom Scrollbar area */}
      <div className="flex-1 overflow-y-auto p-4 custom-scrollbar text-zinc-300 text-sm leading-relaxed">
        <ReactMarkdown
          components={{
            code({node, inline, className, children, ...props}) {
              const match = /language-(\w+)/.exec(className || '')
              return !inline && match ? (
                <div className="my-4 rounded-md overflow-hidden border border-zinc-700">
                   <div className="bg-zinc-800 text-zinc-400 text-xs px-3 py-1 font-mono uppercase border-b border-zinc-700">
                      {match[1]}
                   </div>
                  <SyntaxHighlighter
                    {...props}
                    children={String(children).replace(/\n$/, '')}
                    style={vscDarkPlus}
                    language={match[1]}
                    PreTag="div"
                    customStyle={{ margin: 0, background: '#1e1e1e', padding: '1rem', fontSize: '0.875rem' }}
                  />
                </div>
              ) : (
                <code {...props} className="bg-zinc-800 px-1.5 py-0.5 rounded text-pink-400 font-mono text-xs">
                  {children}
                </code>
              )
            }
          }}
        >
          {content}
        </ReactMarkdown>
      </div>
    </div>
  );
};

export default SolutionCard;
