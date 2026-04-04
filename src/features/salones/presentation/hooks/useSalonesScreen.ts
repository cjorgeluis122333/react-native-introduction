import { useEffect, useState } from 'react';

import { getHalls } from '../../application/use-cases/get-halls';
import type { Hall } from '../../domain/entities/hall';

export function useSalonesScreen() {
  const [halls, setHalls] = useState<Hall[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  const loadHalls = async () => {
    setIsLoading(true);
    setError('');

    try {
      const nextHalls = await getHalls();
      setHalls(nextHalls);
    } catch (loadError) {
      const message = loadError instanceof Error ? loadError.message : 'Ocurrio un error inesperado.';
      setError(message);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadHalls();
  }, []);

  return {
    halls,
    isLoading,
    error,
    reload: loadHalls,
  };
}
