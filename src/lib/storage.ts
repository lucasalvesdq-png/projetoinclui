import { supabase } from './supabase';

export async function uploadFile(file: File, userId: string) {
  // 1. Sanitize file name and create a unique path
  const fileExt = file.name.split('.').pop();
  const fileName = `${Math.random().toString(36).substring(2)}_${Date.now()}.${fileExt}`;
  const filePath = `${userId}/${fileName}`;

  // 2. Upload to Supabase Storage
  const { data, error: uploadError } = await supabase.storage
    .from('user-uploads')
    .upload(filePath, file, {
      cacheControl: '3600',
      upsert: false
    });

  if (uploadError) throw uploadError;

  // 3. Get Public URL (or signed URL depending on bucket privacy)
  const { data: { publicUrl } } = supabase.storage
    .from('user-uploads')
    .getPublicUrl(filePath);

  // 4. Save metadata to uploaded_files table
  const { data: fileData, error: dbError } = await supabase
    .from('uploaded_files')
    .insert({
      user_id: userId,
      file_name: file.name,
      file_url: publicUrl,
      file_type: file.type,
      file_size: file.size
    })
    .select()
    .single();

  if (dbError) throw dbError;

  return fileData;
}
