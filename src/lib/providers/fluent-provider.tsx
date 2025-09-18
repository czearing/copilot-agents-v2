'use client';

import { FluentProvider, webLightTheme, webDarkTheme } from '@fluentui/react-components';
import { useTheme } from 'next-themes';

export function FluentUIProvider({ children }: { children: React.ReactNode }) {
  const { theme } = useTheme();

  return (
    <FluentProvider theme={theme === 'dark' ? webDarkTheme : webLightTheme}>
      {children}
    </FluentProvider>
  );
}