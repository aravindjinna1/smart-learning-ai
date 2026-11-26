import { NextRequest, NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { getJwtSecret, getUserStore } from "@/app/lib/mockAuthStore";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const Email = String(body?.Email ?? "").trim().toLowerCase();
    const Password = String(body?.Password ?? "");

    if (!Email || !Password) {
      return NextResponse.json(
        { message: "Email and Password are required" },
        { status: 400 }
      );
    }

    const users = getUserStore();
    const user = users.get(Email);
    if (!user) {
      return NextResponse.json(
        { message: "Invalid credentials" },
        { status: 401 }
      );
    }

    const isMatch = await bcrypt.compare(Password, user.Password);
    if (!isMatch) {
      return NextResponse.json(
        { message: "Invalid credentials" },
        { status: 401 }
      );
    }

    const token = jwt.sign({ userId: user.id }, getJwtSecret(), {
      expiresIn: "4h",
    });

    return NextResponse.json(
      {
        message: "Signin successful",
        userId: user.id,
        token,
      },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      { message: "Internal server error" },
      { status: 500 }
    );
  }
}
