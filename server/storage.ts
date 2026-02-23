import { db } from "./db";
import {
  episodes,
  demons,
  type Episode,
  type Demon,
  type InsertEpisode,
  type InsertDemon,
  type EpisodeResponse,
  type EpisodesListResponse,
  type DemonResponse,
  type DemonsListResponse,
} from "@shared/schema";
import { eq } from "drizzle-orm";

export interface IStorage {
  getEpisodes(): Promise<EpisodesListResponse>;
  getEpisode(id: number): Promise<EpisodeResponse | undefined>;
  createEpisode(episode: InsertEpisode): Promise<EpisodeResponse>;
  getDemons(): Promise<DemonsListResponse>;
  createDemon(demon: InsertDemon): Promise<DemonResponse>;
}

export class DatabaseStorage implements IStorage {
  async getEpisodes(): Promise<EpisodesListResponse> {
    return await db.select().from(episodes).orderBy(episodes.episodeNumber);
  }

  async getEpisode(id: number): Promise<EpisodeResponse | undefined> {
    const result = await db.select().from(episodes).where(eq(episodes.id, id));
    return result[0];
  }

  async createEpisode(episode: InsertEpisode): Promise<EpisodeResponse> {
    const [newEpisode] = await db.insert(episodes).values(episode).returning();
    return newEpisode;
  }

  async getDemons(): Promise<DemonsListResponse> {
    return await db.select().from(demons).orderBy(demons.name);
  }

  async createDemon(demon: InsertDemon): Promise<DemonResponse> {
    const [newDemon] = await db.insert(demons).values(demon).returning();
    return newDemon;
  }
}

export const storage = new DatabaseStorage();
