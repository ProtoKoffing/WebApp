import { getDatabase } from "@netlify/database";

const db = getDatabase();

export default async function handler(req) {
  const data = await req.json();
  const percentage = Number(data.percentage);

  if (!Number.isInteger(percentage) || percentage < 1 || percentage > 100) {
    return Response.json(
      { message: "Percentage must be a whole number from 1 to 100" },
      { status: 400 }
    );
  }

  await db.sql`INSERT INTO completions (percentage) VALUES (${percentage})`;

  return Response.json({ message: "Completion added" });
}

export const config = { path: "/api/add-completion" };