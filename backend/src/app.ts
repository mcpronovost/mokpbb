import express from "express";
import { prisma } from "./shared/db/index.ts";
import { securityHeaders } from "./shared/middlewares/headers.ts";
import { csrfOriginCheck } from "./shared/middlewares/csrf.ts";
import errorHandler from "./shared/middlewares/errors.ts";

export function createApp() {
  const app = express();

  app.set("trust proxy", 1);
  app.use(securityHeaders);
  app.use(express.json({ limit: "2mb" }));
  app.use(csrfOriginCheck);

  app.get("/api/v1/health", async (_req, res) => {
    await prisma.$queryRaw`SELECT 1`;
    res.json({ ok: true });
  });

  app.use(errorHandler);

  return app;
}
