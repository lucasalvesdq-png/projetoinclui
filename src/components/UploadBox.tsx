import { useState, useRef } from 'react';
import { Upload, File, X, Loader2, CheckCircle2, AlertCircle } from 'lucide-react';
import { cn } from '../lib/utils';

interface UploadBoxProps {
  onUploadComplete: (fileData: any) => void;
  userId: string;
}

export function UploadBox({ onUploadComplete, userId }: UploadBoxProps) {
  const [isDragging, setIsDragging] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [file, setFile] = useState<File | null>(null);
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const validateFile = (file: File) => {
    const allowedTypes = ['application/pdf', 'image/png', 'image/jpeg', 'image/jpg'];
    if (!allowedTypes.includes(file.type)) {
      return 'Formato não suportado. Use PDF, PNG ou JPG.';
    }
    if (file.size > 10 * 1024 * 1024) { // 10MB
      return 'Arquivo muito grande. O limite é 10MB.';
    }
    return null;
  };

  const handleFileChange = async (selectedFile: File) => {
    const validationError = validateFile(selectedFile);
    if (validationError) {
      setError(validationError);
      return;
    }

    setError(null);
    setFile(selectedFile);
    setUploading(true);

    try {
      const { uploadFile } = await import('../lib/storage');
      const fileData = await uploadFile(selectedFile, userId);
      onUploadComplete(fileData);
    } catch (err: any) {
      setError(err.message || 'Erro ao fazer upload do arquivo.');
      setFile(null);
    } finally {
      setUploading(false);
    }
  };

  const onDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const selectedFile = e.dataTransfer.files[0];
    if (selectedFile) handleFileChange(selectedFile);
  };

  const removeFile = () => {
    setFile(null);
    setError(null);
  };

  return (
    <div className="w-full">
      {!file ? (
        <div
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={onDrop}
          onClick={() => fileInputRef.current?.click()}
          className={cn(
            "relative border-3 border-dashed rounded-[2rem] p-12 flex flex-col items-center justify-center transition-all cursor-pointer group",
            isDragging 
              ? "border-indigo-500 bg-indigo-50" 
              : "border-slate-100 bg-slate-50 hover:border-indigo-200"
          )}
        >
          <input
            type="file"
            ref={fileInputRef}
            onChange={(e) => e.target.files && handleFileChange(e.target.files[0])}
            className="hidden"
            accept=".pdf,.png,.jpg,.jpeg"
          />
          
          <div className="p-6 bg-white rounded-3xl shadow-sm transform transition-all group-hover:scale-110 group-hover:rotate-2 border border-slate-100 mb-6">
            <Upload className="w-10 h-10 text-indigo-500" />
          </div>
          
          <div className="text-center">
            <p className="text-base text-slate-700 font-bold mb-1">Arraste seus materiais</p>
            <p className="text-sm text-slate-400 font-medium">PDF, PNG, JPG até 10MB</p>
          </div>
          
          <button className="mt-6 bg-white border border-slate-200 px-8 py-3 rounded-2xl text-sm font-bold text-slate-700 hover:bg-slate-50 hover:border-indigo-400 transition-all shadow-sm">
            Explorar meu Computador
          </button>
        </div>
      ) : (
        <div className="bg-white border border-slate-200 rounded-[2rem] p-6 flex items-center justify-between shadow-sm relative overflow-hidden group">
          <div className="flex items-center gap-4">
            <div className={cn(
              "w-12 h-12 rounded-2xl flex items-center justify-center shadow-inner",
              file.type.includes('pdf') ? "bg-orange-50 text-orange-600" : "bg-blue-50 text-blue-600"
            )}>
              <File className="w-6 h-6" />
            </div>
            <div>
              <p className="text-sm font-bold text-slate-800 truncate max-w-[200px]">{file.name}</p>
              <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">
                {(file.size / (1024 * 1024)).toFixed(2)} MB • {file.type.split('/')[1].toUpperCase()}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {uploading ? (
              <div className="flex items-center gap-2 text-indigo-600 bg-indigo-50 px-3 py-1.5 rounded-full">
                <Loader2 className="w-4 h-4 animate-spin" />
                <span className="text-[10px] font-black uppercase tracking-widest">Subindo...</span>
              </div>
            ) : (
              <div className="flex items-center gap-2 text-green-600 bg-green-50 px-3 py-1.5 rounded-full">
                <CheckCircle2 className="w-4 h-4" />
                <span className="text-[10px] font-black uppercase tracking-widest">Pronto</span>
              </div>
            )}
            
            {!uploading && (
                <button 
                onClick={removeFile}
                className="p-2 text-slate-300 hover:text-red-500 hover:bg-red-50 rounded-xl transition-all"
                >
                <X className="w-5 h-5" />
                </button>
            )}
          </div>

          {uploading && (
            <motion.div 
              initial={{ width: 0 }}
              animate={{ width: '100%' }}
              transition={{ duration: 2 }}
              className="absolute bottom-0 left-0 h-1 bg-indigo-600" 
            />
          )}
        </div>
      )}

      {error && (
        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-4 p-4 bg-red-50 border border-red-100 rounded-2xl flex items-center gap-3 text-red-600 text-sm font-bold"
        >
          <AlertCircle className="w-5 h-5 flex-shrink-0" />
          {error}
        </motion.div>
      )}
    </div>
  );
}
