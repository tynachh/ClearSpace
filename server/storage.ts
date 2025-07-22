import { 
  thoughtBubbles,
  scheduleEvents,
  favoriteQuotes,
  type User, 
  type InsertUser, 
  type MoodEntry, 
  type InsertMoodEntry,
  type JournalEntry, 
  type InsertJournalEntry, 
  type BalanceEntry, 
  type InsertBalanceEntry,
  type Task, 
  type InsertTask, 
  type Wellness, 
  type InsertWellness,
  type ThoughtBubble,
  type InsertThoughtBubble,
  type ScheduleEvent,
  type InsertScheduleEvent,
  type FavoriteQuote,
  type InsertFavoriteQuote
} from "@shared/schema";
import { db } from "./db";
import { eq, and } from "drizzle-orm";
import * as schema from "@shared/schema";

export interface IStorage {
  getUser(id: number): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  // Mood entries
  createMoodEntry(userId: number, entry: InsertMoodEntry): Promise<MoodEntry>;
  getMoodEntries(userId: number): Promise<MoodEntry[]>;
  
  // Journal entries
  createJournalEntry(userId: number, entry: InsertJournalEntry): Promise<JournalEntry>;
  getJournalEntries(userId: number): Promise<JournalEntry[]>;
  
  // Balance entries
  createBalanceEntry(userId: number, entry: InsertBalanceEntry): Promise<BalanceEntry>;
  getBalanceEntries(userId: number): Promise<BalanceEntry[]>;
  
  // Tasks
  createTask(userId: number, task: InsertTask): Promise<Task>;
  getTasks(userId: number): Promise<Task[]>;
  updateTask(id: number, updates: Partial<Task>): Promise<Task | undefined>;
  deleteTask(id: number): Promise<void>;
  
  // Wellness
  createWellnessEntry(userId: number, wellness: InsertWellness): Promise<Wellness>;
  getWellnessEntries(userId: number): Promise<Wellness[]>;
  getTodaysWellness(userId: number): Promise<Wellness | undefined>;
  updateWellness(userId: number, date: string, updates: Partial<InsertWellness>): Promise<Wellness>;

  // Thought Bubbles
  getThoughtBubbles(userId: number): Promise<ThoughtBubble[]>;
  createThoughtBubble(userId: number, bubble: InsertThoughtBubble): Promise<ThoughtBubble>;
  updateThoughtBubble(id: number, updates: Partial<ThoughtBubble>): Promise<ThoughtBubble>;
  deleteThoughtBubble(id: number): Promise<void>;

  // Schedule Events
  getScheduleEvents(userId: number, date: string): Promise<ScheduleEvent[]>;
  createScheduleEvent(userId: number, event: InsertScheduleEvent): Promise<ScheduleEvent>;
  updateScheduleEvent(id: number, updates: Partial<ScheduleEvent>): Promise<ScheduleEvent>;
  deleteScheduleEvent(id: number): Promise<void>;

  // Favorite Quotes
  getFavoriteQuotes(userId: number): Promise<FavoriteQuote[]>;
  createFavoriteQuote(userId: number, quote: InsertFavoriteQuote): Promise<FavoriteQuote>;
  deleteFavoriteQuote(id: number): Promise<void>;
}

export class DatabaseStorage implements IStorage {
  async getUser(id: number): Promise<User | undefined> {
    const [user] = await db.select().from(schema.users).where(eq(schema.users.id, id));
    return user || undefined;
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    const [user] = await db.select().from(schema.users).where(eq(schema.users.username, username));
    return user || undefined;
  }

  async createUser(user: InsertUser): Promise<User> {
    const [newUser] = await db.insert(schema.users).values(user).returning();
    return newUser;
  }

  async createMoodEntry(userId: number, entry: InsertMoodEntry): Promise<MoodEntry> {
    const [newEntry] = await db.insert(schema.moodEntries).values({ ...entry, userId }).returning();
    return newEntry;
  }

  async getMoodEntries(userId: number): Promise<MoodEntry[]> {
    return await db.select().from(schema.moodEntries).where(eq(schema.moodEntries.userId, userId));
  }

  async createJournalEntry(userId: number, entry: InsertJournalEntry): Promise<JournalEntry> {
    const [newEntry] = await db.insert(schema.journalEntries).values({ ...entry, userId }).returning();
    return newEntry;
  }

  async deleteJournalEntry(id: number): Promise<void> {
    await db.delete(schema.journalEntries).where(eq(schema.journalEntries.id, id));
  }

  async getJournalEntries(userId: number): Promise<JournalEntry[]> {
    return await db.select().from(schema.journalEntries).where(eq(schema.journalEntries.userId, userId));
  }

  async createBalanceEntry(userId: number, entry: InsertBalanceEntry): Promise<BalanceEntry> {
    const [newEntry] = await db.insert(schema.balanceEntries).values({ ...entry, userId }).returning();
    return newEntry;
  }

