/**
 * 1-Tap Mobile WhatsApp Pitch Formatter
 * -------------------------------------
 * Formats clean, consistent product specs into a WhatsApp share URL so field
 * sales reps can pitch inventory directly from a phone or iPad in one tap.
 */

export interface PitchUnit {
  sku: string;
  title: string;
  dimensionsCm?: string;
  conditionNote?: string;
  priceDisplay?: string;
  publicUrl: string;
}

export function buildWhatsAppPitchText(unit: PitchUnit): string {
  const lines = [
    `*${unit.title}*`,
    `SKU: ${unit.sku}`,
  ];
  if (unit.dimensionsCm) lines.push(`Dimensions: ${unit.dimensionsCm}`);
  if (unit.conditionNote) lines.push(`Condition: ${unit.conditionNote}`);
  if (unit.priceDisplay) lines.push(`Price: ${unit.priceDisplay}`);
  lines.push(`Details & photos: ${unit.publicUrl}`);
  return lines.join("\n");
}

export function buildWhatsAppShareUrl(unit: PitchUnit, phoneE164?: string): string {
  const text = encodeURIComponent(buildWhatsAppPitchText(unit));
  return phoneE164 ? `https://wa.me/${phoneE164}?text=${text}` : `https://wa.me/?text=${text}`;
}
