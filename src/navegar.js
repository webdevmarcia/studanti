import { useSyncExternalStore } from 'react'

const listeners = new Set()

function subscribe(listener) {
  listeners.add(listener)
  window.addEventListener('popstate', listener)
  return () => {
    listeners.delete(listener)
    window.removeEventListener('popstate', listener)
  }
}

export function navigate(path) {
  if (path !== window.location.pathname) window.history.pushState(null, '', path)
  window.scrollTo(0, 0)
  listeners.forEach((listener) => listener())
}

export function usePathname() {
  return useSyncExternalStore(subscribe, () => window.location.pathname)
}
