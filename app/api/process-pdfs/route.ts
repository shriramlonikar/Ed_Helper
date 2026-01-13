import { NextRequest, NextResponse } from "next/server";
import { getUserFromToken } from "@/lib/getUserFromToken";
import { geminiModel } from "@/lib/gemini";
import Answer from "@/models/Answer";
import { connectDB } from "@/lib/mongodb";

export const runtime = "nodejs";

export async function POST(req: NextRequest) {
  try {
    await connectDB();

    // 1. Authenticate user
    const user = await getUserFromToken();
    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    // 2. Read formData
    const formData = await req.formData();

    // 🔹 NEW: Read both groups
    const theoryFiles = formData.getAll("theoryFiles") as File[];
    const questionFiles = formData.getAll("questionFiles") as File[];

    if (!theoryFiles.length || !questionFiles.length) {
      return NextResponse.json(
        { error: "Both Theory PDFs and Question PDFs are required" },
        { status: 400 }
      );
    }

    // 3. Convert Theory PDFs to Gemini parts
    const theoryParts = await Promise.all(
      theoryFiles.map(async (file) => {
        const arrayBuffer = await file.arrayBuffer();
        return {
          inlineData: {
            data: Buffer.from(arrayBuffer).toString("base64"),
            mimeType: "application/pdf",
          },
        };
      })
    );

    // 4. Convert Question PDFs to Gemini parts
    const questionParts = await Promise.all(
      questionFiles.map(async (file) => {
        const arrayBuffer = await file.arrayBuffer();
        return {
          inlineData: {
            data: Buffer.from(arrayBuffer).toString("base64"),
            mimeType: "application/pdf",
          },
        };
      })
    );

    // 5. Prompt
    const prompt = `
You are an academic assistant.

You are given two sets of PDFs:

1) THEORY MATERIAL PDFs  
2) QUESTION PAPER PDFs  

Tasks:
1. Use THEORY PDFs as study material.
2. Extract unique previous year questions from QUESTION PDFs.
3. Answer each question using THEORY PDFs.
4. If theory lacks info, use your own knowledge.
5. Answers must be detailed (10 marks each).

Return strictly JSON:
[
  { "unit": "...", "question": "...", "answer": "..." }
]
`;

    // 6. Call Gemini with prompt + all PDFs
    const result = await geminiModel.generateContent([
      { text: prompt },
      ...theoryParts,
      ...questionParts,
    ]);

    const responseText = result.response.text();

    // 7. Store in MongoDB
    await Answer.create({
      userId: user.id,
      content: responseText,
    });

    // 8. Return response
    return NextResponse.json({ data: responseText });

  } catch (error) {
    console.error("Gemini PDF Processing Error:", error);
    return NextResponse.json(
      { error: "Failed to process PDFs" },
      { status: 500 }
    );
  }
}
