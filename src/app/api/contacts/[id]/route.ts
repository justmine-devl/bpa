import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { auth } from "@/auth";
import { z } from "zod";

const updateContactSchema = z.object({
  name: z.string().optional(),
  avatar: z.string().optional(),
  relationship: z.string().optional(),
  birthday: z.string().optional(),
  notes: z.string().optional(),
});

export async function PATCH(req: Request, { params }: { params: { id: string } }) {
  const session = await auth();
  if (!session?.user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  try {
    const { id } = params;
    const body = await req.json();
    const validatedData = updateContactSchema.parse(body);

    const contact = await prisma.contact.update({
      where: { id },
      data: {
        ...validatedData,
        birthday: validatedData.birthday ? new Date(validatedData.birthday) : undefined,
      },
    });

    return NextResponse.json(contact);
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 400 });
  }
}

export async function DELETE(req: Request, { params }: { params: { id: string } }) {
  const session = await auth();
  if (!session?.user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  try {
    const { id } = params;
    await prisma.contact.delete({
      where: { id },
    });
    return NextResponse.json({ message: "Contact deleted successfully" });
  } catch (error) {
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}