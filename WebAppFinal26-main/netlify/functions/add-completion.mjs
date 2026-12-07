import { getDatabase } from "@netlify/database";

export default async (req) => {
  const db = getDatabase();
  const { percentage } = await req.json();
  // match this query call to your add-item route's syntax
  await db.sql`INSERT INTO completions (percentage) VALUES (${percentage})`;
  return Response.json({ ok: true });
};

export const config = { path: "/api/add-completion" };