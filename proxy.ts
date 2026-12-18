import { NextResponse, type NextRequest } from "next/server";
import { isAmbassadorOnly } from "@/app/lib/launch-mode";
import { siteConfig } from "@/app/lib/site-config";

export async function proxy(request: NextRequest) {
  if (request.nextUrl.pathname === "/register") {
    return NextResponse.redirect(siteConfig.registrationUrl, {
      status: 303,
      headers: { "Cache-Control": "private, no-store" },
    });
  }

  if (!(await isAmbassadorOnly())) return NextResponse.next();

  const destination = request.nextUrl.clone();
  destination.pathname = "/campus-ambassadors";
  const response = NextResponse.redirect(destination, 307);
  response.headers.set("Cache-Control", "private, no-store");
  return response;
}

export const config = { matcher: ["/", "/register", "/ticket"] };
