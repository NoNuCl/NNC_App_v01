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
  getAllLeads(): Promise<Lead[]>;
  updateLeadStatus(id: number, status: string): Promise<Lead>;
  deleteLead(id: number): Promise<void>;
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

  async getAllLeads(): Promise<Lead[]> {
    return await db.select().from(leads).orderBy(leads.createdAt);
  }

  async updateLeadStatus(id: number, status: string): Promise<Lead> {
    const [lead] = await db
      .update(leads)
      .set({ status })
      .where(eq(leads.id, id))
      .returning();
    return lead;
  }

  async deleteLead(id: number): Promise<void> {
    await db.delete(leads).where(eq(leads.id, id));
  }
}

export const storage = new DatabaseStorage();
