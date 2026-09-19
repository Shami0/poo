import { asc, eq } from "drizzle-orm";
import { db } from "../index.js";
import { poops, NewPoop } from "../schema.js";

export async function createPoop(poop: NewPoop) {
  const [rows] = await db
    .insert(poops)
    .values(poop)
    .returning();

  return rows;
}

export async function getPoops(userId?: string) {
  return db
    .select()
    .from(poops)
    .where(userId ? eq(poops.userId, userId) : undefined)
    .orderBy(asc(poops.createdAt));
}

export async function getPoop(id: string) {
  const rows = await db
    .select()
    .from(poops)
    .where(eq(poops.id, id));

  if (rows.length === 0) {
    return;
  }
  return rows[0];
}

export async function deletePoop(poopId: string) {
  const [rows] = await db
    .delete(poops)
    .where(eq(poops.id, poopId))
    .returning();

  return rows;
}
