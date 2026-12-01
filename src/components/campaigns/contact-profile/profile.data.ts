/**
 * Profile details for the one contact the All contacts listing can open
 * (Jatin M), transcribed from the "Profile details" Figma frames.
 */

export const PROFILE = {
  /** Primary key of the listing row that opens this profile (masked there). */
  rowId: "jXXXXXX@gmail.com",
  /** Profile number used in the profile's URL. */
  number: "14736873",
  name: "Jatin M",
  initials: "JM",
  customerId: "NC - 6420105",
  summary: [
    ["Email", "jatin.m@gmail.com"],
    ["Phone", "+91 - 9167057021"],
    ["City", "Mumbai, India"],
    ["Last engagement on", "Jan 21, 2026 04:00 PM (App push)"],
    ["Last purchase on", "Jan 13, 2026 03:27 PM"],
  ],
  insights: [
    { label: "Predicted CLTV", value: "$7,800" },
    { label: "CLTV", value: "$5,200", trend: "18.3%" },
    { label: "Total spend", value: "$3,890" },
    { label: "Average order value", value: "$162" },
  ],
  affinities: ["Gifting", "Celebration"],
  traits: ["Occasional", "Convenience-seeking", "Last-minute", "Festive", "Shopaholic", "Explorer"],
  persona: ["Festive shoppers"],
  propensities: [
    { label: "Likely to uninstall in 14 days", level: "Low", fill: 0.18, color: "#FFA26B", face: "😊" },
    { label: "Likely to purchase in 14 days", level: "Low", fill: 0.14, color: "#F05C5C", face: "🙁" },
    { label: "Likely to abandon cart in 14 days", level: "Medium", fill: 0.5, color: "#FFCF5C", face: "😐" },
    { label: "Likely to add to cart in 7 days", level: "High", fill: 0.85, color: "#00C48C", face: "😊" },
  ],
} as const;

const SPARX = "Bought Sparx Navy Blue SM-2322 Shoes. Delivered to the Mumbai address on file.";
const UPGRADE = "Upgraded subscription from Monthly to Annual. Registration updated to Premium, which is charged annually.";

export const ACTIVITIES = [
  { title: "Subscription Payment - Flipkart", detail: SPARX, time: "04:21:33 pm" },
  { title: "Subscription Payment - Grammarly", detail: UPGRADE, time: "04:21:33 pm" },
  { title: "Subscription Payment - Flipkart", detail: SPARX, time: "04:21:33 pm" },
  { title: "Subscription Payment - Grammarly", detail: UPGRADE, time: "04:21:33 pm" },
  { title: "Subscription Payment - Flipkart", detail: SPARX, time: "04:21:33 pm" },
];

/** Revealed by "View more" on the Engagement timeline. */
export const OLDER_ACTIVITIES = [
  { title: "Payment - Amazon", detail: "Bought Gizga Reversible 15.6-inch Laptop Sleeve.", time: "11:02:10 am" },
  { title: "Return - Amazon", detail: "Returned The Prophet, hardbound gilded edition.", time: "09:45:52 am" },
];

export type Reach = "yes" | "no" | "unknown";

export const REACHABILITY: { channel: string; reach: Reach; preferred?: boolean }[] = [
  { channel: "App push", reach: "yes", preferred: true },
  { channel: "Email", reach: "yes" },
  { channel: "In-app", reach: "yes" },
  { channel: "SMS", reach: "no" },
  { channel: "Web push", reach: "unknown" },
  { channel: "WhatsApp", reach: "unknown" },
  { channel: "RCS", reach: "unknown" },
];

/** Activity heatmap, one string per day: L low, M medium, A rising, H high. */
export const HEATMAP: [string, string][] = [
  ["Sun", "HHHHLLLLLLLMMMLLLHH"],
  ["Mon", "LLLLLLLMMHHHMMMALLL"],
  ["Tue", "LLLLLLLMMHHHMMMALLL"],
  ["Wed", "HHLLLLLHHLLLMHMHLLH"],
  ["Thu", "LLLLLLLMMLLLHMMMLLL"],
  ["Fri", "LLLLLLLLLHHLLMMLLLL"],
  ["Sat", "MHHLLLLLLMMMLHHHLLH"],
];

