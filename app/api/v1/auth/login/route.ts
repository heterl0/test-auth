import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";
import crypto from "node:crypto";

const DEMO_USERNAME = "test";
const DEMO_PASSWORD = "test123@";

const base64UrlEncode = (input: Buffer | string) =>
  Buffer.from(input)
    .toString("base64")
    .replace(/=/g, "")
    .replace(/\+/g, "-")
    .replace(/\//g, "_");

const signJwt = (payload: Record<string, unknown>) => {
  const secret = process.env.JWT_SECRET ?? "local-dev-secret";
  const headerSegment = base64UrlEncode(
    JSON.stringify({ alg: "HS256", typ: "JWT" })
  );
  const payloadSegment = base64UrlEncode(JSON.stringify(payload));
  const data = `${headerSegment}.${payloadSegment}`;

  const signature = crypto
    .createHmac("sha256", secret)
    .update(data)
    .digest("base64")
    .replace(/=/g, "")
    .replace(/\+/g, "-")
    .replace(/\//g, "_");

  return `${data}.${signature}`;
};

export async function POST(request: NextRequest) {
  const body = await request.json().catch(() => null);

  if (
    !body ||
    typeof body.username !== "string" ||
    typeof body.password !== "string"
  ) {
    return NextResponse.json(
      { error: "username and password are required" },
      { status: 400 }
    );
  }

  if (body.username !== DEMO_USERNAME || body.password !== DEMO_PASSWORD) {
    return NextResponse.json({ error: "invalid credentials" }, { status: 401 });
  }

  const token = signJwt({
    sub: body.username,
    role: "admin",
    iat: Math.floor(Date.now() / 1000),
    exp: Math.floor(Date.now() / 1000) + 60 * 60,
  });

  return NextResponse.json({ token });
}
