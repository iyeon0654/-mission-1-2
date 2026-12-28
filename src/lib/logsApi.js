import { getSupabase } from './supabase.js'

const TABLE = 'study_logs'

// 모든 기록을 최신순으로 가져온다.
export async function fetchLogs() {
  const { data, error } = await getSupabase()
    .from(TABLE)
    .select('*')
    .order('created_at', { ascending: false })
    .order('id', { ascending: false })

  // Supabase는 실패해도 예외를 던지지 않고 error에 담아 주므로 직접 던진다.
  if (error) throw error
  return data
}

// id가 같은 기록 하나를 가져온다. 없으면 null을 돌려준다.
export async function fetchLog(id) {
  // /logs/abc 처럼 숫자가 아닌 주소는 요청하지 않는다.
  if (!/^\d+$/.test(id)) return null

  const { data, error } = await getSupabase()
    .from(TABLE)
    .select('*')
    .eq('id', id)
    .maybeSingle()

  if (error) throw error
  return data
}

// 새 기록을 저장하고, 저장된 기록(id 포함)을 돌려준다.
export async function createLog(values) {
  const { data, error } = await getSupabase()
    .from(TABLE)
    .insert(values)
    .select()
    .single()

  if (error) throw error
  return data
}

// id가 같은 기록의 내용을 바꾼다.
export async function updateLog(id, values) {
  const { data, error } = await getSupabase()
    .from(TABLE)
    .update(values)
    .eq('id', id)
    .select()
    .single()

  if (error) throw error
  return data
}

// id가 같은 기록을 지운다.
export async function deleteLog(id) {
  const { error } = await getSupabase().from(TABLE).delete().eq('id', id)
  if (error) throw error
}
