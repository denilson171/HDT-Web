import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react'

const TOAST_DURRATION_MS = 3500
const ToastContext = createContext(null)

export function ToastProvider({ children }) {
    const [toast, setToast] = useState(null)
    const timeRef = useRef(null)

    const clearTimer = useCallback(() => {
        if (timeRef.current) {
            clearTimeout(timeRef.current)
            timeRef.current = null
        }
    }, [])

    const dismissToast = useCallback(() => {
        clearTimer()
        setToast(null)
    }, [clearTimer])

      const showToast = useCallback(
    (message, type = 'success') => {
      if (!message) return
      clearTimer()
      setToast({
        id: Date.now(),
        message: String(message),
        type,
      })
      timerRef.current = setTimeout(() => {
        setToast(null)
        timerRef.current = null
      }, TOAST_DURATION_MS)
    },
    [clearTimer],
  )

   useEffect(() => clearTimer, [clearTimer])

   return (
    <ToastContext.Provider value={{ toast, showToast, dismissToast }}>
      {children}
    </ToastContext.Provider>
  )
}

export function useToast() {
  const context = useContext(ToastContext)
  if (!context) {
    throw new Error('useToast must be used within a ToastProvider')
  }
  return context
}