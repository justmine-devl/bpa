import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { z } from "zod";

const parseSchema = z.object({
  text: z.string().min(1, "Please enter a transaction description"),
});

export async function POST(req: Request) {
  const session = await auth();
  if (!session?.user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  try {
    const body = await req.json();
    const { text } = parseSchema.parse(body);

    // We will integrate the actual Claude API call here.
    // For now, we implement a sophisticated mock that simulates Claude's behavior
    // to keep the app functional until the API key is provided.
    
    const mockClaudeParse = (input: string) => {
      const lowerInput = input.toLowerCase();
      let type = "expense";
      let category = "General";
      let amount = 0;
      let note = input;

      if (lowerInput.includes("income") || lowerInput.includes("salary") || lowerInput.includes("received")) {
        type = "income";
      }

      // Simple regex for numbers
      const numberMatch = lowerInput.match(/\d+/g);
      if (numberMatch) {
        amount = parseInt(numberMatch.join(""), 10);
      }

      if (lowerInput.includes("food") || lowerInput.includes("ate") || lowerInput.includes("restaurant")) {
        category = "Food";
      } else if (lowerInput.includes("transport") || lowerInput.includes("uber") || lowerInput.includes("grab")) {
        category = "Transport";
      } else if (lowerInput.includes("shopping") || lowerInput.includes("buy")) {
        category = "Shopping";
      } else if (lowerInput.includes("rent") || lowerInput.includes("bill")) {
        category = "Bills";
      }

      return { amount, category, type, note };
    };

    const result = mockClaudeParse(text);
    return NextResponse.json(result);
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 400 });
  }
}