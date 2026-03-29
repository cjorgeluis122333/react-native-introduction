import { useEffect } from 'react';

import { logger } from '../../../../shared/services/logger.service';
import { getHomeContent } from '../../application/use-cases/get-home-content';

export function useHomeScreen() {
  const content = getHomeContent();

  useEffect(() => {
    logger.info('Home screen mounted');
  }, []);

  return { content };
}