export const CAMPAIGN_CLICKS = [
  { name: "Weekly cake release", clicks: 2.3 },
  { name: "New arrivals alert", clicks: 3.7 },
  { name: "Weekend sale", clicks: 5.5 },
  { name: "The sweet tooth campaign", clicks: 7.2 },
  { name: "What do customers say?", clicks: 8.6 },
  { name: "VIP exclusive offer", clicks: 9.2 },
  { name: "Holiday specials", clicks: 10 },
];

export const PERSONAL: [string, string][] = [
  ["First name", "Jatin"],
  ["Last name", "M"],
  ["Gender", "Male"],
  ["Date of birth", "June 15, 1992"],
  ["Age", "32"],
];
export const CONTACT: [string, string][] = [
  ["Email", "jatin.m@gmail.com"],
  ["Phone", "+91-9167057021"],
  ["Alternate email", "jatin.work@company.com"],
];
export const LOCATION: [string, string][] = [
  ["City", "Mumbai"],
  ["State", "Maharashtra"],
  ["Country", "India"],
  ["Postal code", "400701"],
];
export const CUSTOM: [string, string][] = [
  ["Membership tier", "Gold"],
  ["Loyalty points", "4250"],
  ["Preferred size", "M"],
  ["Shoe size", "8"],
  ["Fit preference", "Regular"],
];

/** Only the iOS device is in the design; Android and Web have nothing yet. */
export const TECHNOGRAPHICS: Record<"iOS" | "Android" | "Web", [string, string][]> = {
  iOS: [
    ["GUID", "abasqwerwweqcnnss"],
    ["Platform", "iOS app"],
    ["Device", "Apple"],
    ["Make", "iPhone 15 Pro"],
    ["Model", "iOS 17.2.1"],
    ["App version", "10.2.1"],
    ["SDK version", "10.2.1"],
    ["Last app open", "2 hours ago"],
    ["Push token", "dtVKk9qRT3-TLRwVA071Pr:APA91bHbfZbKkRp-slBx3vV7nbe9CJR5019MK1SqJgPaz5nl9OGMAcI6bLplOHjRtUSLaX15qZADzTF8HC8BKHqdUybIQ"],
  ],
  Android: [],
  Web: [],
};

export const SEGMENTS = ["High value customers", "VIP members", "Athletic wear enthusiasts", "Email engaged", "Mobile app users"];
export const JOURNEYS = ["Festive shoppers sale"];
export const MESSAGES: { name: string; channel: "email" | "push" }[] = [
  { name: "Weekly Deals Newsletter", channel: "email" },
  { name: "Flash Sale Alert", channel: "push" },
  { name: "Limited time offer", channel: "push" },
];

export type MessageEvent = {
  channel: string;
  event: string;
  time: string;
  campaign: string;
  source: "Campaign" | "Journey";
  message: string;
  destination: string;
};

const message = (
  channel: string,
  event: string,
  time: string,
  campaign: string,
  sent: string,
  destination: string,
  source: MessageEvent["source"] = "Campaign"
): MessageEvent => ({
  channel,
  event,
  time,
  campaign,
  source,
  message: sent,
  destination,
});

export const MESSAGE_HISTORY: MessageEvent[] = [
  message("App push", "Clicked", "Jan 21, 2026 04:00 PM", "Weekend sale", "Variant A", "iPhone 15 Pro"),
  message("App push", "Sent", "Jan 21, 2026 12:00 PM", "Weekend sale", "Variant A", "iPhone 15 Pro"),
  message("Email", "Opened", "Jan 15, 2026 02:12 PM", "New arrivals alert", "Variant B", "jatin.m@gmail.com"),
  message("Email", "Delivered", "Jan 15, 2026 02:00 PM", "New arrivals alert", "Variant B", "jatin.m@gmail.com"),
  message("In-app", "Viewed", "Jan 09, 2026 07:45 PM", "Festive shoppers sale", "Step 2", "iPhone 15 Pro", "Journey"),
];
