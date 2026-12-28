import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { watchUser } from '../lib/authApi.js'

// 어느 페이지에서든 로그인한 사용자를 알 수 있게 해 주는 전역 상태
const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null) // 로그인하지 않았으면 null
  const [loading, setLoading] = useState(true) // 로그인했는지 확인하는 중

  useEffect(() => {
    try {
      return watchUser((nextUser) => {
        setUser(nextUser)
        setLoading(false)
      })
    } catch {
      // Supabase 설정이 없으면 로그인하지 않은 것으로 본다.
      setLoading(false)
    }
  }, [])

  // user나 loading이 바뀔 때만 새 객체를 만들어 불필요한 렌더링을 줄인다.
  const value = useMemo(() => ({ user, loading }), [user, loading])

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  return useContext(AuthContext)
}
