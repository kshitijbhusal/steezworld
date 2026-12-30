import { PrismaClient } from "@prisma/client";
import { seedDatabase } from "../src/lib/seed-db";

const db = new PrismaClient();

seedDatabase(db)
  .then(() => console.log("Seeded steezworld content."))
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(() => db.$disconnect());
