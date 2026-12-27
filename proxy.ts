import { auth } from "@/lib/auth/server";

export default auth.middleware({
  loginUrl: "/login",
  publicRoutes: [
    "/",
    "/login",
    "/signup",
    "/forgot-password",
    "/how-it-works",
    "/features",
    "/for-saylani",
    "/for-cities",
    "/request-demo",
  ],
});

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|icon.svg).*)"],
};
