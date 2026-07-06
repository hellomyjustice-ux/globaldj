import { getClient, STORAGE_BUCKET } from '../lib/supabase';

/**
 * 이미지 업로드 서비스 (Supabase Storage).
 *
 * TODO(supabase):
 *  - Storage 버킷(STORAGE_BUCKET) 생성 + 공개 정책 설정
 *  - 허용 확장자/최대 크기 제한(아래 validateImage 참고)은 서버 정책과 함께 이중 적용
 */

const MAX_BYTES = 5 * 1024 * 1024; // 5MB
const ALLOWED = ['image/jpeg', 'image/png', 'image/webp', 'image/gif'];

export function validateImage(file: File): string | null {
  if (!ALLOWED.includes(file.type)) return '지원하지 않는 이미지 형식입니다.';
  if (file.size > MAX_BYTES) return '이미지 크기는 5MB 이하여야 합니다.';
  return null;
}

/** 이미지 업로드 후 공개 URL 반환 */
export async function uploadImage(file: File, folder = 'uploads'): Promise<string> {
  const err = validateImage(file);
  if (err) throw new Error(err);

  const ext = file.name.split('.').pop() || 'jpg';
  const path = `${folder}/${crypto.randomUUID()}.${ext}`;

  const client = getClient();
  const { error } = await client.storage.from(STORAGE_BUCKET).upload(path, file, {
    cacheControl: '3600',
    upsert: false,
  });
  if (error) throw error;

  const { data } = client.storage.from(STORAGE_BUCKET).getPublicUrl(path);
  return data.publicUrl;
}

/** 업로드된 이미지 삭제 */
export async function deleteImage(path: string): Promise<void> {
  const { error } = await getClient().storage.from(STORAGE_BUCKET).remove([path]);
  if (error) throw error;
}
