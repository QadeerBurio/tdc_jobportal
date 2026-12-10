// Which store to show on a phone: Android → Google Play, iPhone / iPad → the App Store, anything else → both + a QR code
export function platformOf(ua = typeof navigator !== "undefined" ? navigator.userAgent : "") {
  const s = String(ua || "");
  if (/android/i.test(s)) return "android";
  if (/iphone|ipad|ipod/i.test(s) || (/macintosh/i.test(s) && typeof navigator !== "undefined" && navigator.maxTouchPoints > 1)) return "ios";
  return "desktop";
}
