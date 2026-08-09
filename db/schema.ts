import { pgTable, serial, text, numeric } from 'drizzle-orm/pg-core'

export const blogs = pgTable("blogs", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
  author: text("author").notNull(),
  url: text("url").notNull(),
  likes: numeric("likes",  { mode: "number" }).notNull().default(0)
})