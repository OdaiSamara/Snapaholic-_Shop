import React, { useEffect } from 'react'

export default function Toast({ message, onClose }) {
  useEffect(() => {
    if (!message) return undefined
    const timer = window.setTimeout(onClose, 2800)
    return () => window.clearTimeout(timer)
  }, [message, onClose])
  if (!message) return null
  return <div role="status" aria-live="polite" className="fixed bottom-5 left-5 z-[70] max-w-[calc(100%-40px)] rounded-lg bg-ink px-5 py-3 text-sm text-white shadow-2xl">{message}</div>
}
