import { NextRequest, NextResponse } from "next/server";
import crypto from "crypto";
import bcrypt from "bcryptjs";
import { getUserStore } from "@/app/lib/mockAuthStore";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const token = String(body?.token ?? "");
    const email = String(body?.email ?? "").trim().toLowerCase();
    const password = String(body?.password ?? "");

    if (!token || !email || !password) {
      return NextResponse.json(
        { message: "Token, email, and password are required." },
        { status: 400 }
      );
    }

    const hashedToken = crypto.createHash("sha256").update(token).digest("hex");
    const users = getUserStore();
    const user = users.get(email);

    if (
      !user ||
      user.resetToken !== hashedToken ||
      !user.resetTokenExpiry ||
      user.resetTokenExpiry <= Date.now()
    ) {
      return NextResponse.json(
        { message: "Reset link is invalid or expired." },
        { status: 400 }
      );
    }

    user.Password = await bcrypt.hash(password, 10);
    user.resetToken = undefined;
    user.resetTokenExpiry = undefined;
    users.set(email, user);

    return NextResponse.json({
      message: "Password reset successful. You can now log in.",
    });
  } catch (err) {
    console.error("Reset password error:", err);
    return NextResponse.json({ message: "Server error" }, { status: 500 });
  }
}
