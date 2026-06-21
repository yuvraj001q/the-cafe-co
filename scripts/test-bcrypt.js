const { Client } = require("pg");
const bcrypt = require("bcryptjs");

async function test() {
  const c = new Client({
    connectionString: "postgresql://neondb_owner:npg_eM2aBj3Lbkry@ep-odd-sun-atrqsl34-pooler.c-9.us-east-1.aws.neon.tech/neondb?sslmode=require",
  });
  await c.connect();
  const r = await c.query('SELECT "passwordHash" FROM users WHERE email = $1', ["admin@thecafeco.in"]);
  
  if (r.rows.length === 0) {
    console.log("FAIL: No user found");
    await c.end();
    return;
  }

  const hash = r.rows[0].passwordHash;
  console.log("Hash:", hash);
  
  const valid = await bcrypt.compare("Admin@123456", hash);
  console.log("Password valid:", valid);
  
  await c.end();
}

test().catch((e) => {
  console.error("ERROR:", e.message);
  process.exit(1);
});
