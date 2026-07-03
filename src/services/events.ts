import { getClient, isSupabaseConfigured } from '../lib/supabase';
import type { WeekendEvent } from '../types';

const TABLE = 'events';

function getCurrentWeekendRange(): { start: string; end: string } {
  const now = new Date();
  const day = now.getDay();
  const diffToSat = day === 0 ? -1 : 6 - day; // if Sunday, look at last Saturday
  const sat = new Date(now);
  sat.setDate(now.getDate() + diffToSat);
  const sun = new Date(sat);
  sun.setDate(sat.getDate() + 1);
  const fmt = (d: Date) => d.toISOString().split('T')[0];
  return { start: fmt(sat), end: fmt(sun) };
}

export async function getWeekendEvents(): Promise<WeekendEvent[]> {
  if (!isSupabaseConfigured) return [];

  const { start, end } = getCurrentWeekendRange();
  const { data, error } = await getClient()
    .from(TABLE)
    .select('*')
    .eq('is_active', true)
    .lte('event_start_date', end)
    .gte('event_end_date', start)
    .order('event_start_date', { ascending: true })
    .limit(10);

  if (error) throw error;
  return (data ?? []) as WeekendEvent[];
}
