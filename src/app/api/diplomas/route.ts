import { NextRequest, NextResponse } from "next/server";
import { getDiplomas } from "@/features/diplomas/api/getDiplomas";

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;

  const page = Number(searchParams.get("page") ?? 1);
  const limit = Number(searchParams.get("limit") ?? 6);

  if (
    !Number.isInteger(page) ||
    page < 1 ||
    !Number.isInteger(limit) ||
    limit < 1 ||
    limit > 100
  ) {
    return NextResponse.json(
      { ok: false, message: "Invalid pagination parameters." },
      { status: 400 },
    );
  }

  const result = await getDiplomas({ page, limit });

  return NextResponse.json(result, {
    status: result.ok ? 200 : 500,
  });
}
