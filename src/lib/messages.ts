import { supabase } from './supabase'
import type { Entry } from '../types'

const columns = 'id, name, message, mark, photo_url, created_at'

type Row = {
  id: string
  name: string
  message: string
  mark: string | null
  photo_url: string | null
  created_at: string
}

function toEntry(m: Row): Entry {
  return {
    id: m.id,
    name: m.name,
    message: m.message,
    mark: m.mark ?? '',
    date: m.created_at.slice(0, 10),
    photo: m.photo_url ?? undefined,
  }
}

export async function fetchApprovedMessages(): Promise<Entry[]> {
  const { data, error } = await supabase
    .from('messages')
    .select(columns)
    .eq('approved', true)
    .order('created_at', { ascending: true })
  if (error) throw error
  return (data ?? []).map(row => toEntry(row as Row))
}

type NewMessage = { name: string; message: string; mark: string }


export async function submitMessage({ name, message, mark }: NewMessage): Promise<Entry> {
  const { data, error } = await supabase
    .from('messages')
    .insert({ name, message, mark })
    .select(columns)
    .single()
  if (error) throw error
  return toEntry(data as Row)
}