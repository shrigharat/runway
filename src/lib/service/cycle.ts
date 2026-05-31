import type { PaginationCursor, PaginationResponse } from '@/lib/types/api';
import type { Cycle } from '@/lib/types/cycle';
import { getPlaneApiBaseUrl, getPlaneApiHeaders } from '@/lib/utils/api';
import { ENVIRONMENT_CONFIG } from '../constants/environment';

class CycleService {
  /**
   * @description Get the cycles from the API.
   * @returns The cycles.
   *
   * @link https://developers.plane.so/api-reference/cycles#list-cycles
   */
  static async getCycles(
    cursor: PaginationCursor,
    perPage: number
  ): Promise<PaginationResponse<Cycle>> {
    // const url = new URL(
    //   `${getPlaneApiBaseUrl()}/workspaces/${ENVIRONMENT_CONFIG.PLANE_WORKSPACE_ID}/projects/${ENVIRONMENT_CONFIG.PLANE_PROJECT_ID}/cycles`
    // );
    // url.searchParams.set('cursor', cursor);
    // url.searchParams.set('per_page', perPage.toString());
    const url = `${getPlaneApiBaseUrl()}/workspaces/${ENVIRONMENT_CONFIG.PLANE_WORKSPACE_ID}/projects/${ENVIRONMENT_CONFIG.PLANE_PROJECT_ID}/cycles?cursor=${cursor}&per_page=${perPage}`;
    console.log(url.toString());
    const response = await fetch(url.toString(), {
      headers: getPlaneApiHeaders(),
    });
    if (!response.ok) {
      throw new Error(`Failed to get cycles: ${response.statusText}`);
    }
    return response.json();
  }
}

export { CycleService };
