import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertMoodEntrySchema, insertJournalEntrySchema, insertBalanceEntrySchema, insertTaskSchema, insertWellnessSchema } from "@shared/schema";

export async function registerRoutes(app: Express): Promise<Server> {
  // Mock user ID for demo (in real app, this would come from authentication)
  const DEMO_USER_ID = 1;

  // Mood entries
  app.get("/api/mood-entries", async (req, res) => {
    try {
      const entries = await storage.getMoodEntries(DEMO_USER_ID);
      res.json(entries);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch mood entries" });
    }
  });

  app.post("/api/mood-entries", async (req, res) => {
    try {
      const validatedData = insertMoodEntrySchema.parse(req.body);
      const entry = await storage.createMoodEntry(DEMO_USER_ID, validatedData);
      res.json(entry);
    } catch (error) {
      res.status(400).json({ message: "Invalid mood entry data" });
    }
  });

  // Journal entries
  app.get("/api/journal-entries", async (req, res) => {
    try {
      const entries = await storage.getJournalEntries(DEMO_USER_ID);
      res.json(entries);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch journal entries" });
    }
  });

  app.post("/api/journal-entries", async (req, res) => {
    try {
      const validatedData = insertJournalEntrySchema.parse(req.body);
      const entry = await storage.createJournalEntry(DEMO_USER_ID, validatedData);
      res.json(entry);
    } catch (error) {
      res.status(400).json({ message: "Invalid journal entry data" });
    }
  });

  // Balance entries
  app.get("/api/balance-entries", async (req, res) => {
    try {
      const entries = await storage.getBalanceEntries(DEMO_USER_ID);
      res.json(entries);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch balance entries" });
    }
  });

  app.post("/api/balance-entries", async (req, res) => {
    try {
      const validatedData = insertBalanceEntrySchema.parse(req.body);
      const entry = await storage.createBalanceEntry(DEMO_USER_ID, validatedData);
      res.json(entry);
    } catch (error) {
      res.status(400).json({ message: "Invalid balance entry data" });
    }
  });

  // Tasks
  app.get("/api/tasks", async (req, res) => {
    try {
      const tasks = await storage.getTasks(DEMO_USER_ID);
      res.json(tasks);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch tasks" });
    }
  });

  app.post("/api/tasks", async (req, res) => {
    try {
      const validatedData = insertTaskSchema.parse(req.body);
      const task = await storage.createTask(DEMO_USER_ID, validatedData);
      res.json(task);
    } catch (error) {
      res.status(400).json({ message: "Invalid task data" });
    }
  });

  app.patch("/api/tasks/:id", async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      const updates = req.body;
      const task = await storage.updateTask(id, updates);
      if (!task) {
        return res.status(404).json({ message: "Task not found" });
      }
      res.json(task);
    } catch (error) {
      res.status(400).json({ message: "Invalid task update data" });
    }
  });

  // Wellness
  app.get("/api/wellness", async (req, res) => {
    try {
      const entries = await storage.getWellnessEntries(DEMO_USER_ID);
      res.json(entries);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch wellness entries" });
    }
  });

  app.get("/api/wellness/today", async (req, res) => {
    try {
      const todaysEntry = await storage.getTodaysWellness(DEMO_USER_ID);
      res.json(todaysEntry || { water: 0, exercise: 0, sleep: 0 });
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch today's wellness" });
    }
  });

  app.post("/api/wellness", async (req, res) => {
    try {
      const validatedData = insertWellnessSchema.parse(req.body);
      const entry = await storage.createWellnessEntry(DEMO_USER_ID, validatedData);
      res.json(entry);
    } catch (error) {
      res.status(400).json({ message: "Invalid wellness data" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
