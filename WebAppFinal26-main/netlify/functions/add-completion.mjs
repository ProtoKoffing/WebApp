import { getDatabase } from "@netlify/database";

export default async (req) => {
  try {
    const db = getDatabase();
    const { percentage } = await req.json();
    await db.sql`INSERT INTO completions (percentage) VALUES (${percentage})`;
    return Response.json({ ok: true });
  } catch (err) {
    console.error("add-completion error:", err);
    return Response.json({ error: String(err), cause: String(err.cause) }, { status: 500 });
  }
};

export const config = { path: "/api/add-completion" };