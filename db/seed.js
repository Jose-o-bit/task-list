import db from "#db/client";

import { createTask } from "#db/queries/tasks";
import { createUser } from "#db/queries/users";

await db.connect();
await seed();
await db.end();
console.log("🌱 Database seeded.");

async function seed() {
  const user = await createUser("testuser", "password123");
  await createTask("Set up Express server", true, user.id);
  await createTask("Create database schema", true, user.id);
  await createTask("Implemenet JWT authetication", false, user.id);
}
