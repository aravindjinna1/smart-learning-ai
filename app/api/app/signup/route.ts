import { NextRequest, NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { generateUserId, getUserStore } from "@/app/lib/mockAuthStore";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const FullName = String(body?.FullName ?? "").trim();
    const Email = String(body?.Email ?? "").trim().toLowerCase();
    const Password = String(body?.Password ?? "");

    if (!FullName || !Email || !Password) {
      return NextResponse.json(
        { message: "All fields are required" },
        { status: 400 }
      );
    }

    const users = getUserStore();
    if (users.has(Email)) {
      return NextResponse.json(
        { message: "An account with this email already exists" },
        { status: 409 }
      );
    }

    const hashedPassword = await bcrypt.hash(Password, 10);
    const id = generateUserId();
    users.set(Email, {
      id,
      FullName,
      Email,
      Password: hashedPassword,
      createdAt: Date.now(),
    });

    return NextResponse.json(
      {
        message: "Signup successful",
        userId: id,
      },
      { status: 201 }
    );
  } catch (error) {
    const message = error instanceof Error ? error.message : "Signup failed";
    return NextResponse.json(
      { message: "Signup failed", error: message },
      { status: 500 }
    );
  }
}
