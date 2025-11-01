const { uuid , integer, pgTable, varchar ,text} = require( "drizzle-orm/pg-core");

const usersTable = pgTable("users", {
  id: uuid().primaryKey().defaultRandom(),
  name: varchar({ length: 255 }).notNull(),
  email: varchar({ length: 255 }).notNull().unique(),
  age:integer().notNull(),
  password:text().notNull(),
  salt:text().notNull()
});

const urlTable = pgTable("url", {
  id: uuid().primaryKey().defaultRandom(),
  userId:uuid().references(()=>usersTable.id).notNull(),
  originalAddress:text().notNull(),
  shortUrl:text().notNull(),
});


module.exports = {
    usersTable,
    urlTable
}