import { createContext, useCallback, useContext, useEffect, useState } from 'react'
import Toast from '../components/Toast.jsx'

// 어느 페이지에서든 알림을 띄울 수 있게 해 주는 전역 상태
const ToastContext = createContext(null)

export function ToastProvider({ children }) {
  const [toast, setToast] = useState(null)

  const showToast = useCallback((message) => setToast({ message }), [])

  // 알림이 뜨면 3초 뒤에 지운다. 새 알림이 뜨면 시간을 다시 잰다.
  useEffect(() => {
    if (!toast) return
    const timer = setTimeout(() => setToast(null), 3000)
    return () => clearTimeout(timer)
  }, [toast])

  return (
    <ToastContext.Provider value={showToast}>
      {children}
      <Toast message={toast?.message} />
    </ToastContext.Provider>
  )
}

export function useToast() {
  return useContext(ToastContext)
}
