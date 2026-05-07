import { NextResponse, type NextRequest } from "next/server";

export function middleware(request: NextRequest) {
  const host = request.headers.get("host") ?? "";

  if (host.toLowerCase().startsWith("www.")) {
    const targetHost = host.slice(4);
    const url = new URL(request.nextUrl.toString());
    url.host = targetHost;
    url.hostname = targetHost;
    url.protocol = "https:";
    url.port = "";

    return NextResponse.redirect(url, 301);
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico).*)"
  ]
};
