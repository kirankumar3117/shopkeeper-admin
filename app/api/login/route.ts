import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const { email, password } = await req.json();

  if (email === "admin@gmail.com" && password === "123456") {
    const response = NextResponse.json({ success: true });

    // Set cookie
    response.cookies.set("auth-token", "admin-token", {
      httpOnly: true,
      path: "/",
    });

    return response;
  }

  return NextResponse.json({ success: false });
}