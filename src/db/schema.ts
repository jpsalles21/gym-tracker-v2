import { sqliteTable, text } from "drizzle-orm/sqlite-core";

export const equipmentTable = sqliteTable("equipment", {
    id: text("id").primaryKey(),
    name: text("name").notNull(),
    category: text("category").notNull(),
    status: text("status").notNull(),
    notes: text("notes"),
    createdAt: text("created_at").notNull(),
})