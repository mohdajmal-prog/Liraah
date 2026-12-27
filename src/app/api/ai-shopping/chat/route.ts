import { NextRequest, NextResponse } from "next/server";
import { buildCatalogContext } from "@/lib/ai-catalog";

export const runtime = "nodejs";

export interface ChatMessage {
  role: "user" | "assistant";
  content: string;
}

export interface AIResponse {
  message: string;
  recommendedProductIds: string[];
  comparisonProductIds: string[];
  followUpQuestion?: string;
  intent?: string;
  error?: string;
  configured: boolean;
}

const MAX_HISTORY = 10;
const MAX_MESSAGE_LENGTH = 500;

export async function POST(req: NextRequest): Promise<NextResponse<AIResponse>> {
  // ── Input validation ──────────────────────────────────────────
  let body: { message?: unknown; history?: unknown };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json(
      { message: "Invalid request.", recommendedProductIds: [], comparisonProductIds: [], configured: false, error: "bad_request" },
      { status: 400 }
    );
  }

  const userMessage = typeof body.message === "string" ? body.message.trim() : "";
  if (!userMessage || userMessage.length > MAX_MESSAGE_LENGTH) {
    return NextResponse.json(
      { message: "Please send a valid message (max 500 characters).", recommendedProductIds: [], comparisonProductIds: [], configured: false, error: "invalid_message" },
      { status: 400 }
    );
  }

  const rawHistory = Array.isArray(body.history) ? body.history : [];
  const history: ChatMessage[] = rawHistory
    .filter(
      (m): m is ChatMessage =>
        typeof m === "object" &&
        m !== null &&
        (m.role === "user" || m.role === "assistant") &&
        typeof m.content === "string"
    )
    .slice(-MAX_HISTORY);

  // ── Check API key ─────────────────────────────────────────────
  const apiKey = process.env.OPENAI_API_KEY || process.env.AI_API_KEY;
  if (!apiKey) {
    return NextResponse.json({
      message:
        "The AI Shopping Companion is not yet configured. To enable it, add your OpenAI API key to the .env.local file as OPENAI_API_KEY=your_key_here. The rest of the LIRAAH store works normally.",
      recommendedProductIds: [],
      comparisonProductIds: [],
      configured: false,
      error: "not_configured",
    });
  }

  // ── Build messages for OpenAI ─────────────────────────────────
  const systemPrompt = buildCatalogContext();

  const responseSchema = `
After your conversational reply, always end with a JSON block on its own line in this exact format (even if arrays are empty):
LIRAAH_AI_DATA:{"recommendedProductIds":[],"comparisonProductIds":[],"followUpQuestion":"","intent":""}`;

  const messages = [
    { role: "system" as const, content: systemPrompt + responseSchema },
    ...history,
    { role: "user" as const, content: userMessage },
  ];

  // ── Call OpenAI ───────────────────────────────────────────────
  try {
    const model = process.env.AI_MODEL || "gpt-4o-mini";
    const res = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model,
        messages,
        max_tokens: 600,
        temperature: 0.7,
      }),
      signal: AbortSignal.timeout(20000),
    });

    if (!res.ok) {
      const errText = await res.text();
      console.error("OpenAI error:", res.status, errText);
      return NextResponse.json({
        message: "I'm having trouble connecting right now. Please try again in a moment.",
        recommendedProductIds: [],
        comparisonProductIds: [],
        configured: true,
        error: "api_error",
      });
    }

    const data = await res.json();
    const rawContent: string = data.choices?.[0]?.message?.content ?? "";

    // ── Parse structured data block ───────────────────────────
    let aiData = {
      recommendedProductIds: [] as string[],
      comparisonProductIds: [] as string[],
      followUpQuestion: "",
      intent: "",
    };

    const dataMarker = "LIRAAH_AI_DATA:";
    const markerIndex = rawContent.lastIndexOf(dataMarker);
    let conversationalMessage = rawContent.trim();

    if (markerIndex !== -1) {
      conversationalMessage = rawContent.slice(0, markerIndex).trim();
      try {
        const jsonStr = rawContent.slice(markerIndex + dataMarker.length).trim();
        const parsed = JSON.parse(jsonStr);
        aiData = {
          recommendedProductIds: Array.isArray(parsed.recommendedProductIds)
            ? parsed.recommendedProductIds.filter((id: unknown) => typeof id === "string")
            : [],
          comparisonProductIds: Array.isArray(parsed.comparisonProductIds)
            ? parsed.comparisonProductIds.filter((id: unknown) => typeof id === "string")
            : [],
          followUpQuestion: typeof parsed.followUpQuestion === "string" ? parsed.followUpQuestion : "",
          intent: typeof parsed.intent === "string" ? parsed.intent : "",
        };
      } catch {
        // Parsing failed — use empty arrays, message is still valid
      }
    }

    return NextResponse.json({
      message: conversationalMessage || "Here are my suggestions for you.",
      recommendedProductIds: aiData.recommendedProductIds,
      comparisonProductIds: aiData.comparisonProductIds,
      followUpQuestion: aiData.followUpQuestion,
      intent: aiData.intent,
      configured: true,
    });
  } catch (err) {
    console.error("AI chat error:", err);
    return NextResponse.json({
      message: "Something went wrong. Please try again.",
      recommendedProductIds: [],
      comparisonProductIds: [],
      configured: true,
      error: "unexpected_error",
    });
  }
}
