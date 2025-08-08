import "reflect-metadata";
import express from "express";
import { ApolloServer } from "@apollo/server";
import { expressMiddleware } from "@as-integrations/express5";
import { ApolloServerPluginDrainHttpServer } from "@apollo/server/plugin/drainHttpServer";
import { resolvers } from "./graphql";
import { buildSchema } from "type-graphql";
import http from "http";
import prisma from "./prisma";
import { JWTAuthChecker } from "./graphql/auth-checker";
import redis from "./lib/redis";

process.loadEnvFile();

async function bootstrap() {
  const app = express();

  app.use(express.json());

  const httpServer = http.createServer(app);

  const schema = await buildSchema({
    resolvers,
    authChecker: JWTAuthChecker,
    validate: true,
  });

  const server = new ApolloServer({
    schema,
    plugins: [ApolloServerPluginDrainHttpServer({ httpServer })],
  });

  await server.start();

  app.use(
    "/graphql",
    expressMiddleware(server, {
      context: async ({ req }) => ({
        prisma,
        req,
        redis,
      }),
    })
  );

  await new Promise((resolve) =>
    httpServer.listen({ port: 3000, host: "0.0.0.0" }, resolve as () => void)
  );

  console.log(`http://localhost:3000/graphql`);
}

bootstrap();
