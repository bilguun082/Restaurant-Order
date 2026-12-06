import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import http from "http";
import { ApolloServer } from "@apollo/server";
import { expressMiddleware } from "@apollo/server/express4";
import { ApolloServerPluginDrainHttpServer } from "@apollo/server/plugin/drainHttpServer";

import { typeDefs } from "./graphql/schema.js";
import { resolvers } from "./graphql/resolvers.js";
import foodRoutes from "./routes/foodRoutes.js";
import orderRoutes from "./routes/orderRoutes.js";
import tableRoutes from "./routes/tableRoutes.js";
import categoryRoutes from "./routes/categoryRoutes.js";
import prisma from "./config/db.js";

dotenv.config();

const PORT = process.env.PORT || 4000;

async function startServer() {
  const app = express();
  const httpServer = http.createServer(app);

  // Middleware with universal origin reflection for local development
  app.use(
    cors({
      origin: true,
      credentials: true,
      methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
      allowedHeaders: ["Content-Type", "Authorization", "Accept"],
    })
  );
  app.use(express.json());

  // Apollo Server Setup
  const apolloServer = new ApolloServer({
    typeDefs,
    resolvers,
    plugins: [ApolloServerPluginDrainHttpServer({ httpServer })],
  });

  await apolloServer.start();

  // Mount GraphQL endpoint
  app.use(
    "/graphql",
    expressMiddleware(apolloServer, {
      context: async ({ req }) => ({ req, prisma }),
    }) as any
  );

  // Mount REST Endpoints
  app.use("/api/foods", foodRoutes);
  app.use("/api/orders", orderRoutes);
  app.use("/api/tables", tableRoutes);
  app.use("/api/categories", categoryRoutes);

  // Health & Root Status
  app.get("/api/health", async (_req, res) => {
    try {
      // Test DB connection
      const count = await prisma.table.count();
      res.json({
        status: "ok",
        database: "connected",
        tableCount: count,
        timestamp: new Date().toISOString(),
      });
    } catch (err: any) {
      res.status(500).json({
        status: "degraded",
        database: "error",
        error: err.message,
      });
    }
  });

  app.get("/", (_req, res) => {
    res.json({
      name: "Restaurant Ordering API",
      status: "running",
      endpoints: {
        graphql: "/graphql",
        foods: "/api/foods",
        orders: "/api/orders",
        tables: "/api/tables",
        categories: "/api/categories",
        health: "/api/health",
      },
    });
  });

  await new Promise<void>((resolve) => {
    httpServer.listen(PORT, () => {
      console.log(`🚀 Express REST Server running on http://localhost:${PORT}`);
      console.log(`🚀 GraphQL Endpoint ready at http://localhost:${PORT}/graphql`);
      resolve();
    });
  });
}

startServer().catch((error) => {
  console.error("Failed to start server:", error);
  process.exit(1);
});
