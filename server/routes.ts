import type { Express } from "express";
import type { Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";

async function seedDatabase() {
  const existingEpisodes = await storage.getEpisodes();
  
  // Force update URLs if they are empty for episodes > 1
  const needsUpdate = existingEpisodes.length > 0 && existingEpisodes.some(ep => ep.episodeNumber > 1 && !ep.videoUrl);

  if (existingEpisodes.length === 0 || needsUpdate) {
    if (needsUpdate) {
      console.log("Updating episode URLs...");
      // For simplicity in this demo, we'll just re-seed or clear and re-seed
      // In a real app we'd update specific records
    }
    
    // Seed episodes with video URLs
    const episodesData = [
      {
        episodeNumber: 1,
        title: "Chien et Tronçonneuse",
        videoUrl: "https://video.sibnet.ru/shell.php?videoid=4937378",
        alternativeUrl: "",
        characters: ["Denji", "Pochita", "Makima", "Tomato Devil", "Debt Collector", "Zombie Devil"]
      },
      {
        episodeNumber: 2,
        title: "Arrivée à Tokyo",
        videoUrl: "https://video.sibnet.ru/shell.php?videoid=4946635",
        alternativeUrl: "",
        characters: ["Denji", "Makima", "Aki Hayakawa", "Power", "Sea Cucumber Devil"]
      },
      {
        episodeNumber: 3,
        title: "Meowy, la Vie de mon Chat",
        videoUrl: "https://video.sibnet.ru/shell.php?videoid=4953801",
        alternativeUrl: "",
        characters: ["Denji", "Power", "Makima", "Bat Devil", "Meowy"]
      },
      {
        episodeNumber: 4,
        title: "Sauvetage",
        videoUrl: "https://video.sibnet.ru/shell.php?videoid=4960196",
        alternativeUrl: "",
        characters: ["Power", "Denji", "Aki Hayakawa", "Fox Devil", "Kobeni Higashiyama", "Himeno", "Makima"]
      },
      {
        episodeNumber: 5,
        title: "Un Bon Toutou",
        videoUrl: "https://video.sibnet.ru/shell.php?videoid=4966361",
        alternativeUrl: "",
        characters: ["Denji", "Power", "Aki Hayakawa", "Makima", "Himeno", "Kobeni Higashiyama"]
      },
      {
        episodeNumber: 6,
        title: "Tue Denji",
        videoUrl: "https://video.sibnet.ru/shell.php?videoid=4972066",
        alternativeUrl: "",
        characters: ["Denji", "Power", "Aki Hayakawa", "Makima", "Angel Devil", "Beam", "Katana Man", "Kishibe"]
      },
      {
        episodeNumber: 7,
        title: "Le Goût du Raisin",
        videoUrl: "https://video.sibnet.ru/shell.php?videoid=4978094",
        alternativeUrl: "",
        characters: ["Denji", "Power", "Aki Hayakawa", "Makima", "Angel Devil", "Beam", "Katana Man", "Kishibe"]
      },
      {
        episodeNumber: 8,
        title: "Des Balles Qui Tuent",
        videoUrl: "https://video.sibnet.ru/shell.php?videoid=4984679",
        alternativeUrl: "",
        characters: ["Denji", "Power", "Aki Hayakawa", "Makima", "Angel Devil", "Katana Man", "Kishibe"]
      },
      {
        episodeNumber: 9,
        title: "De Kyoto",
        videoUrl: "https://video.sibnet.ru/shell.php?videoid=4992301",
        alternativeUrl: "",
        characters: ["Denji", "Power", "Aki Hayakawa", "Makima", "Angel Devil", "Beam", "Katana Man"]
      },
      {
        episodeNumber: 10,
        title: "Une Journée de Brutalité",
        videoUrl: "https://video.sibnet.ru/shell.php?videoid=4997900",
        alternativeUrl: "",
        characters: ["Denji", "Power", "Aki Hayakawa", "Makima", "Angel Devil", "Beam", "Katana Man", "Kishibe"]
      },
      {
        episodeNumber: 11,
        title: "Mission : Viens chez Moi",
        videoUrl: "https://video.sibnet.ru/shell.php?videoid=5005898",
        alternativeUrl: "",
        characters: ["Denji", "Power", "Aki Hayakawa", "Makima", "Angel Devil", "Beam", "Katana Man", "Kishibe"]
      },
      {
        episodeNumber: 12,
        title: "Même les Démons Japonais Pleurent",
        videoUrl: "https://video.sibnet.ru/shell.php?videoid=5012199",
        alternativeUrl: "",
        characters: ["Ghost Devil", "Aki Hayakawa", "Himeno", "Kobeni Higashiyama", "Denji", "Power", "Katana Man", "Kishibe", "Angel Devil", "Makima", "Reze", "Pochita"]
      }
    ];

    for (const ep of episodesData) {
      await storage.createEpisode(ep);
    }

    // Seed demons
    const demonsData = [
      { name: "Tomato Devil", description: "Démon-Tomate" },
      { name: "Marshmallow Devil", description: "Démon-Guimauve" },
      { name: "Zombie Devil", description: "Démon-Zombie" },
      { name: "Sea Cucumber Devil", description: "Démon Concombre de mer" },
      { name: "Bat Devil", description: "Démon Chauve-Souris" },
      { name: "Leech Devil", description: "Démon Sangsue" },
      { name: "Fox Devil", description: "Démon Renard" },
      { name: "Angel Devil", description: "Ange Démon" },
      { name: "Beam (Shark Fiend)", description: "Fiend Requin" },
      { name: "Galgali (Violence Fiend)", description: "Fiend Violence" },
      { name: "Katana Man", description: "Homme Katana" },
      { name: "Ghost Devil", description: "Démon-Fantôme" },
      { name: "Snake Devil", description: "Démon Serpent" },
      { name: "Gun Devil", description: "Démon Arme à Feu" }
    ];

    for (const demon of demonsData) {
      await storage.createDemon(demon);
    }

    console.log("Database seeded successfully!");
  }
}

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  // Seed database on startup
  await seedDatabase();

  // Get all episodes
  app.get(api.episodes.list.path, async (req, res) => {
    try {
      const episodes = await storage.getEpisodes();
      res.json(episodes);
    } catch (error) {
      console.error("Error fetching episodes:", error);
      res.status(500).json({ message: "Internal server error" });
    }
  });

  // Get single episode
  app.get(api.episodes.get.path, async (req, res) => {
    try {
      const episode = await storage.getEpisode(Number(req.params.id));
      if (!episode) {
        return res.status(404).json({ message: "Episode not found" });
      }
      res.json(episode);
    } catch (error) {
      console.error("Error fetching episode:", error);
      res.status(500).json({ message: "Internal server error" });
    }
  });

  // Get all demons
  app.get(api.demons.list.path, async (req, res) => {
    try {
      const demons = await storage.getDemons();
      res.json(demons);
    } catch (error) {
      console.error("Error fetching demons:", error);
      res.status(500).json({ message: "Internal server error" });
    }
  });

  return httpServer;
}
