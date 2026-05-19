import { ReactNode } from 'react';

interface ResultCardProps {
  title: string;
  profile: string;
  type: string;
  content: string;
  children?: ReactNode;
}

export function ResultCard({ title, profile, type, content, children }: ResultCardProps) {
  return (
    <div className="bg-white border border-slate-200 rounded-[2.5rem] overflow-hidden shadow-sm">
      <div className="p-8 border-b border-slate-100 bg-slate-50/50">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <span className="text-[10px] font-black text-indigo-600 uppercase tracking-[0.2em] mb-2 block">Resultado da Adaptação</span>
            <h2 className="text-2xl font-bold text-slate-800 tracking-tight">{title}</h2>
          </div>
          <div className="flex items-center gap-3">
             <div className="bg-white border border-slate-200 px-4 py-2 rounded-xl shadow-sm">
                <span className="text-[10px] block text-slate-400 font-bold uppercase mb-0.5 tracking-widest">Perfil</span>
                <span className="text-xs font-bold text-slate-700">{profile.replace('_', ' ').toUpperCase()}</span>
             </div>
             <div className="bg-white border border-slate-200 px-4 py-2 rounded-xl shadow-sm">
                <span className="text-[10px] block text-slate-400 font-bold uppercase mb-0.5 tracking-widest">Método</span>
                <span className="text-xs font-bold text-slate-700">{type.replace('_', ' ').toUpperCase()}</span>
             </div>
          </div>
        </div>
      </div>
      
      <div className="p-8 prose prose-indigo max-w-none">
        <div className="markdown-body text-slate-700 leading-relaxed font-medium">
          {content}
        </div>
      </div>

      {children && (
        <div className="p-8 bg-slate-50 border-t border-slate-100 flex items-center justify-end gap-3">
          {children}
        </div>
      )}
    </div>
  );
}
