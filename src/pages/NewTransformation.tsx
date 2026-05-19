import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '../lib/supabase';
import { useAuth } from '../contexts/AuthContext';
import { 
  Zap, 
  Sparkles, 
  FileUp, 
  ChevronRight, 
  CheckCircle2, 
  Brain, 
  BookOpen, 
  Eye, 
  Baby, 
  GraduationCap, 
  School,
  RefreshCw
} from 'lucide-react';
import { motion } from 'motion/react';
import { UploadBox } from '../components/UploadBox';

const PROFILES = [
  { id: 'tdah', label: 'TDAH', icon: Brain, emoji: '🧠' },
  { id: 'dislexia', label: 'Dislexia', icon: BookOpen, emoji: '📖' },
  { id: 'baixa_visao', label: 'Baixa Visão', icon: Eye, emoji: '👀' },
  { id: 'crianca', label: 'Criança', icon: Baby, emoji: '🎒' },
  { id: 'eja', label: 'Adulto EJA', icon: GraduationCap, emoji: '🎓' },
  { id: 'professor', label: 'Professor', icon: School, emoji: '🏫' },
];

const TYPES = [
  { id: 'simples', label: 'Linguagem Simples', desc: 'Transforma textos complexos em palavras fáceis.' },
  { id: 'topicos', label: 'Resumo em Tópicos', desc: 'Organiza ideias em listas para facilitar o foco.' },
  { id: 'quiz', label: 'Criar Quiz', desc: 'Gera perguntas para fixar o conhecimento.' },
  { id: 'audio', label: 'Guia de Áudio', desc: 'Prepara o texto para ser lido por narradores.' },
];

