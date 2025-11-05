import "dotenv/config";
import express from "express";
import cors from "cors";
import { handleDemo } from "./routes/demo";
import {
  handleSearchProviders,
  handleGetProviderMembers,
  handleGetAllProviders,
  handleReassignMember,
} from "./routes/providers";

export function createServer() {
  const app = express();

  // Middleware
  app.use(cors());
  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));

  // Example API routes
  app.get("/api/ping", (_req, res) => {
    const ping = process.env.PING_MESSAGE ?? "ping";
    res.json({ message: ping });
  });

  app.get("/api/demo", handleDemo);

  // Provider routes
  app.get("/api/providers", handleGetAllProviders);
  app.get("/api/providers/search", handleSearchProviders);
  app.get("/api/providers/:providerId/members", handleGetProviderMembers);
  app.post("/api/providers/reassign", handleReassignMember);

  return app;
}
