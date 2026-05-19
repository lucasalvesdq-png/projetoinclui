export type StudentProfile = 'tdah' | 'dislexia' | 'baixa_visao' | 'crianca' | 'eja' | 'professor' | 'autismo' | 'dificuldade_leitura';

export type TransformationType = 'simples' | 'topicos' | 'quiz' | 'audio' | 'glossario' | 'passo_a_passo' | 'atividade';

export interface Transformation {
  id: string;
  user_id: string;
  title: string;
  original_content: string;
  original_file_url?: string;
  file_type?: string;
  student_profile: StudentProfile;
  transformation_type: TransformationType;
  ai_result: string;
  status: 'pending' | 'completed' | 'failed';
  created_at: string;
}

export interface UsageLimit {
  transformations_used: number;
  free_limit: number;
}
