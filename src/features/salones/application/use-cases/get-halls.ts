import type { Hall } from '../../domain/entities/hall';
import { getHallsRequest } from '../../infrastructure/services/halls-api.service';

export async function getHalls(): Promise<Hall[]> {
  return getHallsRequest();
}
