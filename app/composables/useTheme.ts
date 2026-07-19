type ThemeMode = 'system' | 'light' | 'dark'
type ResolvedTheme = 'light' | 'dark'

const storageKey = 'burnpast-theme-mode'
const themeColor = {
  light: '#FAFAF9',
  dark: '#121317'
} as const

const getSystemTheme = (): ResolvedTheme => {
  if (!import.meta.client) return 'light'
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

const applyTheme = (theme: ResolvedTheme) => {
  if (!import.meta.client) return

  document.documentElement.dataset.theme = theme
  document.documentElement.style.colorScheme = theme

  const metas = document.querySelectorAll<HTMLMetaElement>('meta[name="theme-color"]')
  metas.forEach((meta) => {
    meta.content = themeColor[theme]
  })
}

export const useTheme = () => {
  const mode = useState<ThemeMode>('burnpast-theme-mode', () => 'system')
  const resolvedTheme = useState<ResolvedTheme>('burnpast-resolved-theme', () => 'light')
  let stopSystemWatcher: (() => void) | undefined

  const setMode = (nextMode: ThemeMode) => {
    mode.value = nextMode

    if (import.meta.client) {
      if (nextMode === 'system') {
        localStorage.removeItem(storageKey)
      } else {
        localStorage.setItem(storageKey, nextMode)
      }
    }

    resolvedTheme.value = nextMode === 'system' ? getSystemTheme() : nextMode
    applyTheme(resolvedTheme.value)
  }

  const toggleTheme = () => {
    setMode(resolvedTheme.value === 'dark' ? 'light' : 'dark')
  }

  const useSystemTheme = () => {
    setMode('system')
  }

  const initializeTheme = () => {
    if (!import.meta.client) return

    stopSystemWatcher?.()

    const savedMode = localStorage.getItem(storageKey)
    mode.value = savedMode === 'light' || savedMode === 'dark' ? savedMode : 'system'
    resolvedTheme.value = mode.value === 'system' ? getSystemTheme() : mode.value
    applyTheme(resolvedTheme.value)

    const media = window.matchMedia('(prefers-color-scheme: dark)')
    const handleSystemThemeChange = () => {
      if (mode.value !== 'system') return

      resolvedTheme.value = getSystemTheme()
      applyTheme(resolvedTheme.value)
    }

    media.addEventListener('change', handleSystemThemeChange)
    stopSystemWatcher = () => media.removeEventListener('change', handleSystemThemeChange)
  }

  const stopTheme = () => {
    stopSystemWatcher?.()
    stopSystemWatcher = undefined
  }

  return {
    mode,
    resolvedTheme,
    setMode,
    toggleTheme,
    useSystemTheme,
    initializeTheme,
    stopTheme
  }
}
