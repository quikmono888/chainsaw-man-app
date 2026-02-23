import { pgTable, text, serial, integer, boolean } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const episodes = pgTable("episodes", {
  id: serial("id").primaryKey(),
  episodeNumber: integer("episode_number").notNull().unique(),
  title: text("title").notNull(),
  videoUrl: text("video_url").notNull(),
  alternativeUrl: text("alternative_url"),
  characters: text("characters").array().notNull().default([]),
});

export const demons = pgTable("demons", {
  id: serial("id").primaryKey(),
  name: text("name").notNull().unique(),
  description: text("description"),
});

export const insertEpisodeSchema = createInsertSchema(episodes).omit({ id: true });
export const insertDemonSchema = createInsertSchema(demons).omit({ id: true });

export type Episode = typeof episodes.$inferSelect;
export type InsertEpisode = z.infer<typeof insertEpisodeSchema>;
export type EpisodeResponse = Episode;
export type EpisodesListResponse = Episode[];

export type Demon = typeof demons.$inferSelect;
export type InsertDemon = z.infer<typeof insertDemonSchema>;
export type DemonResponse = Demon;
export type DemonsListResponse = Demon[];
