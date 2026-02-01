import { NextRequest, NextResponse } from "next/server";

const roleByPrefix: Array<{ prefix: string; role: "user" | "admin" }> = [
  { prefix: "/portal", role: "user" },
  { prefix: "/admin", role: "admin" }
];

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  const match = roleByPrefix.find((entry) => pathname.startsWith(entry.prefix));
  if (!match) {
    return NextResponse.next();
  }

  const role = request.cookies.get("role")?.value;
  if (role !== match.role) {
    const url = request.nextUrl.clone();
    url.pathname = "/login";
    return NextResponse.redirect(url);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/portal/:path*", "/admin/:path*"]
};
