import { Prisma } from "@prisma/client";

import { databaseUrl } from "@/lib/db";

type FriendlyPrismaError = {
  status: number;
  message: string;
};

const SCHEMA_CODES = ["P2021", "P2022"];
// P1xxx come from Prisma; the rest are passed through from the Postgres driver.
const CONNECTION_CODE = /^(P1\d{3}|ECONN\w+|ENOTFOUND|EAI_AGAIN|ETIMEDOUT|EHOSTUNREACH)$/;

export function getPrismaAuthFriendlyError(error: unknown): FriendlyPrismaError | null {
  if (!databaseUrl) {
    return {
      status: 503,
      message:
        "Database is not configured on the server. Set DATABASE_URL (or Vercel POSTGRES_PRISMA_URL) and redeploy.",
    };
  }

  if (error instanceof Prisma.PrismaClientInitializationError) {
    return {
      status: 503,
      message: "Database initialization failed. Check your DATABASE_URL and Prisma setup.",
    };
  }

  if (error instanceof Prisma.PrismaClientKnownRequestError) {
    if (SCHEMA_CODES.includes(error.code)) {
      return {
        status: 503,
        message: "Database schema is missing. Run Prisma migrations and try again.",
      };
    }
    if (CONNECTION_CODE.test(error.code)) {
      return {
        status: 503,
        message:
          "Database connection failed. Check DATABASE_URL and ensure Postgres is running.",
      };
    }
  }

  return null;
}
