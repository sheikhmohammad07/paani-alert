"use server";

import { getTicket } from "@/lib/db/queries";
import type { Ticket } from "@/lib/mock-data";

/**
 * Look up a ticket by its public ID for the reporter tracking screen.
 * The ID is the only input; everything else is read from the database.
 */
export async function findTicket(id: string): Promise<Ticket | null> {
  const clean = id.trim();
  if (!clean || clean.length > 40) return null;
  return getTicket(clean);
}
