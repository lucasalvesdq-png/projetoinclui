import { Link, useLocation, useNavigate } from 'react-router-dom';
import { 
  LayoutDashboard, 
  PlusCircle, 
  History, 
  Settings, 
  HelpCircle,
  Sparkles,
  LogOut
} from 'lucide-react';
import { cn } from '../lib/utils';
import { useAuth } from '../contexts/AuthContext';

const MENU_ITEMS = [
  { label: 'Visão Geral', icon: LayoutDashboard, path: '/dashboard' },
  { label: 'Nova Adaptação', icon: PlusCircle, path: '/new' },
  { label: 'Todo o Histórico', icon: History, path: '/history' },
];

const SECONDARY_ITEMS = [
  { label: 'Configurações', icon: Settings, path: '/settings' },
  { label: 'Ajuda', icon: HelpCircle, path: '#' },
];

export function Sidebar({ className }: { className?: string }) {
  const location = useLocation();
  const navigate = useNavigate();
  const { signOut } = useAuth();

  const handleSignOut = async () => {
    await signOut();
    navigate('/login');
  };

  return (
    <aside className={cn("w-64 border-r border-slate-200 bg-white flex flex-col p-6 h-[calc(100vh-64px)]", className)}>
      <div className="flex-1 space-y-8">
        <div>
          <h3 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-4 px-2">Menu Principal</h3>
          <nav className="space-y-1">
            {MENU_ITEMS.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={cn(
                  "flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-bold transition-all",
                  location.pathname === item.path
                    ? "bg-indigo-50 text-indigo-600 shadow-sm"
                    : "text-slate-500 hover:bg-slate-50 hover:text-slate-900"
                )}
              >
                <item.icon className={cn("w-5 h-5", location.pathname === item.path ? "text-indigo-600" : "text-slate-400")} />
                {item.label}
              </Link>
            ))}
          </nav>
        </div>

        <div>
          <h3 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-4 px-2">Suporte</h3>
          <nav className="space-y-1">
            {SECONDARY_ITEMS.map((item) => (
              <Link
                key={item.label}
                to={item.path}
                className={cn(
                  "flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-bold transition-all",
                  location.pathname === item.path
                    ? "bg-indigo-50 text-indigo-600 shadow-sm"
                    : "text-slate-500 hover:bg-slate-50 hover:text-slate-900"
                )}
              >
                <item.icon className="w-5 h-5 text-slate-400" />
                {item.label}
              </Link>
            ))}
            <button
              onClick={handleSignOut}
              className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-bold text-slate-500 hover:bg-red-50 hover:text-red-600 transition-all"
            >
              <LogOut className="w-5 h-5" />
              Sair da Conta
            </button>
          </nav>
        </div>
      </div>

      <div className="bg-indigo-600 rounded-2xl p-4 text-white">
          <div className="flex items-center gap-2 mb-2">
            <Sparkles className="w-4 h-4 text-indigo-200" />
            <span className="text-[10px] font-bold uppercase tracking-widest">Dica Premium</span>
          </div>
          <p className="text-[11px] font-semibold leading-relaxed">
            Professores usam a "Atividade para Sala" para criar PDFs rápidos.
          </p>
      </div>
    </aside>
  );
}
