import { NextRequest, NextResponse } from "next/server";
import { cookies } from "next/headers";

export async function POST(req: NextRequest) {
  const { role, password } = await req.json();

  const ownerPass = process.env.OWNER_PASSWORD;
  const teamPass = process.env.TEAM_PASSWORD;

  let valid = false;
  if (role === "owner" && password === ownerPass) valid = true;
  if (role === "team" && password === teamPass) valid = true;

  if (!valid) {
    return NextResponse.json({ success: false, message: "❌ كلمة السر غلط" });
  }

  const cookieStore = cookies();
  cookieStore.set("user_role", role, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    maxAge: 60 * 60 * 24 * 7, // 7 days
    path: "/",
  });

  return NextResponse.json({ success: true });
}
