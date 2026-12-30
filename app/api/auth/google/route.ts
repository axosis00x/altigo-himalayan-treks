import { NextRequest, NextResponse } from "next/server";
import {
  createOauthNonce,
  createOauthState,
  getAppBaseUrl,
  getGoogleConfig,
  getGoogleRedirectUri,
  OAUTH_NONCE_COOKIE,
  OAUTH_STATE_MAX_AGE_SECONDS,
} from "@/lib/auth/google";
import { sanitizeNextPath } from "@/lib/auth/redirect";

export async function GET(request: NextRequest) {
  try {
    // Google always returns to the main address, so the cookie below has to be set there too.
    const baseUrl = new URL(getAppBaseUrl(request));
    if (baseUrl.hostname !== request.nextUrl.hostname) {
      return NextResponse.redirect(
        new URL(`${request.nextUrl.pathname}${request.nextUrl.search}`, baseUrl),
      );
    }

    const { clientId } = getGoogleConfig();
    const redirectUri = getGoogleRedirectUri(request);
    const nextPath = sanitizeNextPath(request.nextUrl.searchParams.get("next"), "/dashboard");
    const nonce = createOauthNonce();
    const state = createOauthState(nextPath, nonce);

    const googleAuthUrl = new URL("https://accounts.google.com/o/oauth2/v2/auth");
    googleAuthUrl.searchParams.set("client_id", clientId);
    googleAuthUrl.searchParams.set("redirect_uri", redirectUri);
    googleAuthUrl.searchParams.set("response_type", "code");
    googleAuthUrl.searchParams.set("scope", "openid email profile");
    googleAuthUrl.searchParams.set("state", state);
    googleAuthUrl.searchParams.set("prompt", "select_account");

    const response = NextResponse.redirect(googleAuthUrl);
    response.cookies.set(OAUTH_NONCE_COOKIE, nonce, {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      path: "/api/auth/google",
      maxAge: OAUTH_STATE_MAX_AGE_SECONDS,
    });
    return response;
  } catch {
    return NextResponse.redirect(new URL("/sign-in?error=google_not_configured", request.url));
  }
}
