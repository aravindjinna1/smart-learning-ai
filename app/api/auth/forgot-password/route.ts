import { NextRequest, NextResponse } from "next/server";
import crypto from "crypto";
import { getUserStore } from "@/app/lib/mockAuthStore";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const email = String(body?.email ?? "").trim().toLowerCase();

    if (!email) {
      return NextResponse.json(
        { message: "Email is required." },
        { status: 400 }
      );
    }

    const users = getUserStore();
    const user = users.get(email);

    if (!user) {
      return NextResponse.json({
        message: "If the email exists, a reset link has been sent.",
      });
    }

    const token = crypto.randomBytes(32).toString("hex");
    user.resetToken = crypto.createHash("sha256").update(token).digest("hex");
    user.resetTokenExpiry = Date.now() + 15 * 60 * 1000;
    users.set(email, user);

    return NextResponse.json({
      message: "If the email exists, a reset link has been sent.",
    });
  } catch (err) {
    console.error("Forgot password error:", err);
    return NextResponse.json({ message: "Server error" }, { status: 500 });
  }
}
