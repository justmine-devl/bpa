import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { auth } from "@/auth";
import { z } from "zod";

const interactionSchema = z.object({
  contactId: z.string(),
  note: z.string().min(1, "Interaction note is required"),
});

export async function POST(req: Request) {
  const session = await auth();
  if (!session?.user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  try {
    const body = await req.json();
    const validatedData = interactionSchema.parse(body);

    const interaction = await prisma.contactInteraction.create({
      data: {
        userId: (session.user as any).id,
        contactId: validatedData.contactId,
        note: validatedData.note,
      },
    });

    return NextResponse.json(interaction, { status: 201 });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 400 });
  }
}