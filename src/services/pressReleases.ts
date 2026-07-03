import { getClient, isSupabaseConfigured } from '../lib/supabase';
import type { PressRelease } from '../types';

const TABLE = 'press_releases';

export async function getLatestPressReleases(limit = 6): Promise<PressRelease[]> {
  if (!isSupabaseConfigured) return [];

  const { data, error } = await getClient()
    .from(TABLE)
    .select('*')
    .eq('is_active', true)
    .order('published_at', { ascending: false })
    .limit(limit);

  if (error) throw error;
  return (data ?? []) as PressRelease[];
}
