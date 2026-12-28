import { createClient } from '@supabase/supabase-js'

// Vite에서는 이름이 VITE_ 로 시작하는 환경변수만 브라우저 코드에서 읽을 수 있다.
const url = import.meta.env.VITE_SUPABASE_URL
const key = import.meta.env.VITE_SUPABASE_KEY

const client = url && key ? createClient(url, key) : null

export function getSupabase() {
  if (!client) {
    throw new Error('.env 파일에 Supabase 주소와 키를 넣어 주세요.')
  }
  return client
}
