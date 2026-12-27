/**
 * Bonus feature: suggest the likely fault and parts from a report photo.
 *
 * Runs only when `GEMINI_API_KEY` is set. Every call is best-effort — a missing
 * key, a quota error, or an unparseable reply simply means no suggestion, and
 * the ticket stores `null` rather than a made-up value.
 */

const MODEL = process.env.GEMINI_MODEL ?? "gemini-2.0-flash";
const ENDPOINT = "https://generativelanguage.googleapis.com/v1beta/models";

export type FaultSuggestion = {
  suggestion: string;
  confidence: number;
  parts: string | null;
};

const FAULTS = [
  "Leaking pipe",
  "Low pressure",
  "Pump not working",
  "Broken tap",
  "No water",
  "Dirty water",
];

function configured(): boolean {
  return Boolean(process.env.GEMINI_API_KEY);
}

export function geminiConfigured(): boolean {
  return configured();
}

/** Ask Gemini to classify the photo. Returns null whenever it cannot help. */
export async function suggestFault(
  photo: { base64: string; mimeType: string } | null,
  description: string
): Promise<FaultSuggestion | null> {
  if (!configured() || (!photo && !description.trim())) return null;

  const parts: Array<Record<string, unknown>> = [];
  if (photo) {
    parts.push({ inline_data: { mime_type: photo.mimeType, data: photo.base64 } });
  }
  parts.push({
    text:
      "You triage water-point fault reports for a utility repair team. " +
      `Choose the single best fault category from: ${FAULTS.join(", ")}. ` +
      "Reply with ONLY a JSON object of the form " +
      '{"suggestion":"<one category>","confidence":<integer 0-100>,"parts":"<comma-separated parts to bring, or null>"}. ' +
      `Reporter description: "${description.trim().slice(0, 600)}"`,
  });

  try {
    const res = await fetch(
      `${ENDPOINT}/${MODEL}:generateContent?key=${encodeURIComponent(process.env.GEMINI_API_KEY!)}`,
      {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          contents: [{ parts }],
          generationConfig: { temperature: 0.1, responseMimeType: "application/json" },
        }),
      }
    );
    if (!res.ok) return null;

    const data = (await res.json()) as {
      candidates?: { content?: { parts?: { text?: string }[] } }[];
    };
    const text = data.candidates?.[0]?.content?.parts?.[0]?.text;
    if (!text) return null;

    const parsed = JSON.parse(text) as Partial<FaultSuggestion>;
    const suggestion = typeof parsed.suggestion === "string" ? parsed.suggestion.trim() : "";
    if (!suggestion) return null;

    const confidence = Math.max(0, Math.min(100, Math.round(Number(parsed.confidence) || 0)));
    return {
      suggestion: suggestion.slice(0, 80),
      confidence,
      parts: typeof parsed.parts === "string" && parsed.parts.trim() ? parsed.parts.trim() : null,
    };
  } catch {
    return null;
  }
}
