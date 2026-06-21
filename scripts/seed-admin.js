const { Client } = require("pg");
const bcrypt = require("bcryptjs");
const crypto = require("crypto");

async function main() {
  const email = "admin@thecafeco.in";
  const password = "Admin@123456";
  const name = "Admin";

  const client = new Client({
    connectionString: "postgresql://neondb_owner:npg_eM2aBj3Lbkry@ep-odd-sun-atrqsl34-pooler.c-9.us-east-1.aws.neon.tech/neondb?sslmode=require",
  });

  await client.connect();

  // Check if admin exists
  const existing = await client.query("SELECT id FROM users WHERE email = $1", [email]);
  if (existing.rows.length > 0) {
    console.log("Admin user already exists:", email);
    await client.end();
    return;
  }

  const passwordHash = await bcrypt.hash(password, 12);
  const id = crypto.randomBytes(12).toString("base64url").slice(0, 25);

  await client.query(
    'INSERT INTO users (id, name, email, "passwordHash", role, "createdAt", "updatedAt") VALUES ($1, $2, $3, $4, $5, NOW(), NOW())',
    [id, name, email, passwordHash, "ADMIN"]
  );

  console.log("Admin user created successfully!");
  console.log("Email:", email);
  console.log("Password:", password);

  await client.end();
}

main().catch((e) => {
  console.error("Error:", e.message);
  process.exit(1);
});
