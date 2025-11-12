import { NextRequest, NextResponse } from "next/server";

import { generateCode } from "@/lib/server/generate";
import type { GenerationPayload } from "@/lib/server/generate";

export async function POST(req: NextRequest) {
  const body = (await req.json()) as Partial<GenerationPayload>;

  if (!body.provider || !body.model || !body.prompt) {
    return NextResponse.json(
      { error: "provider, model, and prompt are required" },
      { status: 400 }
    );
  }

  try {
    const result = await generateCode({
      provider: body.provider,
      model: body.model,
      prompt: body.prompt,
      systemInstructions: body.systemInstructions
    });
    return NextResponse.json({ result });
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { error: (error as Error).message ?? "Unknown error" },
      { status: 500 }
    );
  }
}
