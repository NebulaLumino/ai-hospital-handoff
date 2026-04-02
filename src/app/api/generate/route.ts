import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const { patientName, mrn, room, nurseName, doctorName, situation, background, assessment, recommendation, criticalValues, activeIssues, handoffType } = await req.json();

    const apiKey = process.env.OPENAI_API_KEY;
    if (!apiKey) return NextResponse.json({ error: "OPENAI_API_KEY not configured" }, { status: 500 });

    const { default: OpenAI } = await import("openai");
    const client = new OpenAI({ apiKey, baseURL: "https://api.deepseek.com/v1" });

    const prompt = `You are a clinical communication AI specializing in hospital handoff and SBAR (Situation-Background-Assessment-Recommendation) reports. Generate structured, standardized handoff communications.

PATIENT INFO:
- Patient Name: ${patientName || "[Patient Name]"}
- MRN: ${mrn || "[MRN]"}
- Room/Bed: ${room || "[Room]"}
- Primary Nurse: ${nurseName || "[Nurse Name]"}
- Attending/Provider: ${doctorName || "[Doctor Name]"}
- Handoff Type: ${handoffType || "Standard SBAR"}

SBAR CONTENT:
- SITUATION: ${situation || "Not specified"}
- BACKGROUND: ${background || "Not specified"}
- ASSESSMENT: ${assessment || "Not specified"}
- RECOMMENDATION: ${recommendation || "Not specified"}

CRITICAL VALUES / ACUTE ISSUES:
${criticalValues || "None reported"}

ACTIVE PROBLEMS / ONGOING ISSUES:
${activeIssues || "None reported"}

Generate a comprehensive Hospital Handoff Report containing ALL of the following:

---
## SBAR HANDOFF (Primary Output)
---
Full structured SBAR in the classic format with clear headers, appropriate clinical detail, and action-oriented recommendations.

---
## I-PASS HANDOFF (Secondary Format)
---
Translate the same patient information into the I-PASS framework:
- Illness Severity: (Stable / Moderate / Unstable)
- Patient Summary
- Action List
- Situation Awareness / Contingency Plans
- Synthesis by receiver

---
## CRITICAL VALUES COMMUNICATION
---
If critical values were reported, generate a structured critical value communication note including:
- The critical value(s)
- Who was notified
- Acknowledged action taken
- Time of notification

---
## QUICK SUMMARY CARD
---
A 3-4 line bedside handoff summary (nurse-to-nurse "elevator pitch"):

---
## NURSE-TO-PHYSICIAN COMMUNICATION TEMPLATE
---
A formatted page for calling the covering provider with all necessary information organized for a rapid, effective call.

---
## HANDOFF SAFETY CHECKLIST
---
Pre-handoff checklist to ensure nothing is missed before transferring care.

Make all communications concise yet complete, clinically accurate, and safety-focused. Use standardized medical communication principles (SBAR, I-PASS, closed-loop communication).`;

    const completion = await client.chat.completions.create({
      model: "deepseek-chat",
      messages: [
        { role: "system", content: "You are a clinical communication AI specializing in hospital handoff reports and SBAR communication. Generate standardized, safety-focused clinical handoff documents." },
        { role: "user", content: prompt },
      ],
      max_tokens: 3000,
      temperature: 0.3,
    });

    const result = completion.choices[0]?.message?.content || "No response generated.";
    return NextResponse.json({ result });
  } catch (error: unknown) {
    return NextResponse.json({ error: error instanceof Error ? error.message : "Generation failed" }, { status: 500 });
  }
}
