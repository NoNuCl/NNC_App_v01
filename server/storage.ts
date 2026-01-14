import { db } from "./db";
import {
  leads,
  type InsertLead,
  type Lead
} from "@shared/schema";
import { eq, count } from "drizzle-orm";

export interface IStorage {
  createLead(lead: InsertLead): Promise<Lead>;
  getCohortCount(cohortId: string): Promise<number>;
}

export class DatabaseStorage implements IStorage {
  async createLead(insertLead: InsertLead): Promise<Lead> {
    const [lead] = await db.insert(leads).values(insertLead).returning();
    return lead;
  }

  async getCohortCount(cohortId: string): Promise<number> {
    const [result] = await db
      .select({ value: count() })
      .from(leads)
      .where(eq(leads.cohortId, cohortId));
    return Number(result.value);
  }
}

export const storage = new DatabaseStorage();
