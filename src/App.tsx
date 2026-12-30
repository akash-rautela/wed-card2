import React, { useMemo } from 'react';
import { resolveWeddingConfig } from './config/registry';
import { WeddingPage } from './components/WeddingPage';

export const App: React.FC = () => {
  const weddingConfig = useMemo(() => {
    const pathname = typeof window !== 'undefined' ? window.location.pathname : '/';
    return resolveWeddingConfig(pathname);
  }, []);

  return <WeddingPage config={weddingConfig} />;
};

export default App;
