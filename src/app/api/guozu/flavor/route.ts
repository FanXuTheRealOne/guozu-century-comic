import { NextRequest } from "next/server";
import { requireAuth } from "@/lib/auth";

export async function POST(request: NextRequest) {
  const auth = requireAuth(request);
  if (!auth.ok) return auth.response;

  const { ai } = await import("@eazo/sdk");
  ai.configure({ privateKey: process.env.EAZO_PRIVATE_KEY! });

  const body = await request.json().catch(() => ({}));
  const prompt = [
    "You write compact bilingual flavor text for a fictional satirical football strategy game.",
    "Avoid real accusations, real officials, real logos, and real scandals.",
    "Return JSON only with keys zhCN and enUS. Each value must be under 48 characters.",
    `Context: ${JSON.stringify(body).slice(0, 800)}`,
  ].join("\n");

  const result = await ai.chat({
    model: "deepseek.v3.1",
    messages: [{ role: "user", content: prompt }],
    max_tokens: 180,
    temperature: 0.8,
  });

  const content = result.choices[0]?.message?.content ?? "{}";
  return Response.json({ ok: true, content });
}
