import { PrismaClient } from "@prisma/client";
import { UserJWT } from "./UserJWT";
import { Request } from "express";
import Redis from "ioredis";

export interface Context {
  prisma: PrismaClient;
  req: Request;
  user: UserJWT;
  redis: Redis;
}
