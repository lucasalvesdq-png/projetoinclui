import { Sparkles, Brain, GraduationCap, ChevronRight, CheckCircle2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';

export default function Landing() {
  return (
    <div className="bg-[#f8fafc] min-h-screen">
      {/* Hero Section */}
      <header className="max-w-7xl mx-auto px-6 pt-20 pb-16 text-center">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="inline-flex items-center gap-2 bg-indigo-50 border border-indigo-100 px-4 py-2 rounded-full mb-8"
        >
          <Sparkles className="w-4 h-4 text-indigo-600" />
          <span className="text-xs font-bold text-indigo-700 uppercase tracking-wider">Educação para Todos</span>
        </motion.div>
        
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-5xl md:text-7xl font-extrabold text-slate-900 mb-6 tracking-tight leading-tight"
        >
          Incluindo corações, <br />
          <span className="text-indigo-600">desbloqueando mentes.</span>
        </motion.h1>
        
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="max-w-2xl mx-auto text-slate-500 text-lg md:text-xl font-medium mb-10 leading-relaxed"
        >
          A plataforma que usa Inteligência Artificial para tornar qualquer material didático acessível e adaptado para cada estilo de aprendizagem.
        </motion.p>
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <Link 
            to="/auth" 
            className="w-full sm:w-auto bg-indigo-600 text-white font-bold py-4 px-10 rounded-2xl shadow-xl shadow-indigo-100 hover:bg-indigo-700 transition-all"
          >
            COMEÇAR AGORA
          </Link>
          <a 
            href="#how-it-works" 
            className="w-full sm:w-auto bg-white text-slate-700 font-bold py-4 px-10 rounded-2xl border border-slate-200 hover:bg-slate-50 transition-all"
          >
            VER COMO FUNCIONA
          </a>
        </motion.div>
      </header>

      {/* Bento Landing Grid */}
      <section className="max-w-7xl mx-auto px-6 pb-24 grid grid-cols-1 md:grid-cols-12 gap-6">
        
        <div className="md:col-span-8 bg-white border border-slate-200 rounded-[3rem] p-12 shadow-sm flex flex-col md:flex-row items-center gap-12 overflow-hidden relative group">
          <div className="absolute -top-24 -right-24 w-64 h-64 bg-indigo-50 rounded-full blur-3xl opacity-50 group-hover:opacity-100 transition-opacity duration-1000" />
          
          <div className="flex-1 relative z-10">
            <h3 className="text-3xl font-bold text-slate-900 mb-6">Educação Adaptativa</h3>
            <p className="text-slate-500 font-medium leading-relaxed text-lg mb-8">
              Nossa tecnologia adapta textos complexos em versões simplificadas, áudios explicativos ou quizzes dinâmicos em segundos.
            </p>
            <div className="space-y-4">
              {[
                'Adaptado para TDAH e Autismo',
                'Focado em acessibilidade visual',
                'Reforço escolar com linguagem fácil'
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-3">
                  <div className="w-6 h-6 bg-green-50 rounded-full flex items-center justify-center">
                    <CheckCircle2 className="w-4 h-4 text-green-500" />
                  </div>
                  <span className="text-slate-700 font-bold text-sm tracking-tight">{item}</span>
                </div>
              ))}
            </div>
          </div>
          
          <div className="w-full md:w-64 aspect-square bg-slate-50 rounded-3xl border border-slate-100 flex items-center justify-center p-8 relative z-10 shadow-inner">
            <Brain className="w-full h-full text-indigo-200 animate-pulse" />
          </div>
        </div>

        <div className="md:col-span-4 bg-indigo-950 rounded-[3rem] p-12 text-white shadow-xl flex flex-col justify-between">
          <div>
            <GraduationCap className="w-12 h-12 text-indigo-400 mb-8" />
            <h3 className="text-2xl font-bold mb-4">Para Professores</h3>
            <p className="text-indigo-200 font-medium leading-relaxed">
              Crie materiais inclusivos para sua sala de aula em minutos. Gaste menos tempo editando e mais tempo ensinando.
            </p>
          </div>
          <Link to="/auth" className="mt-8 flex items-center gap-2 text-indigo-400 font-bold hover:gap-4 transition-all">
            Experimentar como Professor <ChevronRight className="w-5 h-5" />
          </Link>
        </div>

        <div className="md:col-span-4 bg-white border border-slate-200 rounded-[3rem] p-8 shadow-sm text-center">
            <div className="w-16 h-16 bg-orange-50 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl">⚡</span>
            </div>
            <h4 className="font-bold text-lg mb-2 text-slate-900">Velocidade Incrível</h4>
            <p className="text-slate-500 text-sm font-medium leading-relaxed">Adapte páginas inteiras em menos de 5 segundos.</p>
        </div>

        <div className="md:col-span-4 bg-white border border-slate-200 rounded-[3rem] p-8 shadow-sm text-center">
            <div className="w-16 h-16 bg-blue-50 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl">🔒</span>
            </div>
            <h4 className="font-bold text-lg mb-2 text-slate-900">Segurança Total</h4>
            <p className="text-slate-500 text-sm font-medium leading-relaxed">Seus dados e materiais educacionais estão seguros conosco.</p>
        </div>

        <div className="md:col-span-4 bg-white border border-slate-200 rounded-[3rem] p-8 shadow-sm text-center">
            <div className="w-16 h-16 bg-purple-50 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl">🎁</span>
            </div>
            <h4 className="font-bold text-lg mb-2 text-slate-900">Grátis para Começar</h4>
            <p className="text-slate-500 text-sm font-medium leading-relaxed">Suas primeiras 5 transformações são por nossa conta.</p>
        </div>

      </section>

      {/* Footer */}
      <footer className="border-t border-slate-200 py-12 text-center bg-white">
        <div className="flex items-center justify-center gap-2 mb-6">
          <div className="w-6 h-6 bg-indigo-600 rounded-md flex items-center justify-center">
            <Sparkles className="text-white w-4 h-4" />
          </div>
          <span className="font-extrabold text-slate-900 tracking-tight">Inclui.AI</span>
        </div>
        <p className="text-slate-400 text-sm font-medium tracking-tight">
          © 2026 Inclui.AI - Tecnologia para uma educação universal.
        </p>
      </footer>
    </div>
  );
}
