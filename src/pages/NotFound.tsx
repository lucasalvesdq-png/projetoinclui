import { Link } from 'react-router-dom';
import { Home, Search, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';

export default function NotFound() {
  return (
    <div className="h-screen w-full flex flex-col items-center justify-center p-6 text-center">
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="w-32 h-32 bg-indigo-100 rounded-[2.5rem] flex items-center justify-center mb-8"
      >
        <Search className="w-16 h-16 text-indigo-600 stroke-[1.5]" />
      </motion.div>
      <h1 className="text-6xl font-black text-slate-900 mb-4 tracking-tighter">404</h1>
      <h2 className="text-2xl font-bold text-slate-800 mb-2">Conteúdo não encontrado</h2>
      <p className="text-slate-500 max-w-xs mb-10 font-medium">Parece que essa página não existe ou foi removida para um estudo melhor.</p>
      
      <div className="flex items-center gap-4">
        <Link to="/" className="flex items-center gap-2 bg-indigo-600 text-white px-8 py-3 rounded-2xl font-bold shadow-xl shadow-indigo-100 hover:bg-indigo-700 transition-all">
          <Home className="w-4 h-4" />
          Início
        </Link>
        <Link to="/new" className="flex items-center gap-2 bg-white border border-slate-200 text-slate-700 px-8 py-3 rounded-2xl font-bold hover:bg-slate-50 transition-all">
          <Sparkles className="w-4 h-4 text-indigo-600" />
          Nova Adaptação
        </Link>
      </div>
    </div>
  );
}
