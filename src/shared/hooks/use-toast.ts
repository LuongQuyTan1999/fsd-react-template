import { useCallback } from 'react';

type ToastKind = 'success' | 'error' | 'info';

export const useToast = () => {
  const show = useCallback((message: string, kind: ToastKind = 'info') => {
    // Minimal placeholder toast. Replace with sonner or radix as needed
    const prefix = kind === 'success' ? '✅' : kind === 'error' ? '❌' : 'ℹ️';
    // eslint-disable-next-line no-alert
    alert(`${prefix} ${message}`);
  }, []);

  return { show };
};


