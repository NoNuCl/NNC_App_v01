import type { Express } from "express";
import type { Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { z } from "zod";

// Hardcoded cohorts for capacity tracking
const COHORTS_CONFIG = [
  { id: 'small', capacity: 6 },
  { id: 'medium', capacity: 12 },
  { id: 'large', capacity: 20 },
  { id: 'ramadan-small', capacity: 6 },
  { id: 'ramadan-medium', capacity: 12 },
];

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  app.get("/api/cohorts/status", async (_req, res) => {
    try {
      const status = await Promise.all(
        COHORTS_CONFIG.map(async (cohort) => {
          const currentCount = await storage.getCohortCount(cohort.id);
          return {
            id: cohort.id,
            capacity: cohort.capacity,
            currentCount,
            isFull: currentCount >= cohort.capacity,
          };
        })
      );
      res.json(status);
    } catch (err) {
      res.status(500).json({ message: "Failed to fetch cohort status" });
    }
  });

  app.post(api.leads.create.path, async (req, res) => {
    try {
      const input = api.leads.create.input.parse(req.body);
      
      if (input.cohortId) {
        const cohort = COHORTS_CONFIG.find(c => c.id === input.cohortId);
        if (cohort) {
          const currentCount = await storage.getCohortCount(input.cohortId);
          if (currentCount >= cohort.capacity) {
            return res.status(400).json({ message: "This cohort is already full" });
          }
        }
      }

      const lead = await storage.createLead(input);
      res.status(201).json(lead);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({
          message: err.errors[0].message,
          field: err.errors[0].path.join('.'),
        });
      }
      res.status(500).json({ message: "Internal server error" });
    }
  });

  app.get("/api/admin/leads", async (_req, res) => {
    const leads = await storage.getAllLeads();
    res.json(leads);
  });

  app.delete("/api/admin/leads/:id", async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      await storage.deleteLead(id);
      res.sendStatus(204);
    } catch (err) {
      res.status(500).json({ message: "Failed to delete lead" });
    }
  });

  app.patch("/api/admin/leads/:id", async (req, res) => {
    const id = parseInt(req.params.id);
    const { status } = req.body;
    const lead = await storage.updateLeadStatus(id, status);
    res.json(lead);
  });

  return httpServer;
}
