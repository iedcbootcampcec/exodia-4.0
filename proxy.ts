import { NextResponse, type NextRequest } from "next/server";
import { isAmbassadorOnly } from "@/app/lib/launch-mode";

export async function proxy(request: NextRequest) {
  if (!(await isAmbassadorOnly())) return NextResponse.next();

  const destination = request.nextUrl.clone();
  destination.pathname = "/campus-ambassadors";
  const response = NextResponse.redirect(destination, 307);
  response.headers.set("Cache-Control", "private, no-store");
  return response;
}

export const config = { matcher: ["/", "/register", "/ticket"] };
