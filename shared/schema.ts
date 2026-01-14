import { pgTable, text, serial, integer, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const leads = pgTable("leads", {
  id: serial("id").primaryKey(),
  parentName: text("parent_name").notNull(),
  email: text("email").notNull(),
  childAge: integer("child_age").notNull(),
  phone: text("phone").notNull(),
  message: text("message"),
  programInterest: text("program_interest").default("general").notNull(),
  cohortId: text("cohort_id").notNull(),
  status: text("status").default("pending").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const insertLeadSchema = createInsertSchema(leads, {
  email: z.string().email("Invalid email address"),
  childAge: z.number().min(1, "Age is required"),
  parentName: z.string().min(2, "Name is required"),
  phone: z.string().min(5, "Phone number is required"),
  cohortId: z.string().min(1, "Please select a cohort size"),
}).omit({ id: true, createdAt: true, status: true });

export type Lead = typeof leads.$inferSelect;
export type InsertLead = z.infer<typeof insertLeadSchema>;

export interface CohortDefinition {
  id: string;
  name: string;
  price: string;
  capacity: number;
  offerings: string[];
}

export const COHORTS: CohortDefinition[] = [
  { 
    id: 'small', 
    name: 'Small Cohort (6)', 
    price: '17,500', 
    capacity: 6,
    offerings: ["4 Live Sessions (90 mins each)", "Printed Workbook Delivered", "Physical Resource Kit", "Weekly Parent Summary"]
  },
  { 
    id: 'medium', 
    name: 'Medium Cohort (12)', 
    price: '12,000', 
    capacity: 12,
    offerings: ["4 Live Sessions (90 mins each)", "Digital Workbook", "Resource Checklist", "Weekly Parent Summary"]
  },
  { 
    id: 'large', 
    name: 'Large Cohort (20+)', 
    price: '6,000', 
    capacity: 20,
    offerings: ["4 Live Sessions (90 mins each)", "Digital Workbook", "Weekly Parent Summary"]
  },
];
