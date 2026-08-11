import { NextRequest, NextResponse } from "next/server";
import { addWish, getWishes } from "@/lib/wishesStore";

export const dynamic = "force-dynamic";

const NAME_MAX = 60;
const MESSAGE_MAX = 500;

export async function GET() {
  try {
    const wishes = await getWishes();
    return NextResponse.json({ wishes });
  } catch (error) {
    console.error("Failed to load wishes", error);
    return NextResponse.json(
      { error: "Could not load wishes right now." },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  const name = typeof (body as any)?.name === "string" ? (body as any).name.trim() : "";
  const message =
    typeof (body as any)?.message === "string" ? (body as any).message.trim() : "";

  if (!name || !message) {
    return NextResponse.json(
      { error: "Please share your name and a wish for the couple." },
      { status: 400 }
    );
  }

  if (name.length > NAME_MAX) {
    return NextResponse.json(
      { error: `Name must be under ${NAME_MAX} characters.` },
      { status: 400 }
    );
  }

  if (message.length > MESSAGE_MAX) {
    return NextResponse.json(
      { error: `Wish must be under ${MESSAGE_MAX} characters.` },
      { status: 400 }
    );
  }

  try {
    const wish = await addWish({ name, message });
    return NextResponse.json({ wish }, { status: 201 });
  } catch (error) {
    console.error("Failed to save wish", error);
    return NextResponse.json(
      { error: "Could not save your wish right now. Please try again." },
      { status: 500 }
    );
  }
}
