import { getClient, isSupabaseConfigured } from '../lib/supabase';

export interface RestaurantItem {
  id: string;
  external_id: string;
  name: string;
  category: string;
  addr: string | null;
  phone: string | null;
  image_url: string | null;
  map_x: number | null;
  map_y: number | null;
  place_url: string | null;
  is_daejeon_taste: boolean;
  is_active: boolean;
}

export async function getRestaurants(limit = 30, category?: string): Promise<RestaurantItem[]> {
  if (!isSupabaseConfigured) return [];
  try {
    const client = getClient();
    let q = client
      .from('restaurants')
      .select('id, external_id, name, category, addr, phone, image_url, map_x, map_y, place_url, is_daejeon_taste, is_active')
      .eq('is_active', true)
      .order('last_synced_at', { ascending: false })
      .limit(limit);
    if (category && category !== 'all') q = q.eq('category', category);
    const { data, error } = await q;
    if (error) throw error;
    return data ?? [];
  } catch (e) {
    console.warn('getRestaurants:', e);
    return [];
  }
}
