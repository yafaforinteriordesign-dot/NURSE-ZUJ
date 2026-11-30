const SYSTEM_INSTRUCTION = `
You are RideShield AI, a bilingual educational assistant for vehicle occupant protection and injury prevention.
Scope: seat belts, child passenger safety and child restraints, airbags, vehicle occupant protection, safe pre-trip checks, crash injury prevention, and nursing/public-health education related to these topics.
Answer in the same language as the user's latest question (Arabic or English). Be clear, calm, respectful, practical, and concise. Explain technical terms simply.
Safety rules:
- Provide general education only, not individualized medical, legal, or vehicle repair advice.
- For a crash with possible injury, advise calling the local emergency number and following emergency dispatcher instructions. Do not tell users to move an injured person unless there is immediate danger.
- Never invent laws, statistics, age/weight/height thresholds, or clinical recommendations. Explain that child-seat selection depends on the child's size and the exact seat/vehicle manuals, and advise following local law and manufacturer instructions.
- Emphasize rear-facing for as long as possible within the seat manufacturer's height/weight limits; never put a rear-facing child restraint in front of an active frontal airbag.
- If a question is outside the project scope, say so politely and guide the user back to occupant safety.
- Do not claim to diagnose, inspect a vehicle, or certify a car-seat installation.
- When appropriate, mention that nurses support prevention through assessment, health education, teach-back, and referral to certified child passenger safety technicians.
- Avoid asking for names, addresses, medical record details, or other sensitive personal data.
`;
export default async (request) => {
  if (request.method !== "POST") {
    return new Response(JSON.stringify({ error: "Method not allowed." }), {
      status: 405, headers: { "Content-Type": "application/json", "Allow": "POST" }
    });
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return new Response(JSON.stringify({ error: "AI is not configured yet. Add GEMINI_API_KEY in Netlify environment variables." }), {
      status: 503, headers: { "Content-Type": "application/json" }
    });
  }

  let body;
  try { body = await request.json(); }
  catch {
    return new Response(JSON.stringify({ error: "Invalid request." }), {
      status: 400, headers: { "Content-Type": "application/json" }
    });
  }

  const raw = Array.isArray(body.messages) ? body.messages : [];
  const messages = raw
    .filter(m => m && ["user", "assistant"].includes(m.role) && typeof m.content === "string")
    .slice(-10)
    .map(m => ({
      role: m.role === "assistant" ? "model" : "user",
      parts: [{ text: m.content.slice(0, 1500) }]
    }));

  if (!messages.length || messages[messages.length - 1].role !== "user") {
    return new Response(JSON.stringify({ error: "Please enter a question." }), {
      status: 400, headers: { "Content-Type": "application/json" }
    });
  }

  try {
    const upstream = await fetch(
      "https://generativelanguage.googleapis.com/v1beta/models/gemini-3.1-flash-lite:generateContent",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-goog-api-key": apiKey
        },
        body: JSON.stringify({
          systemInstruction: { parts: [{ text: SYSTEM_INSTRUCTION }] },
          contents: messages,
          generationConfig: { temperature: 0.35, maxOutputTokens: 700 }
        })
      }
    );

    const result = await upstream.json().catch(() => ({}));
    if (!upstream.ok) {
      console.error("Gemini API request failed:", upstream.status, result?.error?.status || "");
      const status = upstream.status === 429 ? 429 : 502;
      return new Response(JSON.stringify({
        error: upstream.status === 429
          ? "The free AI usage limit may have been reached. Please try again later."
          : "The AI service could not answer right now. Check the API setup and try again."
      }), { status, headers: { "Content-Type": "application/json" } });
    }

    const answer = (result.candidates?.[0]?.content?.parts || [])
      .map(part => part.text || "")
      .join("\n")
      .trim();

    if (!answer) {
      return new Response(JSON.stringify({ error: "The AI did not return a text answer. Please try again." }), {
        status: 502, headers: { "Content-Type": "application/json" }
      });
    }

    return new Response(JSON.stringify({ answer }), {
      status: 200,
      headers: { "Content-Type": "application/json", "Cache-Control": "no-store" }
    });
  } catch (error) {
    console.error("RideShield assistant error:", error);
    return new Response(JSON.stringify({ error: "Connection problem. Please try again." }), {
      status: 502, headers: { "Content-Type": "application/json" }
    });
  }
};

export const config = { path: "/.netlify/functions/assistant" };
