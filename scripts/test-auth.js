// Test auth flow directly without a server
process.env.DATABASE_URL = "postgresql://neondb_owner:npg_eM2aBj3Lbkry@ep-odd-sun-atrqsl34-pooler.c-9.us-east-1.aws.neon.tech/neondb?sslmode=require";
process.env.NEXTAUTH_SECRET = "Qrs45Q5pXj6QqO2sj6rB2sXlSaniu5/tVs+F08UBcXk=";
process.env.NEXTAUTH_URL = "http://localhost:3000";

async function test() {
  // Step 1: Test DB connection via Prisma + Neon adapter
  console.log("1. Testing Prisma + Neon adapter...");
  const { PrismaClient } = require("./src/generated/prisma/client");
  const { PrismaNeonHttp } = require("@prisma/adapter-neon");
  const adapter = new PrismaNeonHttp(process.env.DATABASE_URL, {});
  const db = new PrismaClient({ adapter });

  const user = await db.user.findUnique({
    where: { email: "admin@thecafeco.in" },
  });
  console.log("   User found:", user ? `${user.email} (${user.role})` : "NOT FOUND");

  if (!user) {
    console.log("FAIL: No user found");
    process.exit(1);
  }

  // Step 2: Test bcrypt
  console.log("2. Testing bcrypt...");
  const bcrypt = require("bcryptjs");
  const valid = await bcrypt.compare("Admin@123456", user.passwordHash);
  console.log("   Password valid:", valid);

  if (!valid) {
    console.log("FAIL: Password mismatch");
    process.exit(1);
  }

  // Step 3: Test JWT token generation (simulating what NextAuth does)
  console.log("3. Testing JWT...");
  const { encode: jwtEncode } = require("next-auth/jwt");
  const token = await jwtEncode({
    token: { sub: user.id, role: user.role, name: user.name, email: user.email },
    secret: process.env.NEXTAUTH_SECRET,
  });
  console.log("   JWT generated:", token ? "YES" : "NO");
  console.log("   Token length:", token?.length);

  console.log("\nAll tests passed!");
  await db.$disconnect();
}

test().catch((e) => {
  console.error("ERROR:", e.message);
  console.error(e.stack);
  process.exit(1);
});
