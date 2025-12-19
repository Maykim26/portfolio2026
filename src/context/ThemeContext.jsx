import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react'
import { themeStyles } from '../styles/styles'
import { queries } from '../styles/media_query'

const ThemeContext = createContext()

const getInitialTheme = () => {
  if (typeof window === 'undefined') {
    return 'light'
  }

  const saved = window.localStorage.getItem('portfolio-theme')
  if (saved === 'dark' || saved === 'light') {
    return saved
  }

  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches
  return prefersDark ? 'dark' : 'light'
}

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(getInitialTheme)

  useEffect(() => {
    window.localStorage.setItem('portfolio-theme', theme)
    const root = document.documentElement
    const config = themeStyles[theme] || themeStyles.light
    root.dataset.theme = theme
    root.style.setProperty('--accent-color', config.accent)
    root.style.setProperty('--background-color', config.background)
    root.style.setProperty('--card-color', config.card)
    root.style.setProperty('--muted', config.muted)
    root.style.setProperty('--border-color', config.border)
    root.style.setProperty('--text-color', config.color)
    const breakpoint =
      (window.matchMedia(queries.desktopUp).matches && 'desktop') ||
      (window.matchMedia(queries.tabletOnly).matches && 'tablet') ||
      'mobile'
    root.dataset.viewport = breakpoint
  }, [theme])

  const toggleTheme = () => {
    setTheme((current) => (current === 'light' ? 'dark' : 'light'))
  }

  const value = useMemo(() => ({ theme, toggleTheme }), [theme])

  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  )
}

export function useThemeContext() {
  const context = useContext(ThemeContext)
  if (!context) {
    throw new Error('useThemeContext must be used inside ThemeProvider')
  }

  return context
}
