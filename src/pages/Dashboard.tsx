import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';
import { 
  Zap, 
  Sparkles, 
  History, 
  ChevronRight, 
  PlusCircle,
  FileText,
  Clock,
  Brain
} from 'lucide-react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { Transformation } from '../types';

export default function Dashboard() {
  const [transformations, setTransformations] = useState<Transformation[]>([]);
  const [loading, setLoading] = useState(true);
  const [credits, setCredits] = useState<any>(null);

  useEffect(() => {
    async function fetchData() {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return;

      const { data: transData } = await supabase
        .from('transformations')
        .select('*')
        .eq('user_id', user.id)
        .order('created_at', { ascending: false })
        .limit(5);

      const { data: limitData } = await supabase
        .from('usage_limits')
        .select('*')
        .eq('user_id', user.id)
        .single();

      if (transData) setTransformations(transData);
      if (limitData) setCredits(limitData);
      setLoading(false);
    }
    fetchData();
  }, []);

  return (
    <div className="max-w-7xl mx-auto space-y-8">
      <header className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Visão Geral</h1>
          <p className="text-slate-500 font-medium mt-1">Bem-vindo de volta ao seu centro de inclusão.</p>
        </div>
        <Link 
          to="/new" 
          className="bg-indigo-600 text-white font-bold py-3 px-8 rounded-2xl shadow-xl shadow-indigo-100 hover:bg-indigo-700 transition-all flex items-center gap-2"
        >
          <PlusCircle className="w-5 h-5" />
          <span>Nova Adaptação</span>
        </Link>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
        
        {/* Quick Stats Grid */}
        <section className="md:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div className="bg-white border border-slate-200 p-8 rounded-[2.5rem] shadow-sm flex flex-col justify-between">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-indigo-50 rounded-2xl flex items-center justify-center">
                <Zap className="w-6 h-6 text-indigo-600" />
              </div>
              <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Mensal</span>
            </div>
            <div>
              <h3 className="text-slate-500 font-bold text-xs uppercase tracking-widest mb-1">Uso de Créditos</h3>
              <div className="flex items-end gap-2">
                <span className="text-4xl font-black text-slate-900">{credits?.transformations_used || 0}</span>
                <span className="text-slate-300 font-bold mb-1">/ {credits?.free_limit || 5}</span>
              </div>
              <div className="mt-4 h-2 w-full bg-slate-50 rounded-full overflow-hidden border border-slate-100">
                <div 
                  className="h-full bg-indigo-600 rounded-full transition-all duration-1000" 
                  style={{ width: `${((credits?.transformations_used || 0) / (credits?.free_limit || 5)) * 100}%` }}
                />
              </div>
            </div>
          </div>

          <div className="bg-indigo-900 border border-indigo-800 p-8 rounded-[2.5rem] shadow-xl text-white flex flex-col justify-between group overflow-hidden relative">
            <div className="absolute top-0 right-0 p-6 opacity-5 group-hover:opacity-10 transition-opacity">
              <Sparkles className="w-24 h-24" />
            </div>
            <div className="relative z-10">
              <h3 className="text-indigo-400 font-bold text-xs uppercase tracking-widest mb-4">Destaque</h3>
              <p className="text-lg font-bold leading-tight">
                "Educação não é sobre o que você ensina, mas como cada um consegue aprender."
              </p>
            </div>
            <Link to="/history" className="relative z-10 mt-6 inline-flex items-center gap-2 text-indigo-300 font-bold text-sm hover:text-white transition-colors">
              Explorar Histórico <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
        </section>

        {/* Sidebar Info */}
        <section className="md:col-span-4 bg-white border border-slate-200 p-8 rounded-[2.5rem] shadow-sm">
          <h3 className="text-sm font-bold text-slate-900 mb-6 flex items-center gap-2">
            <Brain className="w-5 h-5 text-indigo-600" />
            Último Perfil Adaptado
          </h3>
          {transformations[0] ? (
            <div className="bg-slate-50 rounded-2xl p-6 text-center">
              <div className="text-4xl mb-3">🧠</div>
              <h4 className="text-lg font-bold text-slate-900 uppercase tracking-tight">TDAH</h4>
              <p className="text-xs text-slate-400 font-medium">Você foca mais em resumos em tópicos para este perfil.</p>
            </div>
          ) : (
             <div className="bg-slate-50 rounded-2xl p-8 text-center text-slate-400 italic text-sm">
                Nenhum perfil usado ainda.
             </div>
          )}
        </section>

        {/* Recent History Table-like List */}
        <section className="md:col-span-12 bg-white border border-slate-200 p-8 rounded-[3rem] shadow-sm">
          <div className="flex items-center justify-between mb-8 px-2">
            <h2 className="text-xl font-bold text-slate-900 flex items-center gap-3">
              <History className="w-6 h-6 text-indigo-600" />
              Atividade Recente
            </h2>
            <Link to="/history" className="text-xs font-bold text-indigo-600 hover:bg-indigo-50 px-4 py-2 rounded-xl transition-all border border-transparent hover:border-indigo-100">
              Ver Histórico Completo
            </Link>
          </div>

          <div className="space-y-4">
            {loading ? (
              <div className="py-10 flex justify-center"><div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600"></div></div>
            ) : transformations.length > 0 ? transformations.map((item) => (
              <motion.div 
                key={item.id}
                className="group flex items-center justify-between p-5 bg-white border border-slate-50 rounded-3xl hover:bg-slate-50 hover:border-indigo-100 transition-all cursor-pointer"
              >
                <div className="flex items-center gap-5">
                  <div className={`w-12 h-12 rounded-2xl flex items-center justify-center font-bold text-xs shadow-inner ${
                    item.file_type === 'pdf' ? 'bg-orange-50 text-orange-600' : 'bg-blue-50 text-blue-600'
                  }`}>
                    {item.file_type?.toUpperCase() || 'TXT'}
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-slate-800 group-hover:text-indigo-600 transition-colors line-clamp-1">{item.title}</h4>
                    <div className="flex items-center gap-3 mt-1.5">
                      <span className="text-[9px] font-bold uppercase tracking-widest bg-white border border-slate-100 px-2 py-0.5 rounded text-slate-400">
                        {item.student_profile}
                      </span>
                      <span className="flex items-center gap-1.5 text-[10px] text-slate-400 font-medium">
                        <Clock className="w-3.5 h-3.5" />
                        {new Date(item.created_at).toLocaleDateString()}
                      </span>
                    </div>
                  </div>
                </div>
                <Link to={`/transformation/${item.id}`} className="p-2.5 bg-white border border-slate-200 rounded-xl text-slate-400 hover:text-indigo-600 hover:border-indigo-200 hover:shadow-sm transition-all">
                  <ChevronRight className="w-4 h-4" />
                </Link>
              </motion.div>
            )) : (
              <div className="py-16 flex flex-col items-center justify-center text-slate-300 gap-4 border-2 border-dashed border-slate-50 rounded-[2.5rem]">
                <FileText className="w-12 h-12 opacity-20" />
                <p className="text-sm font-bold text-slate-400">Sua jornada começa com sua primeira adaptação.</p>
                <Link to="/new" className="text-indigo-600 font-bold text-sm bg-indigo-50 px-6 py-2 rounded-full">Começar Agora</Link>
              </div>
            )}
          </div>
        </section>

      </div>
    </div>
  );
}
