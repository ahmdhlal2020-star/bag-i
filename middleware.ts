import { createServerClient } from "@supabase/ssr";
import { type NextRequest, NextResponse } from "next/server";

export async function middleware(request: NextRequest) {
  let supabaseResponse = NextResponse.next({ request });

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() { return request.cookies.getAll(); },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value }) => request.cookies.set(name, value));
          supabaseResponse = NextResponse.next({ request });
          cookiesToSet.forEach(({ name, value, options }) =>
            supabaseResponse.cookies.set(name, value, options)
          );
        },
      },
    }
  );

  await supabase.auth.getUser();

  const { pathname } = request.nextUrl;

  // Protect owner routes
  if (pathname.startsWith("/owner")) {
    const role = request.cookies.get("user_role")?.value;
    if (role !== "owner") {
      return NextResponse.redirect(new URL("/login", request.url));
    }
  }

  // Protect team routes
  if (pathname.startsWith("/team")) {
    const role = request.cookies.get("user_role")?.value;
    if (role !== "owner" && role !== "team") {
      return NextResponse.redirect(new URL("/login", request.url));
    }
  }

  return supabaseResponse;
}

export const config = {
  matcher: ["/owner/:path*", "/team/:path*"],
};
