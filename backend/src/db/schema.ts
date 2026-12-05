import { pgTable, serial, integer, varchar } from "drizzle-orm/pg-core";
import { user } from "../auth-schema.js";

export const records = pgTable("study-record", {
  id: serial("id").primaryKey(),
  userId: varchar("user_id", { length: 36 })
    .notNull()
    .references(() => user.id, { onDelete: "cascade" }),
  title: varchar("title", { length: 50 }).notNull(),
  time: integer("time").notNull(),
});