  async getBalanceEntries(userId: number): Promise<BalanceEntry[]> {
    return await db.select().from(schema.balanceEntries).where(eq(schema.balanceEntries.userId, userId));
  }

  async createTask(userId: number, task: InsertTask): Promise<Task> {
    const [newTask] = await db.insert(schema.tasks).values({ ...task, userId }).returning();
    return newTask;
  }

  async getTasks(userId: number): Promise<Task[]> {
    return await db.select().from(schema.tasks).where(eq(schema.tasks.userId, userId));
  }

  async updateTask(id: number, updates: Partial<Task>): Promise<Task | undefined> {
    const [updatedTask] = await db.update(schema.tasks)
      .set(updates)
      .where(eq(schema.tasks.id, id))
      .returning();
    return updatedTask;
  }

  async deleteTask(id: number): Promise<void> {
    await db.delete(schema.tasks).where(eq(schema.tasks.id, id));
  }

  async createWellnessEntry(userId: number, wellness: InsertWellness): Promise<Wellness> {
    const [newEntry] = await db.insert(schema.wellness).values({ ...wellness, userId }).returning();
    return newEntry;
  }

  async getWellnessEntries(userId: number): Promise<Wellness[]> {
    return await db.select().from(schema.wellness).where(eq(schema.wellness.userId, userId));
  }

  async getTodaysWellness(userId: number): Promise<Wellness | undefined> {
    const today = new Date().toISOString().split('T')[0];
    const [wellness] = await db.select().from(schema.wellness)
      .where(and(eq(schema.wellness.userId, userId), eq(schema.wellness.date, today)))
      .orderBy(schema.wellness.id);
    return wellness || undefined;
  }

  async updateWellness(userId: number, date: string, updates: Partial<InsertWellness>): Promise<Wellness> {
    const existing = await db.select().from(schema.wellness)
      .where(and(eq(schema.wellness.userId, userId), eq(schema.wellness.date, date)));
    
    if (existing.length > 0) {
      const [updated] = await db.update(schema.wellness)
        .set(updates)
        .where(and(eq(schema.wellness.userId, userId), eq(schema.wellness.date, date)))
        .returning();
      return updated;
    } else {
      const [newEntry] = await db.insert(schema.wellness)
        .values({ ...updates, userId, date })
        .returning();
      return newEntry;
    }
  }

  async getThoughtBubbles(userId: number): Promise<ThoughtBubble[]> {
    return await db.select().from(schema.thoughtBubbles).where(eq(schema.thoughtBubbles.userId, userId));
  }

  async createThoughtBubble(userId: number, bubble: InsertThoughtBubble): Promise<ThoughtBubble> {
    const [newBubble] = await db.insert(schema.thoughtBubbles).values({ ...bubble, userId }).returning();
    return newBubble;
  }

  async updateThoughtBubble(id: number, updates: Partial<ThoughtBubble>): Promise<ThoughtBubble> {
    const [updated] = await db.update(schema.thoughtBubbles)
      .set(updates)
      .where(eq(schema.thoughtBubbles.id, id))
      .returning();
    return updated;
  }

  async deleteThoughtBubble(id: number): Promise<void> {
    await db.delete(schema.thoughtBubbles).where(eq(schema.thoughtBubbles.id, id));
  }

  async getScheduleEvents(userId: number, date: string): Promise<ScheduleEvent[]> {
    return await db.select().from(schema.scheduleEvents)
      .where(and(eq(schema.scheduleEvents.userId, userId), eq(schema.scheduleEvents.date, date)));
  }

  async createScheduleEvent(userId: number, event: InsertScheduleEvent): Promise<ScheduleEvent> {
    const [newEvent] = await db.insert(schema.scheduleEvents).values({ ...event, userId }).returning();
    return newEvent;
  }

  async updateScheduleEvent(id: number, updates: Partial<ScheduleEvent>): Promise<ScheduleEvent> {
    const [updated] = await db.update(schema.scheduleEvents)
      .set(updates)
      .where(eq(schema.scheduleEvents.id, id))
      .returning();
    return updated;
  }

  async deleteScheduleEvent(id: number): Promise<void> {
    await db.delete(schema.scheduleEvents).where(eq(schema.scheduleEvents.id, id));
  }

  async getFavoriteQuotes(userId: number): Promise<FavoriteQuote[]> {
    return await db.select().from(schema.favoriteQuotes)
      .where(eq(schema.favoriteQuotes.userId, userId));
  }

  async createFavoriteQuote(userId: number, quote: InsertFavoriteQuote): Promise<FavoriteQuote> {
    const [newQuote] = await db.insert(schema.favoriteQuotes).values({ ...quote, userId }).returning();
    return newQuote;
  }

  async deleteFavoriteQuote(id: number): Promise<void> {
    await db.delete(schema.favoriteQuotes).where(eq(schema.favoriteQuotes.id, id));
  }
}

export const storage = new DatabaseStorage();