import { useQuery } from "@tanstack/react-query";
import { api, buildUrl } from "@shared/routes";
import type { Episode } from "@shared/schema";

export function useEpisodes() {
  return useQuery({
    queryKey: [api.episodes.list.path],
    queryFn: async () => {
      const res = await fetch(api.episodes.list.path, { credentials: "include" });
      if (!res.ok) throw new Error("Failed to fetch episodes");
      const data = await res.json();
      // Use Zod schema from route manifest to parse, with a fallback cast
      // Since the manifest used z.custom<any>(), we assume the backend matches the DB schema
      return data as Episode[];
    },
  });
}

export function useEpisode(id: number | null) {
  return useQuery({
    queryKey: [api.episodes.get.path, id],
    queryFn: async () => {
      if (!id) return null;
      const url = buildUrl(api.episodes.get.path, { id });
      const res = await fetch(url, { credentials: "include" });
      if (res.status === 404) return null;
      if (!res.ok) throw new Error("Failed to fetch episode");
      const data = await res.json();
      return data as Episode;
    },
    enabled: !!id,
  });
}
