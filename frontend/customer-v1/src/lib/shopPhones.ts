// Shop phone numbers, shown mobile first. The env values override the defaults.

/** "0410 118 881" or "+61 410 118 881" -> "tel:+61410118881" */
const toTelHref = (display: string): string => {
  const digits = display.replace(/\D/g, "");
  return `tel:+${digits.startsWith("61") ? digits : `61${digits.replace(/^0/, "")}`}`;
};

const mobile = process.env.NEXT_PUBLIC_SHOP_PHONE_MOBILE || "0410 118 881";
const landline = process.env.NEXT_PUBLIC_SHOP_PHONE_LANDLINE || "(03) 5977 6911";

export const SHOP_PHONES = [
  { label: "Mobile", display: mobile, href: toTelHref(mobile) },
  { label: "Landline", display: landline, href: toTelHref(landline) },
] as const;

/** The number for any single "Call" button. */
export const PRIMARY_PHONE = SHOP_PHONES[0];
