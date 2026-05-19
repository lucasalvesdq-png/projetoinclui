import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';
import { User, Bell, Shield, CreditCard, ChevronRight, CheckCircle2 } from 'lucide-react';
import { motion } from 'motion/react';

export default function Settings() {
  const [profile, setProfile] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchProfile() {
      const { data: { user } } = await supabase.auth.getUser();
      if (user) {
        setProfile(user);
      }
      setLoading(false);
    }
    fetchProfile();
  }, []);

  if (loading) return null;

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-8 pb-20">
      <header>
        <h1 className="text-3xl font-bold text-slate-900">Configurações</h1>
        <p className="text-slate-500 font-medium mt-1">Gerencie sua conta e preferências de inclusão.</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
        
        {/* Profile Card */}
        <section className="md:col-span-12 bg-white rounded-3xl border border-slate-200 p-8 shadow-sm flex items-center justify-between">
          <div className="flex items-center gap-6">
            <div className="w-20 h-20 bg-indigo-100 rounded-full flex items-center justify-center border-4 border-white shadow-md">
              <User className="w-10 h-10 text-indigo-600" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-slate-900">{profile?.email?.split('@')[0]}</h2>
              <p className="text-slate-400 font-medium text-sm">{profile?.email}</p>
              <div className="mt-2 flex items-center gap-2">
                <span className="text-[10px] font-bold uppercase tracking-widest text-green-600 bg-green-50 px-2 py-1 rounded-md flex items-center gap-1">
                  <CheckCircle2 className="w-3 h-3" /> Conta Verificada
                </span>
              </div>
            </div>
          </div>
          <button className="bg-slate-50 border border-slate-200 px-6 py-2 rounded-xl text-sm font-bold text-slate-700 hover:bg-slate-100 transition-all">
            Editar Perfil
          </button>
        </section>

        {/* Settings Groups */}
        <div className="md:col-span-8 space-y-4">
          {[
            { icon: Bell, title: 'Notificações', desc: 'Alertas de transformações concluídas e dicas.' },
            { icon: Shield, title: 'Privacidade e Segurança', desc: 'Gerencie sua senha e dados da conta.' },
            { icon: CreditCard, title: 'Plano e Cobrança', desc: 'Você está no Plano Gratuito (MVP).' },
          ].map((item, i) => (
            <button key={i} className="w-full bg-white border border-slate-200 p-6 rounded-3xl flex items-center justify-between group hover:border-indigo-200 transition-all shadow-sm">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-slate-50 rounded-2xl flex items-center justify-center group-hover:bg-indigo-50 transition-all">
                  <item.icon className="w-6 h-6 text-slate-400 group-hover:text-indigo-600 transition-all" />
                </div>
                <div className="text-left">
                  <h3 className="font-bold text-slate-800">{item.title}</h3>
                  <p className="text-xs text-slate-400 font-medium">{item.desc}</p>
                </div>
              </div>
              <ChevronRight className="w-5 h-5 text-slate-300 group-hover:translate-x-1 group-hover:text-indigo-600 transition-all" />
            </button>
          ))}
        </div>

        {/* Sidebar Mini Grid */}
        <div className="md:col-span-4 space-y-4">
          <div className="bg-indigo-900 rounded-3xl p-6 text-white text-center">
            <h4 className="text-xs font-bold uppercase tracking-widest text-indigo-300 mb-2">Suporte</h4>
            <p className="text-sm font-medium mb-4">Precisa de ajuda com o produto?</p>
            <button className="w-full bg-indigo-700 hover:bg-indigo-600 py-3 rounded-xl text-sm font-bold transition-all">
              Abrir Ticket
            </button>
          </div>
          
          <div className="bg-slate-50 border border-slate-200 rounded-3xl p-6 text-center italic text-slate-400 text-xs font-medium">
            "Software desenvolvido com ❤️ para uma educação sem barreiras."
          </div>
        </div>

      </div>
    </div>
  );
}
