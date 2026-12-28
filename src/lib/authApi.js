import { getSupabase } from './supabase.js'

// 이메일과 비밀번호로 로그인한다.
export async function signIn({ email, password }) {
  const { error } = await getSupabase().auth.signInWithPassword({
    email,
    password,
  })
  if (error) throw error
}

// 지금 쓰는 브라우저에서만 로그아웃한다.
export async function signOut() {
  const { error } = await getSupabase().auth.signOut({ scope: 'local' })
  if (error) throw error
}

// 로그인 상태를 처음 확인했을 때와 바뀔 때마다 callback에 알려준다.
// 로그인했으면 사용자 정보를, 아니면 null을 넘긴다.
export function watchUser(callback) {
  const { data } = getSupabase().auth.onAuthStateChange((event, session) => {
    callback(session?.user ?? null)
  })
  return () => data.subscription.unsubscribe()
}
