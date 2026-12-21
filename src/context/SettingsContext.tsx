import { useCallback, useEffect, useState } from 'react'
import type { ReactNode } from 'react'
import { DEFAULT_SETTINGS } from '../lib/config'
import { isSupabaseConfigured, supabase } from '../lib/supabase'
import type { SiteSettings } from '../types'
import { SettingsContext } from './settings'

export function SettingsProvider({ children }: { children: ReactNode }) {
  const [settings, setSettings] = useState<SiteSettings>({
    ...DEFAULT_SETTINGS,
    whatsapp_number: import.meta.env.VITE_WHATSAPP_NUMBER || DEFAULT_SETTINGS.whatsapp_number,
  })
  const [loading, setLoading] = useState(isSupabaseConfigured)
  const [error, setError] = useState('')

  const refresh = useCallback(async () => {
    const client = supabase
    if (!client) return
    setLoading(true)
    const { data, error: settingsError } = await client
      .from('site_settings')
      .select('*')
      .eq('id', true)
      .maybeSingle()
    if (settingsError) {
      setError('Website settings could not be loaded.')
    } else if (data) {
      setSettings({
        ...DEFAULT_SETTINGS,
        ...data,
        whatsapp_number: data.whatsapp_number || DEFAULT_SETTINGS.whatsapp_number,
      })
      setError('')
    }
    setLoading(false)
  }, [])

  useEffect(() => {
    const timeout = window.setTimeout(() => void refresh(), 0)
    return () => window.clearTimeout(timeout)
  }, [refresh])

  return (
    <SettingsContext.Provider value={{ settings, loading, error, refresh }}>
      {children}
    </SettingsContext.Provider>
  )
}
