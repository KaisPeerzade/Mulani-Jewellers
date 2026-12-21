import { createContext, useContext } from 'react'
import type { SiteSettings } from '../types'

export interface SettingsValue {
  settings: SiteSettings
  loading: boolean
  error: string
  refresh: () => Promise<void>
}

export const SettingsContext = createContext<SettingsValue | null>(null)

export function useSettings() {
  const context = useContext(SettingsContext)
  if (!context) throw new Error('useSettings must be used inside SettingsProvider')
  return context
}
