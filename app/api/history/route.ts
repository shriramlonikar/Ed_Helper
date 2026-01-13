import { NextResponse } from "next/server";
import { getUserFromToken } from "@/lib/getUserFromToken";
import { connectDB } from "@/lib/mongodb";
import Answer from "@/models/Answer";

export async function GET() {
  try {
    const user = await getUserFromToken();
    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    await connectDB();

    const answers = await Answer.find({ userId: user.id })
      .sort({ createdAt: -1 });

    return NextResponse.json({ answers });

  } catch (error) {
    console.error("History Fetch Error:", error);
    return NextResponse.json(
      { error: "Failed to fetch history" },
      { status: 500 }
    );
  }
}

// DELETE → Clear history
export async function DELETE() {
  try {
    const user = await getUserFromToken();
    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    await connectDB();

    await Answer.deleteMany({ userId: user.id });

    return NextResponse.json({ message: "History deleted successfully" });

  } catch (error) {
    return NextResponse.json({ error: "Failed to delete history" }, { status: 500 });
  }
}
