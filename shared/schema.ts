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
  cohortId: text("cohort_id"),
  status: text("status").default("pending"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertLeadSchema = createInsertSchema(leads, {
  email: z.string().email("Invalid email address"),
  childAge: z.number().optional().nullable(),
  parentName: z.string().min(2, "Name is required"),
  phone: z.string().min(5, "Phone number is required"),
  cohortId: z.string().optional().nullable(),
  programInterest: z.string().default("general"),
}).omit({ id: true, createdAt: true, status: true });

export type Lead = typeof leads.$inferSelect;
export type InsertLead = z.infer<typeof insertLeadSchema>;
