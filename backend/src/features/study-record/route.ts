import { Hono } from "hono";
import { db } from "../../db/client.js";
import { records } from "../../db/schema.js";

const recordRoute = new Hono();

recordRoute.get("/records", async (c) => {
  const allRecords = await db.query.records.findMany({
    orderBy: (records, { asc }) => [asc(records.id)],
  });
  return c.json(allRecords);
});

type NewRecord = {
  title: string;
  time: number;
};

recordRoute.post("/records", async (c) => {
  const { title, time } = await c.req.json<NewRecord>();
  const insertedRows = await db
    .insert(records)
    .values({
      title,
      time,
    })
    .returning();

  if (insertedRows.length !== 1) {
    return c.json({ error: "Failed to create study record" }, 500);
  }

  const inserted = insertedRows[0];

  return c.json(
    {
      id: inserted.id,
      title: inserted.title,
      time: inserted.time,
    },
    200,
  );
});

export default recordRoute;
