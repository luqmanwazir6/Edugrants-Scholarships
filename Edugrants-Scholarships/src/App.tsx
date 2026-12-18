import { useEffect } from 'react';
import { AppProviders } from '@/app/providers/AppProviders';
import { AppRouter } from '@/app/router/AppRouter';
import { useAppStore } from '@/store/useAppStore';

export function App() {
  useEffect(() => {
    void useAppStore.getState().syncPublicData();
  }, []);

  return (
    <AppProviders>
      <AppRouter />
    </AppProviders>
  );
}

export default App;
