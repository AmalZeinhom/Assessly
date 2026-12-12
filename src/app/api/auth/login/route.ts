import { NextRequest, NextResponse } from "next/server";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    const response = await fetch(`${API_URL}/api/auth/login`, {
      method: "POST",
      headers: {
        "content-type": "application/json",
      },
      body: JSON.stringify(body),
      cache: "no-store",
    });

    const data = await response.json();

    if (!response.ok) {
      return NextResponse.json(
        { message: data.message ?? "Login Failed" },
        { status: response.status },
      );
    }

    const { user, token } = data.payload;
    const nextResponse = NextResponse.json({ user });

    nextResponse.cookies.set("accessToken", token, {
      httpOnly: true, //Prevent js from reading token
      secure: process.env.NODE_ENV === "production", //send cookie only over https in production
      sameSite: "lax", //reduce CSRF attacks
      path: "/", //cookie is accessible from all routes
      maxAge: 60 * 60 * 24 * 7, //cookie will expire after 7 days
    });

    return nextResponse;
  } catch (error) {
    console.error("Login Route Error:", error);
    return NextResponse.json(
      { message: "Something went wrong. Please try again." },
      { status: 500 },
    );
  }
}
