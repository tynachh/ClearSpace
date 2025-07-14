import { 
  users, moodEntries, journalEntries, balanceEntries, tasks, wellness,
  type User, type InsertUser, type MoodEntry, type InsertMoodEntry,
  type JournalEntry, type InsertJournalEntry, type BalanceEntry, type InsertBalanceEntry,
  type Task, type InsertTask, type Wellness, type InsertWellness
} from "@shared/schema";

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
  
  // Wellness
  createWellnessEntry(userId: number, wellness: InsertWellness): Promise<Wellness>;
  getWellnessEntries(userId: number): Promise<Wellness[]>;
  getTodaysWellness(userId: number): Promise<Wellness | undefined>;
}

export class MemStorage implements IStorage {
  private users: Map<number, User>;
  private moodEntries: Map<number, MoodEntry>;
  private journalEntries: Map<number, JournalEntry>;
  private balanceEntries: Map<number, BalanceEntry>;
  private tasks: Map<number, Task>;
  private wellness: Map<number, Wellness>;
  private currentId: { [key: string]: number };

  constructor() {
    this.users = new Map();
    this.moodEntries = new Map();
    this.journalEntries = new Map();
    this.balanceEntries = new Map();
    this.tasks = new Map();
    this.wellness = new Map();
    this.currentId = {
      users: 1,
      moodEntries: 1,
      journalEntries: 1,
      balanceEntries: 1,
      tasks: 1,
      wellness: 1,
    };
  }

  async getUser(id: number): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = this.currentId.users++;
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  async createMoodEntry(userId: number, entry: InsertMoodEntry): Promise<MoodEntry> {
    const id = this.currentId.moodEntries++;
    const moodEntry: MoodEntry = { 
      ...entry, 
      id, 
      userId, 
      date: new Date() 
    };
    this.moodEntries.set(id, moodEntry);
    return moodEntry;
  }

  async getMoodEntries(userId: number): Promise<MoodEntry[]> {
    return Array.from(this.moodEntries.values())
      .filter(entry => entry.userId === userId)
      .sort((a, b) => b.date.getTime() - a.date.getTime());
  }

  async createJournalEntry(userId: number, entry: InsertJournalEntry): Promise<JournalEntry> {
    const id = this.currentId.journalEntries++;
    const journalEntry: JournalEntry = { 
      ...entry,
      title: entry.title || null,
      id, 
      userId, 
      date: new Date() 
    };
    this.journalEntries.set(id, journalEntry);
    return journalEntry;
  }

  async getJournalEntries(userId: number): Promise<JournalEntry[]> {
    return Array.from(this.journalEntries.values())
      .filter(entry => entry.userId === userId)
      .sort((a, b) => b.date.getTime() - a.date.getTime());
  }

  async createBalanceEntry(userId: number, entry: InsertBalanceEntry): Promise<BalanceEntry> {
    const id = this.currentId.balanceEntries++;
    const balanceEntry: BalanceEntry = { 
      ...entry, 
      id, 
      userId, 
      date: new Date() 
    };
    this.balanceEntries.set(id, balanceEntry);
    return balanceEntry;
  }

  async getBalanceEntries(userId: number): Promise<BalanceEntry[]> {
    return Array.from(this.balanceEntries.values())
      .filter(entry => entry.userId === userId)
      .sort((a, b) => b.date.getTime() - a.date.getTime());
  }

  async createTask(userId: number, task: InsertTask): Promise<Task> {
    const id = this.currentId.tasks++;
    const newTask: Task = { 
      ...task,
      completed: task.completed || false,
      priority: task.priority || "medium",
      id, 
      userId, 
      date: new Date() 
    };
    this.tasks.set(id, newTask);
    return newTask;
  }

  async getTasks(userId: number): Promise<Task[]> {
    return Array.from(this.tasks.values())
      .filter(task => task.userId === userId)
      .sort((a, b) => b.date.getTime() - a.date.getTime());
  }

  async updateTask(id: number, updates: Partial<Task>): Promise<Task | undefined> {
    const task = this.tasks.get(id);
    if (!task) return undefined;
    
    const updatedTask = { ...task, ...updates };
    this.tasks.set(id, updatedTask);
    return updatedTask;
  }

  async createWellnessEntry(userId: number, wellness: InsertWellness): Promise<Wellness> {
    const id = this.currentId.wellness++;
    const wellnessEntry: Wellness = { 
      ...wellness,
      water: wellness.water || 0,
      exercise: wellness.exercise || 0,
      sleep: wellness.sleep || 0,
      id, 
      userId, 
      date: new Date() 
    };
    this.wellness.set(id, wellnessEntry);
    return wellnessEntry;
  }

  async getWellnessEntries(userId: number): Promise<Wellness[]> {
    return Array.from(this.wellness.values())
      .filter(entry => entry.userId === userId)
      .sort((a, b) => b.date.getTime() - a.date.getTime());
  }

  async getTodaysWellness(userId: number): Promise<Wellness | undefined> {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);

    return Array.from(this.wellness.values())
      .find(entry => 
        entry.userId === userId && 
        entry.date >= today && 
        entry.date < tomorrow
      );
  }
}

export const storage = new MemStorage();
