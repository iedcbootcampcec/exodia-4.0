export const ambassadorCodeMaxLength = 32;
export const ambassadorCodePattern = /^[A-Z][A-Z0-9]{0,29}27$/;

export function normalizeAmbassadorCode(code: string) {
  return code.trim().toUpperCase();
}
