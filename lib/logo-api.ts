import type { LogoSource } from "./types";

export type AccountLogo = {
  src: string;
  fileName: string;
  source: LogoSource;
};

/**
 * Fetch the account / org logo after auth.
 * Stub: returns null so the user uploads. Swap for a real API later.
 *
 * Example future shape:
 *   GET /api/account/logo → { url, fileName }
 */
export async function fetchAccountLogo(): Promise<AccountLogo | null> {
  // TODO: backend — fetch org logo after OTP
  // const res = await fetch("/api/account/logo");
  // if (!res.ok) return null;
  // const data = await res.json();
  // return { src: data.url, fileName: data.fileName, source: "api" };
  return null;
}
