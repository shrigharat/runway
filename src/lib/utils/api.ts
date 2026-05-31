import { ENVIRONMENT_CONFIG } from '../constants/environment';

/**
 * @description Get the base URL for the Plane API.
 * @returns The base URL for the Plane v1 API.
 */
const getPlaneApiBaseUrl = (): string => {
  return `/api/v1`;
};

const getPlaneApiHeaders = (): Record<string, string> => {
  return {
    'Content-Type': 'application/json',
    'X-API-Key': ENVIRONMENT_CONFIG.PLANE_API_KEY,
  };
};

export { getPlaneApiBaseUrl, getPlaneApiHeaders };
