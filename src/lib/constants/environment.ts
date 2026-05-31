if (!import.meta.env.VITE_PLANE_API_KEY) {
  throw new Error('VITE_PLANE_API_KEY is not set');
}
if (!import.meta.env.VITE_PLANE_API_URL) {
  throw new Error('VITE_PLANE_API_URL is not set');
}
if (!import.meta.env.VITE_PLANE_WORKSPACE_ID) {
  throw new Error('VITE_PLANE_WORKSPACE_ID is not set');
}
if (!import.meta.env.VITE_PLANE_PROJECT_ID) {
  throw new Error('VITE_PLANE_PROJECT_ID is not set');
}

const ENVIRONMENT_CONFIG: {
  PLANE_API_KEY: string;
  PLANE_API_URL: string;
  PLANE_WORKSPACE_ID: string;
  PLANE_PROJECT_ID: string;
} = {
  PLANE_API_KEY: import.meta.env.VITE_PLANE_API_KEY,
  PLANE_API_URL: import.meta.env.VITE_PLANE_API_URL,
  PLANE_WORKSPACE_ID: import.meta.env.VITE_PLANE_WORKSPACE_ID,
  PLANE_PROJECT_ID: import.meta.env.VITE_PLANE_PROJECT_ID,
} as const;

export { ENVIRONMENT_CONFIG };