export default function NewTransformation() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [selectedProfile, setSelectedProfile] = useState('tdah');
  const [selectedType, setSelectedType] = useState('simples');
  const [content, setContent] = useState('');
  const [uploadedFile, setUploadedFile] = useState<any>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [uploadMode, setUploadMode] = useState<'text' | 'file'>('text');

  const handleTransform = async () => {
    if (uploadMode === 'text' && !content.trim()) return;
    if (uploadMode === 'file' && !uploadedFile) return;

    setIsProcessing(true);
    
    try {
      const { data: { session } } = await supabase.auth.getSession();
      
      const finalContent = uploadMode === 'file' 
        ? `[Arquivo: ${uploadedFile.file_name}] - Note: Em um cenário real, extrairíamos o texto do arquivo aqui.` 
        : content;

      const response = await fetch('/api/transform', {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${session?.access_token}`
        },
        body: JSON.stringify({
          content: finalContent,
          profile: selectedProfile,
          type: selectedType
        })
      });

      const data = await response.json();
      
      if (data.error) throw new Error(data.error);

      if (data.result) {
        const { data: insertData, error } = await supabase.from('transformations').insert({
          user_id: user?.id,
          title: uploadMode === 'file' ? uploadedFile.file_name : content.slice(0, 50) + (content.length > 50 ? '...' : ''),
          original_content: finalContent,
          original_file_url: uploadedFile?.file_url,
          file_type: uploadMode === 'file' ? uploadedFile.file_type.split('/')[1] : 'txt',
          student_profile: selectedProfile,
          transformation_type: selectedType,
          ai_result: data.result,
          status: 'completed'
        }).select().single();

        if (error) throw error;
        navigate(`/transformation/${insertData.id}`);
      }
    } catch (err: any) {
      alert(err.message || 'Erro ao processar');
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto space-y-8">
      <header>
        <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Nova Adaptação</h1>
        <p className="text-slate-500 font-medium mt-1">Siga os 3 passos para tornar seu material inclusivo.</p>
      </header>
      
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
        {/* Passo 1 */}
        <section className="md:col-span-4 bg-white rounded-[2.5rem] border border-slate-200 p-8 flex flex-col shadow-sm">
          <div className="flex items-center justify-between mb-8">
            <h2 className="font-bold text-slate-800 flex items-center gap-2 text-lg">
              <Zap className="w-5 h-5 text-indigo-50" />
              1. Qual o Perfil?
            </h2>
            <span className="text-[10px] uppercase font-bold text-slate-400 tracking-widest bg-slate-50 px-3 py-1.5 rounded-full">Obrigatorio</span>
          </div>
          <div className="grid grid-cols-2 gap-3 flex-1 overflow-y-auto pr-1 custom-scrollbar">
            {PROFILES.map((profile) => (
              <button
                key={profile.id}
                onClick={() => setSelectedProfile(profile.id)}
                className={`group relative rounded-3xl p-6 flex flex-col items-center justify-center gap-3 text-center transition-all duration-300 border-2 ${
                  selectedProfile === profile.id 
                    ? 'bg-indigo-600 border-indigo-600 text-white shadow-xl shadow-indigo-100' 
                    : 'bg-white border-slate-50 hover:border-indigo-100 hover:bg-slate-50 text-slate-600'
                }`}
              >
                <div className={`text-4xl transform transition-transform group-hover:scale-110 duration-500`}>
                  {profile.emoji}
                </div>
                <span className={`text-xs font-bold uppercase tracking-tight ${selectedProfile === profile.id ? 'text-indigo-100' : 'text-slate-500'}`}>
                  {profile.label}
                </span>
                {selectedProfile === profile.id && (
                  <motion.div layoutId="profile-dot" className="absolute top-3 right-3">
                    <CheckCircle2 className="w-4 h-4 text-white opacity-90" />
                  </motion.div>
                )}
              </button>
            ))}
          </div>
        </section>

        {/* Passo 2 */}
        <section className="md:col-span-8 bg-white rounded-[2.5rem] border border-slate-200 p-8 flex flex-col shadow-sm">
          <div className="flex items-center justify-between mb-8">
            <h2 className="font-bold text-slate-800 flex items-center gap-2 text-lg">
              <FileUp className="w-5 h-5 text-indigo-500" />
              2. Upload do Conteúdo
            </h2>
            <div className="flex bg-slate-100 p-1 rounded-xl">
              <button 
                onClick={() => setUploadMode('file')}
                className={`px-4 py-1.5 text-[10px] font-bold uppercase tracking-widest rounded-lg transition-all ${uploadMode === 'file' ? 'bg-white shadow-sm text-indigo-600 border border-slate-200' : 'text-slate-400'}`}
              >
                Arquivo
              </button>
              <button 
                onClick={() => setUploadMode('text')}
                className={`px-4 py-1.5 text-[10px] font-bold uppercase tracking-widest rounded-lg transition-all ${uploadMode === 'text' ? 'bg-white shadow-sm text-indigo-600 border border-slate-200' : 'text-slate-400'}`}
              >
                Texto
              </button>
            </div>
          </div>
          
          <div className="flex-1 flex flex-col gap-6">
            {uploadMode === 'text' ? (
              <textarea
                value={content}
                onChange={(e) => setContent(e.target.value)}
                placeholder="Cole aqui o conteúdo da apostila, capítulo ou texto que você quer adaptar..."
                className="flex-1 w-full p-8 bg-slate-50 border border-slate-100 rounded-[2rem] text-sm text-slate-700 outline-none focus:ring-4 focus:ring-indigo-50 focus:border-indigo-300 transition-all resize-none font-medium leading-relaxed shadow-inner"
              />
            ) : (
              <UploadBox userId={user?.id || ''} onUploadComplete={setUploadedFile} />
            )}

            <div className="flex flex-col md:flex-row gap-6">
              <div className="flex-1 space-y-3">
                <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest flex items-center gap-2">
                  <Sparkles className="w-4 h-4" />
                  3. Tipo de Transformação
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {TYPES.map((type) => (
                    <button
                      key={type.id}
                      onClick={() => setSelectedType(type.id)}
                      className={`p-4 rounded-[1.5rem] text-left transition-all duration-300 border-2 ${
                        selectedType === type.id 
                          ? 'bg-white border-indigo-600 shadow-sm' 
                          : 'bg-white border-slate-50 text-slate-500 hover:border-slate-200'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-1">
                        <span className={`text-sm font-bold ${selectedType === type.id ? 'text-indigo-900' : 'text-slate-700'}`}>{type.label}</span>
                        <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${selectedType === type.id ? 'border-indigo-600 bg-indigo-600' : 'border-slate-200 bg-white'}`}>
                          {selectedType === type.id && <div className="w-1.5 h-1.5 bg-white rounded-full" />}
                        </div>
                      </div>
                      <p className="text-[10px] text-slate-400 font-medium leading-tight">{type.desc}</p>
                    </button>
                  ))}
                </div>
              </div>

              <div className="md:w-64 flex items-end">
                <button 
                  onClick={handleTransform}
                  disabled={isProcessing || (uploadMode === 'text' ? !content.trim() : !uploadedFile)}
                  className="w-full bg-indigo-600 text-white font-bold h-16 rounded-[1.5rem] shadow-2xl shadow-indigo-200 hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all transform active:scale-[0.98] flex items-center justify-center gap-3"
                >
                  {isProcessing ? (
                    <>
                      <RefreshCw className="w-5 h-5 animate-spin" />
                      <span>PROCESSANDO...</span>
                    </>
                  ) : (
                    <>
                      <span>ADAPTAR AGORA</span>
                      <ChevronRight className="w-5 h-5" />
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

