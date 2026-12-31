import { integer, pgTable, varchar } from "drizzle-orm/pg-core"

export const usersTable = pgTable("users", {
	id: integer().primaryKey().generatedAlwaysAsIdentity(),
	name: varchar({ length: 100 }).notNull(),
	age: integer().notNull(),
	email: varchar({ length: 255 }).unique().notNull(),
	phone: varchar({ length: 20 }).unique(),
	// isDone: boolean("is_done").notNull().default(true),
	// createdAt: timestamp("created_at", {withTimezone: true}).notNull().defaultNow()
})

// export type User = typeof usersTable.$inferSelect
// export type NewUser = typeof usersTable.$inferInsert
