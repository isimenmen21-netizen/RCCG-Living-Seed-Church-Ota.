export type GivingIconName =
  | "tithes"
  | "offerings"
  | "donations"
  | "special"
  | "missions";

export type GivingCategory = {
  name: string;
  description: string;
  icon: GivingIconName;
};

export const givingCategories: GivingCategory[] = [
  {
    name: "Tithes",
    description:
      "Honouring God with the first tenth of what He has given us, in gratitude and obedience.",
    icon: "tithes",
  },
  {
    name: "Offerings",
    description:
      "Freewill gifts of worship that support the day-to-day ministry of the church.",
    icon: "offerings",
  },
  {
    name: "Donations",
    description:
      "Generous contributions towards the needs of the church and its work in Ota and beyond.",
    icon: "donations",
  },
  {
    name: "Special Contributions",
    description:
      "Gifts towards specific approved church projects, programmes and needs as they arise.",
    icon: "special",
  },
  {
    name: "Missions & Outreach",
    description:
      "Supporting evangelism, church planting and practical outreach that carries the gospel further.",
    icon: "missions",
  },
];

export type GivingChannel = {
  label: string;
  value: string;
};

/**
 * Verified giving information.
 *
 * Do not publish bank or payment details until they have been confirmed by the
 * church. While these fields are empty, the Giving page shows a clear notice
 * instead of account numbers. Once filled, the "Copy" buttons appear
 * automatically.
 *
 * Example:
 * bankName: "Example Bank",
 * accountName: "RCCG Living Seed Church",
 * accountNumber: "0123456789",
 * otherChannels: [{ label: "Approved payment link", value: "https://..." }],
 */
export const givingDetails = {
  bankName: "",
  accountName: "",
  accountNumber: "",
  otherChannels: [] as GivingChannel[],
};

export function hasGivingDetails(): boolean {
  return Boolean(
    givingDetails.bankName.trim() &&
      givingDetails.accountName.trim() &&
      givingDetails.accountNumber.trim(),
  ) || givingDetails.otherChannels.some((channel) => channel.value.trim());
}

export const givingScripture = {
  text: "Each of you should give what you have decided in your heart to give, not reluctantly or under compulsion, for God loves a cheerful giver.",
  reference: "2 Corinthians 9:7 (NIV)",
};
