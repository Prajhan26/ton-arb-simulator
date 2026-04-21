import { NextResponse } from "next/server";

export function GET(request: Request) {
  const origin = new URL(request.url).origin;

  return NextResponse.json({
    url: origin,
    name: "TON Arb Simulator",
    iconUrl: `${origin}/ton-icon.svg`,
  });
}
