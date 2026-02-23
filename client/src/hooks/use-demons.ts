import { useQuery } from "@tanstack/react-query";
import { api } from "@shared/routes";
import type { Demon } from "@shared/schema";

export function useDemons() {
  return useQuery({
    queryKey: [api.demons.list.path],
    queryFn: async () => {
      const res = await fetch(api.demons.list.path, { credentials: "include" });
      if (!res.ok) throw new Error("Failed to fetch demons");
      const data = await res.json();
      return data as Demon[];
    },
  });
}
