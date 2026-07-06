import { getClient, isSupabaseConfigured } from '../lib/supabase';

export interface PlaceItem {
  id: string;
  external_id: string;
  title: string;
  addr: string | null;
  tel: string | null;
  image_url: string | null;
  category: string;
  map_x: number | null;
  map_y: number | null;
  is_active: boolean;
}

export async function getPlaces(limit = 30, category?: string): Promise<PlaceItem[]> {
  if (!isSupabaseConfigured) return [];
  try {
    const client = getClient();
    let q = client
      .from('places')
      .select('id, external_id, title, addr, tel, image_url, category, map_x, map_y, is_active')
      .eq('is_active', true)
      .order('last_synced_at', { ascending: false })
      .limit(limit);
    if (category && category !== 'all') q = q.eq('category', category);
    const { data, error } = await q;
    if (error) throw error;
    return data ?? [];
  } catch (e) {
    console.warn('getPlaces:', e);
    return [];
  }
}
