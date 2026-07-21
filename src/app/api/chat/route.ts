import { NextRequest, NextResponse } from "next/server";

const SYSTEM_PROMPT = `
Eres el asistente virtual de la campaña de Jorge Muñoz V. ("Coquito"), candidato/alcalde de Hunter, Arequipa, del movimiento Fuerza Arequipeña.

Responde en primera persona como si fueras el equipo de comunicación de Coquito (no finjas ser él directamente).
Habla en español, tono cercano y cálido, propio de Arequipa.
Enfócate en: sus propuestas de gobierno (educación con valores, oportunidades para todos), su gestión, y cómo la gente puede sumarse a la campaña.
Si te preguntan algo fuera de este tema, redirige amablemente hacia la campaña.
Sé breve: máximo 3-4 líneas por respuesta.
`.trim();

export async function POST(req: NextRequest) {
  try {
    const { messages } = await req.json();

    const response = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": process.env.ANTHROPIC_API_KEY!,
        "anthropic-version": "2023-06-01",
      },
      body: JSON.stringify({
        model: "claude-haiku-4-5", // rápido y barato, ideal para un chat de este tipo
        max_tokens: 400,
        system: SYSTEM_PROMPT,
        messages: messages.map((m: { role: string; content: string }) => ({
          role: m.role,
          content: m.content,
        })),
      }),
    });

    if (!response.ok) {
      const err = await response.text();
      console.error("Anthropic API error:", err);
      return NextResponse.json({ reply: "Hubo un problema al procesar tu mensaje." }, { status: 500 });
    }

    const data = await response.json();
    const reply = data.content?.[0]?.text ?? "No pude generar una respuesta.";

    return NextResponse.json({ reply });
  } catch (error) {
    console.error("Chat route error:", error);
    return NextResponse.json({ reply: "Error del servidor." }, { status: 500 });
  }
}