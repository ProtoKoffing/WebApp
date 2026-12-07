import { getDatabase } from "@netlify/database";

const db = getDatabase();

export default async function handler(req) {
  const rows = await db.sql`SELECT id, percentage FROM completions`;
  return Response.json(rows);
}

export const config = { path: "/api/get-completions" };