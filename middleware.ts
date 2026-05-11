import { NextResponse, type NextRequest } from "next/server";

export function middleware(request: NextRequest) {
  const host = request.headers.get("host") ?? "";
  // Prefer the forwarded proto (set by Vercel/nginx) over request.nextUrl.protocol
  const forwardedProto = request.headers.get("x-forwarded-proto");
  const isHttp = forwardedProto ? forwardedProto === "http" : request.nextUrl.protocol === "http:";
  const isWww = host.toLowerCase().startsWith("www.");

  if (isWww || isHttp) {
    const cleanHost = isWww ? host.slice(4) : host;
    const url = new URL(request.nextUrl.toString());
    url.host = cleanHost;
    url.hostname = cleanHost;
    url.protocol = "https:";
    url.port = "";
    return NextResponse.redirect(url, 301);
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|api).*)"
  ]
};
