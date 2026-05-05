import React, { createContext, useCallback, useContext, useState } from 'react';

// Blue = Interview / Speech / Presentation
// Pink = Daily / Flirting
export const categoryGradients: Record<string, string[]> = {
  Speech:       ['#0062FF', '#44D7FF', '#FFFFFF'],
  Interview:    ['#0062FF', '#44D7FF', '#FFFFFF'],
  Presentation: ['#0062FF', '#44D7FF', '#FFFFFF'],
  Daily:        ['#FF0062', '#FFB3D9', '#FFFFFF'],
  Flirting:     ['#FF0062', '#FFB3D9', '#FFFFFF'],
};

interface ThemeContextType {
  gradientColors: string[];
  setCategory: (category: string) => void;
}

const ThemeContext = createContext<ThemeContextType>({
  gradientColors: ['#0062FF', '#44D7FF', '#FFFFFF'],
  setCategory: () => {},
});

export const ThemeProvider = ({ children }: { children: React.ReactNode }) => {
  const [gradientColors, setGradientColors] = useState<string[]>([
    '#0062FF', '#44D7FF', '#FFFFFF',
  ]);

  const setCategory = useCallback((category: string) => {
    setGradientColors(categoryGradients[category] ?? ['#0062FF', '#44D7FF', '#FFFFFF']);
  }, []);

  return (
    <ThemeContext.Provider value={{ gradientColors, setCategory }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useAppTheme = () => useContext(ThemeContext);
