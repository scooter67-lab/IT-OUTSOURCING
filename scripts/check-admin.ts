import "dotenv/config";
import { PrismaClient } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import bcrypt from "bcryptjs";

const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL! });
const prisma = new PrismaClient({ adapter });

async function main() {
  const admin = await prisma.user.findUnique({
    where: { email: "admin@it-outsourcing.ru" },
  });

  if (!admin) {
    console.log("Admin user NOT FOUND");
    return;
  }

  const valid = await bcrypt.compare("admin123", admin.passwordHash);
  console.log("Admin found:", admin.email);
  console.log("Password admin123 valid:", valid);
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
