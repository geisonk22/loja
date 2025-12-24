import { PrismaMariaDb } from "@prisma/adapter-mariadb";
import "dotenv/config";
import { PrismaClient } from "./generated/prisma/client";

const adapter = new PrismaMariaDb({
  host: "127.0.0.1",
  port: 3307,
  //connectionLimit: 5,
  user: "root",
  password: "senhasegura",
  database: "loja",
});
export const prisma = new PrismaClient({ adapter });
