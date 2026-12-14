export const formatWithLeadingZero = (value: number): string =>
  String(value).padStart(2, "0");
