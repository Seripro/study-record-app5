import "dotenv/config";
import { sql } from "drizzle-orm";
import { db, client } from "./client.js";
import { records } from "./schema.js";

async function main() {
  // 毎回同じIDにする（id=1,2,...）
  await db.execute(sql`TRUNCATE TABLE "study-record" RESTART IDENTITY;`);

  // 学習記録を2件作る（戻り値でID確定）
  // const [english] = await db
  //   .insert(records)
  //   .values({ title: "英語", time: 1 })
  //   .returning({ id: records.id });

  // const [math] = await db
  //   .insert(records)
  //   .values({
  //     title: "数学",
  //     time: 2,
  //   })
  //   .returning({ id: records.id });
}

main()
  .catch((e) => {
    console.error(e);
    process.exitCode = 1;
  })
  .finally(async () => {
    await client.end();
  });
