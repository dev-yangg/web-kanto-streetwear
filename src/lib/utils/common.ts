import { Address } from "../../types/common";

export const formatWithLeadingZero = (value: number): string =>
  String(value).padStart(2, "0");

export const getGoogleMapLinks = ({
  lat,
  lng,
}: Pick<Address, "lat" | "lng">) => ({
  mapHref: `https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}`,
  mapEmbedSrc: `https://maps.google.com/maps?q=${lat},${lng}&output=embed`,
});
