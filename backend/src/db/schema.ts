import { pgTable, serial, integer, varchar } from "drizzle-orm/pg-core";

export const records = pgTable("study-record", {
  id: serial("id").primaryKey(),

  title: varchar("title", { length: 50 }).notNull(),
  time: integer("time").notNull(),
});
