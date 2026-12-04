import createMiddleware from "next-intl/middleware";
import { routing } from "./navigation";

// Next.js 16: "proxy" replaces "middleware".
export default createMiddleware(routing);

export const config = {
  // Skip all paths that should not be internationalized
  matcher: ["/((?!_next|.*\\..*).*)"],
};
