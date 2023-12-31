import createMiddleware from "next-intl/middleware";

// export default createMiddleware({
//   // A list of all locales that are supported
//   locales: ["de", "en"],

//   // Used when no locale matches
//   defaultLocale: "de",
// });

// export const config = {
//   // Match only internationalized pathnames
//   matcher: ["/", "/(de|en)/:path*"],
// };

import { locales, pathnames, localePrefix } from "./navigation";

export default createMiddleware({
  defaultLocale: "de",
  localePrefix,
  pathnames,
  locales,
});

export const config = {
  // Skip all paths that should not be internationalized
  matcher: ["/((?!_next|.*\\..*).*)"],
};
