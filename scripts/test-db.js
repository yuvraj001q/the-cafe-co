const { Client } = require("pg");

async function test() {
  const c = new Client({
    connectionString: "postgresql://neondb_owner:npg_eM2aBj3Lbkry@ep-odd-sun-atrqsl34-pooler.c-9.us-east-1.aws.neon.tech/neondb?sslmode=require",
  });
  await c.connect();
  const r = await c.query('SELECT id, email, role, "passwordHash" FROM users');
  console.log("Users found:", r.rows.length);
  r.rows.forEach((u) => {
    console.log(`  ${u.email} | role=${u.role} | hash=${u.passwordHash ? u.passwordHash.substring(0, 20) + "..." : "NULL"}`);
  });
  await c.end();
}

test().catch((e) => {
  console.error("ERROR:", e.message);
  process.exit(1);
});
