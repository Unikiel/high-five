// Hard daily ceiling on the AI calls made by the background content jobs (lessons, questions,
// answer checks), shared by all of them, so that no schedule can drain the integration credits.
export const DAILY_AI_CALL_LIMIT = 100;

export const BUDGET_REACHED = `Daily limit of ${DAILY_AI_CALL_LIMIT} AI calls reached; continuing tomorrow`;

/** Books `calls` against today's allowance. Returns false, booking nothing, when they do not fit. */
export async function reserveAiCalls(base44, calls) {
  const Usage = base44.asServiceRole.entities.AiJobUsage;
  const day = new Date().toISOString().slice(0, 10);
  const [row] = await Usage.filter({ day });
  const used = row?.calls || 0;
  if (used + calls > DAILY_AI_CALL_LIMIT) return false;
  if (row) await Usage.update(row.id, { calls: used + calls });
  else await Usage.create({ day, calls });
  return true;
}