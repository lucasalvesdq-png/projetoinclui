import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { supabase } from '../lib/supabase';
import { ArrowLeft, Share2, Download, History, Brain, Sparkles, Copy, Check } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import { motion } from 'motion/react';

export default function TransformationDetail() {
  const { id } = useParams();
  const [data, setData] = useState<any>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    async function fetchData() {
      const { data } = await supabase
        .from('transformations')
        .select('*')
        .eq('id', id)
        .single();
      
      if (data) setData(data);
    }
    fetchData();
  }, [id]);

  const handleCopy = () => {
    if (data?.ai_result) {
      navigator.clipboard.writeText(data.ai_result);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  if (!data) return (
    <div className="h-screen flex items-center justify-center">
      <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
    </div>
  );

  return (
    <div className="max-w-7xl mx-auto p-6 grid grid-cols-1 md:grid-cols-12 gap-6 pb-20">
      
      {/* Header Info */}
      <header className="md:col-span-12 flex items-center justify-between mb-4">
        <div className="flex items-center gap-4">
          <Link to="/dashboard" className="p-3 bg-white border border-slate-200 rounded-2xl hover:bg-slate-50 transition-all shadow-sm">
            <ArrowLeft className="w-5 h-5 text-slate-600" />
          </Link>
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="text-[10px] font-bold uppercase tracking-widest text-indigo-600 bg-indigo-50 px-2 py-1 rounded-md">
                {data.transformation_type.replace('_', ' ')}
              </span>
              <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400 bg-slate-100 px-2 py-1 rounded-md">
                Perfil: {data.student_profile}
              </span>
            </div>
            <h1 className="text-xl font-bold text-slate-900">{data.title}</h1>
          </div>
        </div>
        
        <div className="flex items-center gap-3">
          <button onClick={handleCopy} className="p-3 bg-white border border-slate-200 rounded-2xl hover:border-indigo-200 transition-all flex items-center gap-2 text-sm font-bold text-slate-600">
            {copied ? <Check className="w-4 h-4 text-green-500" /> : <Copy className="w-4 h-4" />}
            {copied ? 'Copiado' : 'Copiar'}
          </button>
          <button className="bg-indigo-600 text-white px-6 py-3 rounded-2xl font-bold hover:bg-indigo-700 transition-all flex items-center gap-2 shadow-lg shadow-indigo-100">
            <Download className="w-4 h-4" />
            PDF
          </button>
        </div>
      </header>

      {/* Main Content Areas */}
      <div className="md:col-span-8 space-y-6">
        <motion.section 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-3xl border border-slate-200 shadow-sm p-8"
        >
          <div className="flex items-center gap-3 mb-8">
            <div className="w-10 h-10 bg-indigo-600 rounded-2xl flex items-center justify-center shadow-lg shadow-indigo-100">
              <Sparkles className="text-white w-5 h-5" />
            </div>
            <h2 className="text-lg font-bold text-slate-800">Resultado Adaptado</h2>
          </div>
          
          <div className="prose prose-slate max-w-none text-slate-700 leading-relaxed space-y-4 markdown-body">
            <ReactMarkdown>{data.ai_result}</ReactMarkdown>
          </div>
        </motion.section>
      </div>

      <div className="md:col-span-4 space-y-6">
        {/* Original Content Recap */}
        <section className="bg-slate-50 rounded-3xl border border-slate-200 p-6">
          <h3 className="text-sm font-bold text-slate-800 mb-4 flex items-center gap-2">
            <History className="w-4 h-4 text-slate-400" />
            Conteúdo Original
          </h3>
          <p className="text-xs text-slate-500 italic line-clamp-10 leading-relaxed font-medium">
            "{data.original_content}"
          </p>
        </section>

        {/* AI Insight Card */}
        <section className="bg-indigo-900 rounded-3xl p-8 text-white relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
            <Brain className="w-24 h-24" />
          </div>
          
          <h3 className="text-[10px] font-bold uppercase tracking-widest text-indigo-300 mb-4">Por que isso ajuda?</h3>
          <p className="text-sm font-medium leading-relaxed italic">
            "Para este perfil, removemos distrações textuais e focamos em uma estrutura visual de tópicos que reduz a carga cognitiva durante o processamento da informação."
          </p>
        </section>
      </div>
    </div>
  );
}
