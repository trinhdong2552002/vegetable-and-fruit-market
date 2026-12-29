import { ApiClient } from '@market/shared-infrastructure';

export const adminApiClient = new ApiClient({
  baseUrl: process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:3000',
});
