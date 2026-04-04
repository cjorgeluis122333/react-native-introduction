import { AxiosError } from 'axios';

import { privateHttpClient } from '../../../../shared/services/http/http-client';
import type { Hall } from '../../domain/entities/hall';

const HALLS_ENDPOINT = '/halls-control';

type GetHallsResponse = {
  status?: string;
  message?: string;
  data?: Hall[];
};

export async function getHallsRequest(): Promise<Hall[]> {
  try {
    const response = await privateHttpClient.get<GetHallsResponse>(HALLS_ENDPOINT);
    return response.data.data ?? [];
  } catch (error) {
    if (error instanceof AxiosError) {
      const message =
        typeof error.response?.data?.message === 'string'
          ? error.response.data.message
          : 'No se pudieron cargar los salones.';

      throw new Error(message);
    }

    throw error;
  }
}
