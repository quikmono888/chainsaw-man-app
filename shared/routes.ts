import { z } from 'zod';
import { insertEpisodeSchema, insertDemonSchema } from './schema';

export const errorSchemas = {
  notFound: z.object({
    message: z.string(),
  }),
  validation: z.object({
    message: z.string(),
    field: z.string().optional(),
  }),
  internal: z.object({
    message: z.string(),
  }),
};

export const api = {
  episodes: {
    list: {
      method: 'GET' as const,
      path: '/api/episodes' as const,
      responses: {
        200: z.array(z.custom<any>()),
      },
    },
    get: {
      method: 'GET' as const,
      path: '/api/episodes/:id' as const,
      responses: {
        200: z.custom<any>(),
        404: errorSchemas.notFound,
      },
    },
  },
  demons: {
    list: {
      method: 'GET' as const,
      path: '/api/demons' as const,
      responses: {
        200: z.array(z.custom<any>()),
      },
    },
  },
};

export function buildUrl(path: string, params?: Record<string, string | number>): string {
  let url = path;
  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      if (url.includes(`:${key}`)) {
        url = url.replace(`:${key}`, String(value));
      }
    });
  }
  return url;
}

export type EpisodeResponse = z.infer<typeof api.episodes.get.responses[200]>;
export type EpisodesListResponse = z.infer<typeof api.episodes.list.responses[200]>;
export type DemonsListResponse = z.infer<typeof api.demons.list.responses[200]>;
