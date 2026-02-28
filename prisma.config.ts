
import "dotenv/config";
import { defineConfig } from "prisma/config";

export default defineConfig({
  schema: "libs/prisma/prisma/schema.prisma",
  migrations: {
    path: "libs/prisma/prisma/migrations",
  },
  datasource: {
    url: process.env["DATABASE_URL"],
  },
});
