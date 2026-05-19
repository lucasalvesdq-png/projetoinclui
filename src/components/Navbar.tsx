import { LogOut, User, Settings as SettingsIcon, LayoutDashboard, Sparkles } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { supabase } from '../lib/supabase';
import { useEffect, useState } from 'react';
import { useAuth } from '../contexts/AuthContext';

export default function Navbar() {
  const navigate = useNavigate();
  const { user, signOut } = useAuth();
  const [credits, setCredits] = useState<number | null>(null);

  useEffect(() => {
    if (!user) return;

    async function fetchCredits() {
      const { data } = await supabase
        .from('usage_limits')
        .select('transformations_used, free_limit')
        .eq('user_id', user.id)
        .single();
      
      if (data) {
        setCredits(data.free_limit - data.transformations_used);
      }
    }
    fetchCredits();
  }, [user]);

  const handleSignOut = async () => {
    await signOut();
    navigate('/login');
  };

  return (
    <nav className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-8 flex-shrink-0 sticky top-0 z-50">
      <div className="flex items-center gap-2">
        <Link to="/dashboard" className="flex items-center gap-2">
          <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
            <Sparkles className="text-white w-5 h-5" />
          </div>
          <h1 className="text-xl font-bold tracking-tight text-indigo-900">Inclui<span className="text-indigo-500">.AI</span></h1>
        </Link>
      </div>

      <div className="flex items-center gap-6">
        <div className="hidden md:flex items-center gap-2 bg-indigo-50 px-3 py-1.5 rounded-full border border-indigo-100">
          <div className="w-2 h-2 rounded-full bg-indigo-500 animate-pulse"></div>
          <span className="text-xs font-semibold text-indigo-700">
            {credits !== null ? `${credits} Créditos Restantes` : 'Carregando...'}
          </span>
        </div>

        <div className="flex items-center gap-4">
          <Link to="/dashboard" title="Dashboard">
            <LayoutDashboard className="w-5 h-5 text-slate-500 hover:text-indigo-600 transition-colors" />
          </Link>
          <Link to="/settings" title="Configurações">
            <SettingsIcon className="w-5 h-5 text-slate-500 hover:text-indigo-600 transition-colors" />
          </Link>
          <button 
            onClick={handleSignOut}
            className="flex items-center gap-2 text-slate-500 hover:text-red-500 transition-colors"
            title="Sair"
          >
            <LogOut className="w-5 h-5" />
          </button>
          
          <div className="h-8 w-8 bg-indigo-100 rounded-full border border-indigo-200 flex items-center justify-center overflow-hidden">
            {user?.user_metadata?.avatar_url ? (
              <img src={user.user_metadata.avatar_url} alt="Profile" className="w-full h-full object-cover" />
            ) : (
              <User className="w-4 h-4 text-indigo-600" />
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
