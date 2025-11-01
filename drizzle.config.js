require( 'dotenv/config');
const { defineConfig } = require( 'drizzle-kit');

export default defineConfig({
  out: './drizzle',
  schema: './db/user.model.js',
  dialect: 'postgresql',
  dbCredentials: {
    url: process.env.DATABASE_URL,
  },
});