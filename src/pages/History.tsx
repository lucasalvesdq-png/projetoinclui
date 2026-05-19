import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';
import { 
  History, 
  Search, 
  Filter, 
  ChevronRight, 
  Clock,
  MoreVertical,
  Download,
  Share2
} from 'lucide-react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { Transformation } from '../types';

export default function HistoryPage() {
  const [transformations, setTransformations] = useState<Transformation[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    async function fetchAllHistory() {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return;

      const { data } = await supabase
        .from('transformations')
        .select('*')
        .eq('user_id', user.id)
        .order('created_at', { ascending: false });

      if (data) setTransformations(data);
      setLoading(false);
    }
    fetchAllHistory();
  }, []);

  const filtered = transformations.filter(t => 
    t.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    t.student_profile.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Todo o Histórico</h1>
          <p className="text-slate-500 font-medium">Veja e gerencie todos os seus conteúdos adaptados.</p>
        </div>
        
        <div className="flex items-center gap-3">
          <div className="relative flex-1 md:w-64">
            <Search className="absolute left-3 top-3 w-4 h-4 text-slate-400" />
            <input 
              type="text" 
              placeholder="Buscar histórico..."
              className="w-full pl-10 pr-4 py-2 bg-white border border-slate-200 rounded-xl text-sm outline-none focus:ring-2 focus:ring-indigo-500 transition-all"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <button className="p-2 bg-white border border-slate-200 rounded-xl hover:bg-slate-50 transition-all text-slate-600">
            <Filter className="w-5 h-5" />
          </button>
        </div>
      </header>

      {loading ? (
        <div className="py-20 flex justify-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600"></div>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4">
          {filtered.length > 0 ? filtered.map((item) => (
            <motion.div 
              key={item.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="group bg-white border border-slate-200 p-5 rounded-3xl hover:border-indigo-200 hover:shadow-lg hover:shadow-indigo-50 transition-all flex items-center justify-between"
            >
              <div className="flex items-center gap-6">
                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center font-bold text-sm shadow-inner ${
                  item.file_type === 'pdf' ? 'bg-orange-50 text-orange-600' : 'bg-blue-50 text-blue-600'
                }`}>
                  {item.file_type?.toUpperCase() || 'TXT'}
                </div>
                <div>
                  <h3 className="text-lg font-bold text-slate-800 group-hover:text-indigo-600 transition-colors line-clamp-1">
                    {item.title}
                  </h3>
                  <div className="flex items-center gap-4 mt-1">
                    <span className="text-[10px] uppercase font-bold text-indigo-600 bg-indigo-50 px-2.5 py-1 rounded-md">
                      {item.student_profile.replace('_', ' ')}
                    </span>
                    <div className="flex items-center gap-1.5 text-slate-400 text-xs font-medium">
                      <Clock className="w-3.5 h-3.5" />
                      {new Date(item.created_at).toLocaleDateString('pt-BR')}
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="flex items-center gap-2">
                <button className="p-2 text-slate-400 hover:text-indigo-600 transition-colors hidden md:block">
                  <Download className="w-5 h-5" />
                </button>
                <button className="p-2 text-slate-400 hover:text-indigo-600 transition-colors hidden md:block">
                  <Share2 className="w-5 h-5" />
                </button>
                <Link 
                  to={`/transformation/${item.id}`}
                  className="ml-4 flex items-center gap-2 bg-slate-50 text-slate-700 px-6 py-2.5 rounded-2xl font-bold text-sm hover:bg-indigo-600 hover:text-white transition-all shadow-sm"
                >
                  Ver Resultado
                  <ChevronRight className="w-4 h-4" />
                </Link>
                <button className="p-2 text-slate-400 hover:text-slate-700">
                  <MoreVertical className="w-5 h-5" />
                </button>
              </div>
            </motion.div>
          )) : (
            <div className="py-24 flex flex-col items-center justify-center text-slate-400 gap-4 bg-white border-2 border-dashed border-slate-100 rounded-[3rem]">
              <History className="w-16 h-16 opacity-10" />
              <div className="text-center">
                <p className="text-lg font-bold text-slate-600">Nenhum resultado encontrado</p>
                <p className="text-sm">Tente ajustar sua busca ou crie uma nova adaptação.</p>
              </div>
              <Link to="/new" className="mt-2 text-indigo-600 font-bold hover:underline">Iniciar nova adaptação</Link>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
