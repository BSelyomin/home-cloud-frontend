import { createContext, useContext, useState, useEffect, ReactNode } from 'react';

interface ThemeContextType {
  isDark: boolean;
  toggleTheme: () => void;
  accentColor: string;
  setAccentColor: (color: string) => void;
  gridStyle: 'small' | 'medium' | 'large';
  setGridStyle: (style: 'small' | 'medium' | 'large') => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [isDark, setIsDark] = useState(false);
  const [accentColor, setAccentColorState] = useState('#3b82f6');
  const [gridStyle, setGridStyle] = useState<'small' | 'medium' | 'large'>('medium');

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDark]);

  useEffect(() => {
    // Apply accent color as CSS variable
    document.documentElement.style.setProperty('--accent-color', accentColor);
    
    // Apply accent-based styles to various UI elements
    const style = document.createElement('style');
    style.id = 'dynamic-accent-styles';
    
    // Remove existing style if present
    const existing = document.getElementById('dynamic-accent-styles');
    if (existing) existing.remove();
    
    // Generate accent color variations
    const hexToRgb = (hex: string) => {
      const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
      return result ? {
        r: parseInt(result[1], 16),
        g: parseInt(result[2], 16),
        b: parseInt(result[3], 16)
      } : { r: 59, g: 130, b: 246 };
    };
    
    const rgb = hexToRgb(accentColor);
    
    style.innerHTML = `
      :root {
        --accent-rgb: ${rgb.r}, ${rgb.g}, ${rgb.b};
        --accent-50: rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, 0.05);
        --accent-100: rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, 0.1);
        --accent-200: rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, 0.2);
        --accent-500: ${accentColor};
        --accent-600: rgba(${Math.max(0, rgb.r - 20)}, ${Math.max(0, rgb.g - 20)}, ${Math.max(0, rgb.b - 20)}, 1);
        --accent-700: rgba(${Math.max(0, rgb.r - 40)}, ${Math.max(0, rgb.g - 40)}, ${Math.max(0, rgb.b - 40)}, 1);
      }
      
      .dark {
        --accent-900: rgba(${Math.min(255, rgb.r + 40)}, ${Math.min(255, rgb.g + 40)}, ${Math.min(255, rgb.b + 40)}, 0.2);
      }
      
      /* Apply accent color to various components */
      .bg-blue-600, .bg-blue-500 {
        background-color: var(--accent-500) !important;
      }
      
      .hover\\:bg-blue-700:hover, .hover\\:bg-blue-600:hover {
        background-color: var(--accent-600) !important;
      }
      
      .text-blue-600 {
        color: var(--accent-500) !important;
      }
      
      .border-blue-500 {
        border-color: var(--accent-500) !important;
      }
      
      .bg-blue-100 {
        background-color: var(--accent-100) !important;
      }
      
      .dark .bg-blue-900 {
        background-color: var(--accent-900) !important;
      }
      
      .focus\\:ring-blue-500:focus {
        --tw-ring-color: var(--accent-500) !important;
      }
    `;
    
    document.head.appendChild(style);
  }, [accentColor]);

  const toggleTheme = () => setIsDark(!isDark);
  const setAccentColor = (color: string) => setAccentColorState(color);

  return (
    <ThemeContext.Provider value={{ isDark, toggleTheme, accentColor, setAccentColor, gridStyle, setGridStyle }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within ThemeProvider');
  }
  return context;
}