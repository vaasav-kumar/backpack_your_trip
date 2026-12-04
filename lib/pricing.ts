/** Starting plan fee — India vs rest of world, matched to the 3D pricing paper. */
export const PLAN_FEE_INR = "₹4,999";
export const PLAN_FEE_USD = "$65";
export const PLAN_FEE_INR_PLAIN = "4,999 INR";
export const PLAN_FEE_USD_PLAIN = "65 USD";

export function isIndiaViewer(): boolean {
  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || "";
    if (tz === "Asia/Kolkata" || tz === "Asia/Calcutta") return true;
    const langs =
      typeof navigator !== "undefined"
        ? navigator.languages || [navigator.language]
        : [];
    return langs.some(
      (l) => typeof l === "string" && (/-IN$/i.test(l) || /^hi\b/i.test(l)),
    );
  } catch {
    return true;
  }
}

/** Display label with currency symbol (₹4,999 / $65). */
export function getPlanFeeLabel(): string {
  return isIndiaViewer() ? PLAN_FEE_INR : PLAN_FEE_USD;
}

/** Plain label used on the 3D canvas (4,999 INR / 65 USD). */
export function getPlanFeePlainLabel(): string {
  return isIndiaViewer() ? PLAN_FEE_INR_PLAIN : PLAN_FEE_USD_PLAIN;
}
