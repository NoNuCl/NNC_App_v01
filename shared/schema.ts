import { pgTable, text, serial, integer, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const leads = pgTable("leads", {
  id: serial("id").primaryKey(),
  parentName: text("parent_name").notNull(),
  email: text("email").notNull(),
  childAge: integer("child_age"),
  phone: text("phone"),
  message: text("message"),
  programInterest: text("program_interest").default("general"),
  cohortId: text("cohort_id"), // 'small', 'medium', 'large'
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertLeadSchema = createInsertSchema(leads).omit({ id: true, createdAt: true });

export type Lead = typeof leads.$inferSelect;
export type InsertLead = z.infer<typeof insertLeadSchema>;

export const COHORTS = [
  { id: 'small', name: 'Small Cohort (6)', price: '17,500', capacity: 6 },
  { id: 'medium', name: 'Medium Cohort (12)', price: '12,000', capacity: 12 },
  { id: 'large', name: 'Large Cohort (20+)', price: '6,000', capacity: 20 },
] as const;
