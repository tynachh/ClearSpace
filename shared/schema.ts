import { pgTable, text, serial, integer, boolean, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: serial("id").primaryKey(),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

export const moodEntries = pgTable("mood_entries", {
  id: serial("id").primaryKey(),
  userId: integer("user_id").notNull(),
  mood: text("mood").notNull(),
  energy: integer("energy").notNull(),
  date: timestamp("date").notNull().defaultNow(),
});

export const journalEntries = pgTable("journal_entries", {
  id: serial("id").primaryKey(),
  userId: integer("user_id").notNull(),
  title: text("title"),
  content: text("content").notNull(),
  date: timestamp("date").notNull().defaultNow(),
});

export const balanceEntries = pgTable("balance_entries", {
  id: serial("id").primaryKey(),
  userId: integer("user_id").notNull(),
  academic: integer("academic").notNull(),
  social: integer("social").notNull(),
  selfCare: integer("self_care").notNull(),
  physical: integer("physical").notNull(),
  date: timestamp("date").notNull().defaultNow(),
});

export const tasks = pgTable("tasks", {
  id: serial("id").primaryKey(),
  userId: integer("user_id").notNull(),
  title: text("title").notNull(),
  completed: boolean("completed").notNull().default(false),
  priority: text("priority").notNull().default("medium"),
  date: timestamp("date").notNull().defaultNow(),
});

export const wellness = pgTable("wellness", {
  id: serial("id").primaryKey(),
  userId: integer("user_id").notNull(),
  water: integer("water").notNull().default(0),
  exercise: integer("exercise").notNull().default(0),
  sleep: integer("sleep").notNull().default(0),
  date: timestamp("date").notNull().defaultNow(),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

export const insertMoodEntrySchema = createInsertSchema(moodEntries).omit({
  id: true,
  userId: true,
  date: true,
});

export const insertJournalEntrySchema = createInsertSchema(journalEntries).omit({
  id: true,
  userId: true,
  date: true,
});

export const insertBalanceEntrySchema = createInsertSchema(balanceEntries).omit({
  id: true,
  userId: true,
  date: true,
});

export const insertTaskSchema = createInsertSchema(tasks).omit({
  id: true,
  userId: true,
  date: true,
});

export const insertWellnessSchema = createInsertSchema(wellness).omit({
  id: true,
  userId: true,
  date: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;
export type MoodEntry = typeof moodEntries.$inferSelect;
export type InsertMoodEntry = z.infer<typeof insertMoodEntrySchema>;
export type JournalEntry = typeof journalEntries.$inferSelect;
export type InsertJournalEntry = z.infer<typeof insertJournalEntrySchema>;
export type BalanceEntry = typeof balanceEntries.$inferSelect;
export type InsertBalanceEntry = z.infer<typeof insertBalanceEntrySchema>;
export type Task = typeof tasks.$inferSelect;
export type InsertTask = z.infer<typeof insertTaskSchema>;
export type Wellness = typeof wellness.$inferSelect;
export type InsertWellness = z.infer<typeof insertWellnessSchema>;
