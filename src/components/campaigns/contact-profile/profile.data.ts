/**
 * Profile details for the one contact the All contacts listing can open
 * (Jatin M), transcribed from the "Profile details" Figma frames.
 */

export type ProfileSummary = {
  rowId: string;
  number: string;
  name: string;
  initials: string;
  customerId: string;
  summary: [string, string][];
  insights: { label: string; value: string; trend?: string }[];
  affinities: string[];
  traits: string[];
  persona: string[];
  propensities: {
    label: string;
    level: string;
    fill: number;
    color: string;
    face: string;
  }[];
};

export const PROFILE: ProfileSummary = {
  /** Primary key of the listing row that opens this profile (masked there). */
  rowId: "jXXXXXX@gmail.com",
  /** Profile number used in the profile's URL. */
  number: "14736873",
  name: "Jatin M",
  initials: "JM",
  customerId: "NC - 6420105",
  summary: [
    ["Email (Primary key)", "jatin.m@gmail.com"],
    ["Phone", "+91 - 9167057021"],
    ["City", "Mumbai, India"],
    ["Date added", "02 December, 2026 01:26 via Activity"],
    ["Date modified", "02 December, 2026 01:26"],
  ],
  insights: [
    { label: "Predicted CLTV", value: "$7,800" },
    { label: "CLTV", value: "$5,200", trend: "18.3%" },
    { label: "Total spend", value: "$3,890" },
    { label: "Average order value", value: "$162" },
  ],
  affinities: ["Gifting", "Celebration"],
  traits: [
    "Occasional",
    "Convenience-seeking",
    "Last-minute",
    "Festive",
    "Shopaholic",
    "Explorer",
  ],
  persona: ["Festive shoppers"],
  propensities: [
    {
      label: "Likely to uninstall in 14 days",
      level: "Low",
      fill: 0.18,
      color: "#FFA26B",
      face: "😊",
    },
    {
      label: "Likely to purchase in 14 days",
      level: "Low",
      fill: 0.14,
      color: "#F05C5C",
      face: "🙁",
    },
    {
      label: "Likely to abandon cart in 14 days",
      level: "Medium",
      fill: 0.5,
      color: "#FFCF5C",
      face: "😐",
    },
    {
      label: "Likely to add to cart in 7 days",
      level: "High",
      fill: 0.85,
      color: "#00C48C",
      face: "😊",
    },
  ],
};

const SPARX =
  "Bought Sparx Navy Blue SM-2322 Shoes. Delivered to the Mumbai address on file.";
const UPGRADE =
  "Upgraded subscription from Monthly to Annual. Registration updated to Premium, which is charged annually.";

export const ACTIVITIES = [
  {
    title: "Subscription Payment - Flipkart",
    detail: SPARX,
    time: "04:21:33 pm",
  },
  {
    title: "Subscription Payment - Grammarly",
    detail: UPGRADE,
    time: "04:21:33 pm",
    anon: "43998c8a-ecd2-4fba-a5e3-295ebfcd305a",
  },
  {
    title: "Subscription Payment - Flipkart",
    detail: SPARX,
    time: "04:21:33 pm",
  },
  {
    title: "Subscription Payment - Grammarly",
    detail: UPGRADE,
    time: "04:21:33 pm",
  },
  {
    title: "Subscription Payment - Flipkart",
    detail: SPARX,
    time: "04:21:33 pm",
  },
];

/** Revealed by "View more" on the Engagement timeline. */
export const OLDER_ACTIVITIES = [
  {
    title: "Payment - Amazon",
    detail: "Bought Gizga Reversible 15.6-inch Laptop Sleeve.",
    time: "11:02:10 am",
  },
  {
    title: "Return - Amazon",
    detail: "Returned The Prophet, hardbound gilded edition.",
    time: "09:45:52 am",
  },
  {
    title: "Order placed - Myntra",
    detail: "Bought a Roadster slim-fit denim jacket, size M.",
    time: "08:10:27 pm",
  },
  {
    title: "Payment - Swiggy",
    detail: "Paid for a Weekend Treats gift hamper.",
    time: "02:36:48 pm",
  },
];

export type Reach = "yes" | "no" | "unknown";

export const REACHABILITY: {
  channel: string;
  reach: Reach;
  preferred?: boolean;
}[] = [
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

export const PERSONAL: [string, string][] = [
  ["First name", "Jatin"],
  ["Last name", "M"],
  ["Gender", "Male"],
  ["Date of birth", "June 15, 1992"],
  ["Age", "32"],
];
export const CONTACT: [string, string][] = [
  ["Email (Primary key)", "jatin.m@gmail.com"],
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
export const TECHNOGRAPHICS: Record<
  "iOS" | "Android" | "Web",
  [string, string][]
> = {
  iOS: [
    ["GUID", "abasqwerwweqcnnss"],
    ["Platform", "iOS app"],
    ["Device", "Apple"],
    ["Make", "iPhone 15 Pro"],
    ["Model", "iOS 17.2.1"],
    ["App version", "10.2.1"],
    ["SDK version", "10.2.1"],
    ["Last app open", "2 hours ago"],
    [
      "Push token",
      "dtVKk9qRT3-TLRwVA071Pr:APA91bHbfZbKkRp-slBx3vV7nbe9CJR5019MK1SqJgPaz5nl9OGMAcI6bLplOHjRtUSLaX15qZADzTF8HC8BKHqdUybIQ",
    ],
  ],
  Android: [],
  Web: [],
};

export const SEGMENTS = [
  "High value customers",
  "VIP members",
  "Athletic wear enthusiasts",
  "Email engaged",
  "Mobile app users",
];
export const JOURNEYS = ["Festive shoppers sale"];
/** Communication categories the contact has subscribed to. */
export const SUBSCRIBED_CATEGORIES = [
  "Product updates newsletter",
  "Weekly deals",
  "Order and shipping alerts",
  "Festive offers",
];
export const MESSAGES: { name: string; channel: "email" | "push" }[] = [
  { name: "Weekly Deals Newsletter", channel: "email" },
  { name: "Flash Sale Alert", channel: "push" },
  { name: "Limited time offer", channel: "push" },
];

export type MergedProfile = {
  id: string;
  firstSeen: string;
  source: string;
  mergedOn: string;
  events: number;
};

/** Anonymous profiles that were merged into this contact once it was identified. */
export const MERGED_PROFILES: MergedProfile[] = [
  {
    id: "43998c8a-ecd2-4fba-a5e3-295ebfcd305a",
    firstSeen: "Oct 02, 2026 11:20 AM",
    source: "Web · Chrome on Windows",
    mergedOn: "Nov 12, 2026 03:42 PM",
    events: 38,
  },
  {
    id: "7b1f3e52-9c04-4d6a-8e17-0f2a5c9d4b61",
    firstSeen: "Oct 19, 2026 08:05 PM",
    source: "iOS app · iPhone 15 Pro",
    mergedOn: "Nov 12, 2026 03:42 PM",
    events: 21,
  },
  {
    id: "e08d6a91-3b7c-42f5-b1a8-6d94c7e2f035",
    firstSeen: "Nov 03, 2026 01:12 PM",
    source: "Web · Safari on iPhone",
    mergedOn: "Nov 12, 2026 03:42 PM",
    events: 9,
  },
];

export type MessageEvent = {
  /** Set when the event happened on a profile that was later merged in. */
  anon?: string;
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
  source: MessageEvent["source"] = "Campaign",
  anon?: string,
): MessageEvent => ({
  anon,
  channel,
  event,
  time,
  campaign,
  source,
  message: sent,
  destination,
});

export const MESSAGE_HISTORY: MessageEvent[] = [
  message(
    "App push",
    "Clicked",
    "Jan 21, 2026 04:00 PM",
    "Weekend sale",
    "Variant A",
    "iPhone 15 Pro",
  ),
  message(
    "App push",
    "Sent",
    "Jan 21, 2026 12:00 PM",
    "Weekend sale",
    "Variant A",
    "iPhone 15 Pro",
  ),
  message(
    "Email",
    "Opened",
    "Jan 15, 2026 02:12 PM",
    "New arrivals alert",
    "Variant B",
    "jatin.m@gmail.com",
    "Campaign",
    "43998c8a-ecd2-4fba-a5e3-295ebfcd305a",
  ),
  message(
    "Email",
    "Delivered",
    "Jan 15, 2026 02:00 PM",
    "New arrivals alert",
    "Variant B",
    "jatin.m@gmail.com",
  ),
  message(
    "In-app",
    "Viewed",
    "Jan 09, 2026 07:45 PM",
    "Festive shoppers sale",
    "Step 2",
    "iPhone 15 Pro",
    "Journey",
    "7b1f3e52-9c04-4d6a-8e17-0f2a5c9d4b61",
  ),
  message(
    "In-app",
    "Delivered",
    "Jan 09, 2026 07:44 PM",
    "Festive shoppers sale",
    "Step 2",
    "iPhone 15 Pro",
    "Journey",
  ),
  message(
    "Email",
    "Clicked",
    "Jan 04, 2026 10:31 AM",
    "Year-end clearance",
    "Variant A",
    "jatin.m@gmail.com",
  ),
  message(
    "Email",
    "Opened",
    "Jan 04, 2026 10:20 AM",
    "Year-end clearance",
    "Variant A",
    "jatin.m@gmail.com",
  ),
  message(
    "App push",
    "Sent",
    "Dec 28, 2025 06:00 PM",
    "Cart reminder",
    "Variant B",
    "iPhone 15 Pro",
  ),
  message(
    "Email",
    "Delivered",
    "Dec 28, 2025 05:30 PM",
    "Cart reminder",
    "Variant B",
    "jatin.m@gmail.com",
  ),
];

type Technographics = Record<"iOS" | "Android" | "Web", [string, string][]>;
export type Device = {
  /** e.g. "Samsung, Galaxy S24 (Android 14)" */
  title: string;
  guid: string;
  added: string;
  /** Operating system, used for the strip icon. */
  os?: "android" | "ios" | "mac" | "windows";
};
type Activity = {
  title: string;
  detail: string;
  time: string;
  anon?: string;
  date?: string;
};

type ZenoTone = "red" | "amber" | "green";
/** A score in "What Zeno is basing this on", with signed factors (positive raises it). */
export type BasisScore = {
  label: string;
  subtitle: string;
  value: string;
  confidence: "High" | "Medium" | "Low";
  /** Shows the value in the warning colour. */
  alert?: boolean;
  /** Why, in a marketer's words. A `{ campaign }` part links to that campaign. */
  why: (string | { campaign: string })[];
};
/** What the Zeno intelligence tab shows for one contact, in every variation. */
export type ZenoInsights = {
  read: { summary: string; grounded: { text: string; source: string }[] };
  profileTiles: {
    label: string;
    value: string;
    note: string;
    tone?: ZenoTone;
  }[];
  /** Percent chance of convert, disengage, respond to an offer and renew. */
  behaviours: [number, number, number, number];
  behavioural: {
    time: string;
    channel: string;
    price: string;
    pattern: string;
  };
  action: { title: string; description: string; reasons: string[] };
  predictions: { value: number; tone: ZenoTone; badge?: string }[];
  /** Signed influence on churn: positive raises it, negative lowers it. */
  factors: { label: string; value: number }[];
  suggested: { title: string; description: string };
  peak: string;
  prefs: { channel: string; time: string; content: string; style: string };
  interests: string[];
  change: {
    title: string;
    detail: string;
    signal: string;
    tone: "amber" | "green";
  };
  next: { title: string; description: string };
  channel: { name: string; note: string };
  strategy: { title: string; text: string };
  drivers: string[];
  /** When set, the tab shows Variation 1 and an evidence-led Variation 2 only. */
  basis?: {
    scores: BasisScore[];
    affinities: { label: string; value: number }[];
    channels: { label: string; value: number }[];
    bestTimes: string[];
  };
};

/** Everything the profile overlay shows for one contact. */
export type ProfileData = {
  /** Adds a "Zeno intelligence" tab next to Overview. */
  zenoTab?: boolean;
  /** Shows purchases and messages as one Activity feed instead of Timeline + Message history. */
  combinedActivity?: boolean;
  /** Content of the Zeno intelligence tab. */
  zeno?: ZenoInsights;
  profile: ProfileSummary;
  activities: Activity[];
  olderActivities: Activity[];
  reachability: { channel: string; reach: Reach; preferred?: boolean }[];
  heatmap: [string, string][];
  personal: [string, string][];
  contact: [string, string][];
  location: [string, string][];
  custom: [string, string][];
  technographics: Technographics;
  /** When set, Technographics lists every device as a strip instead of one set of fields. */
  devices?: Record<"iOS" | "Android" | "Web", Device[]>;
  segments: string[];
  journeys: string[];
  subscribed: string[];
  mergedProfiles: MergedProfile[];
  messageHistory: MessageEvent[];
};

const JATIN: ProfileData = {
  profile: PROFILE,
  activities: ACTIVITIES,
  olderActivities: OLDER_ACTIVITIES,
  reachability: REACHABILITY,
  heatmap: HEATMAP,
  personal: PERSONAL,
  contact: CONTACT,
  location: LOCATION,
  custom: CUSTOM,
  technographics: TECHNOGRAPHICS,
  segments: SEGMENTS,
  journeys: JOURNEYS,
  subscribed: SUBSCRIBED_CATEGORIES,
  mergedProfiles: MERGED_PROFILES,
  messageHistory: MESSAGE_HISTORY,
};

const AARAV_PROFILE: ProfileSummary = {
  rowId: "aXXXXXXXXXXX@example.com",
  number: "14752064",
  name: "Aarav Sharma",
  initials: "AS",
  customerId: "NC - 7184562",
  summary: [
    ["Email (Primary key)", "aarav.sharma@example.com"],
    ["Phone", "+91 - 9820417365"],
    ["City", "Mumbai, India"],
    ["Date added", "02 November, 2026 10:14 via List upload"],
    ["Date modified", "28 November, 2026 18:42"],
  ],
  insights: [
    { label: "Predicted CLTV", value: "$4,200" },
    { label: "CLTV", value: "$2,950", trend: "9.6%" },
    { label: "Total spend", value: "$2,180" },
    { label: "Average order value", value: "$94" },
  ],
  affinities: ["Fitness", "Electronics"],
  traits: ["Frequent", "Deal-seeker", "Weekend shopper", "Loyal"],
  persona: ["Fitness enthusiasts"],
  propensities: [
    {
      label: "Likely to uninstall in 14 days",
      level: "Medium",
      fill: 0.45,
      color: "#FFCF5C",
      face: "😐",
    },
    {
      label: "Likely to purchase in 14 days",
      level: "High",
      fill: 0.82,
      color: "#00C48C",
      face: "😊",
    },
    {
      label: "Likely to abandon cart in 14 days",
      level: "Low",
      fill: 0.2,
      color: "#FFA26B",
      face: "😊",
    },
    {
      label: "Likely to add to cart in 7 days",
      level: "Medium",
      fill: 0.52,
      color: "#FFCF5C",
      face: "😐",
    },
  ],
};

const AARAV_ZENO: ZenoInsights = {
  read: {
    summary:
      "A deal-seeking fitness regular who buys often and clicks on weekend sale emails. Purchase intent is high and the uninstall risk is moderate. The best move is a limited-time offer on running gear, by email on a Friday evening.",
    grounded: [
      {
        text: "Clicked the Weekend sale email on Nov 26",
        source: "Email campaigns",
      },
      {
        text: "Recent orders: running shoes, headphones, gym bag",
        source: "Orders",
      },
      { text: "Most active on Friday, 6–9 PM", source: "Activity patterns" },
    ],
  },
  profileTiles: [
    {
      label: "Lifecycle stage",
      value: "Loyal",
      tone: "green",
      note: "Frequent buyer on the Silver tier",
    },
    {
      label: "Customer segment",
      value: "Deal seeker",
      note: "Responds to sales and offers",
    },
    {
      label: "Customer value",
      value: "High value",
      tone: "green",
      note: "Predicted CLTV $4,200 against $2,950 today",
    },
    {
      label: "Engagement level",
      value: "High",
      tone: "green",
      note: "Active on email, SMS and app push",
    },
  ],
  behaviours: [82, 45, 74, 68],
  behavioural: {
    time: "6 PM – 9 PM",
    channel: "Email",
    price: "High",
    pattern: "Weekend active",
  },
  action: {
    title: "Nudge with a weekend offer on fitness gear",
    description:
      "Aarav buys fitness gear often and responds to sales. Send a limited-time offer on running and training gear by email on Friday evening.",
    reasons: ["High purchase intent", "Email preference", "Deal seeker"],
  },
  predictions: [
    { value: 45, tone: "amber", badge: "Medium risk" },
    { value: 82, tone: "green", badge: "High likelihood" },
    { value: 68, tone: "amber" },
    { value: 74, tone: "green" },
  ],
  factors: [
    { label: "Returned a recent order", value: 0.21 },
    { label: "Web push is not reachable", value: 0.09 },
    { label: "Frequent orders across retailers", value: -0.31 },
    { label: "Active fitness subscriptions", value: -0.18 },
  ],
  suggested: {
    title: "Send a weekend fitness offer",
    description: "Reach Aarav on Friday evening, when he is most active.",
  },
  peak: "Friday, 6–9 PM",
  prefs: {
    channel: "Email",
    time: "6:00 PM",
    content: "Fitness gear",
    style: "Deal-led",
  },
  interests: [
    "Fitness",
    "Electronics",
    "Frequent",
    "Deal-seeker",
    "Weekend shopper",
    "Loyal",
  ],
  change: {
    title: "Strong email engagement",
    detail:
      "Opened and clicked the Weekend sale email within 20 minutes on Nov 26.",
    signal: "A good moment for a follow-up offer",
    tone: "green",
  },
  next: {
    title: "Send a weekend fitness offer",
    description:
      "Purchase likelihood is high at 82%. A time-limited offer on running and training gear can turn that into an order.",
  },
  channel: {
    name: "Email",
    note: "Preferred channel. He clicked the last Weekend sale email.",
  },
  strategy: {
    title: "Deal-led product offer",
    text: "Aarav responds to sales and buys fitness gear. Lead with a time-limited discount on running and training gear.",
  },
  drivers: [
    "High likelihood to purchase (82%)",
    "Clicked the last Weekend sale email",
    "Most active on Friday evenings",
  ],
};

const AARAV: ProfileData = {
  zenoTab: true,
  zeno: AARAV_ZENO,
  profile: AARAV_PROFILE,
  activities: [
    {
      title: "Order placed - Decathlon",
      detail:
        "Bought Kalenji Run Active running shoes. Delivered to the Mumbai address on file.",
      time: "06:12:08 pm",
    },
    {
      title: "Payment - Amazon",
      detail: "Bought boAt Rockerz 450 wireless headphones.",
      time: "01:40:55 pm",
    },
    {
      title: "Subscription Payment - Cult.fit",
      detail: "Renewed the Elite monthly membership.",
      time: "09:05:31 am",
    },
    {
      title: "Order placed - Flipkart",
      detail: "Bought a Decathlon 20 L gym duffel bag.",
      time: "08:47:19 am",
    },
    {
      title: "Payment - Swiggy",
      detail: "Paid for a high-protein meal plan, 7 days.",
      time: "07:22:03 am",
    },
  ],
  olderActivities: [
    {
      title: "Return - Myntra",
      detail: "Returned Nike Dri-FIT training t-shirt, size L.",
      time: "05:20:14 pm",
    },
    {
      title: "Order placed - Nykaa",
      detail: "Bought a MuscleBlaze whey protein sampler pack.",
      time: "03:12:40 pm",
    },
    {
      title: "Payment - Apple",
      detail: "Renewed the Fitness+ yearly subscription.",
      time: "11:58:26 am",
    },
  ],
  reachability: [
    { channel: "App push", reach: "yes" },
    { channel: "Email", reach: "yes", preferred: true },
    { channel: "In-app", reach: "unknown" },
    { channel: "SMS", reach: "yes" },
    { channel: "Web push", reach: "no" },
    { channel: "WhatsApp", reach: "yes" },
    { channel: "RCS", reach: "unknown" },
  ],
  heatmap: [
    ["Sun", "LLLLLLLLMMMHHHMMLLL"],
    ["Mon", "LLLLLLMMLLLLMMHHHLL"],
    ["Tue", "LLLLLLLMMLLLLMMHHAL"],
    ["Wed", "LLLLLLLMMHHMMLLLHHL"],
    ["Thu", "LLLLLLMMMLLLMMMHHLL"],
    ["Fri", "LLLLLLLLMMLLLHHHHAL"],
    ["Sat", "MMHHLLLLMMHHHMMMLLL"],
  ],
  personal: [
    ["First name", "Aarav"],
    ["Last name", "Sharma"],
    ["Gender", "Male"],
    ["Date of birth", "March 08, 1994"],
    ["Age", "32"],
  ],
  contact: [
    ["Email (Primary key)", "aarav.sharma@example.com"],
    ["Phone", "+91-9820417365"],
    ["Alternate email", "aarav.s@work-mail.in"],
  ],
  location: [
    ["City", "Mumbai"],
    ["State", "Maharashtra"],
    ["Country", "India"],
    ["Postal code", "400050"],
  ],
  custom: [
    ["Membership tier", "Silver"],
    ["Loyalty points", "1860"],
    ["Preferred size", "L"],
    ["Shoe size", "9"],
    ["Fit preference", "Athletic"],
  ],
  technographics: {
    iOS: [],
    Android: [
      ["GUID", "c41e0b7a-52d8-4f93-9a6e-18b3d7f20c45"],
      ["Platform", "Android app"],
      ["Device", "Samsung"],
      ["Make", "Galaxy S24"],
      ["Model", "Android 14"],
      ["App version", "10.1.4"],
      ["SDK version", "10.2.1"],
      ["Last app open", "Yesterday"],
    ],
    Web: [],
  },
  devices: {
    iOS: [
      {
        title: "Apple, iPhone 16 Pro (iOS 18.2)",
        guid: "e19b6d34-7a50-4c82-b3f1-62d84a0c97e5",
        added: "Added Nov 24, 2026, 8:15 PM",
        os: "ios",
      },
      {
        title: "Apple, iPad Air (iPadOS 17.6)",
        guid: "0b7c52fa-93de-41a8-8d6b-f5a1c3e07d92",
        added: "Added Oct 30, 2026, 11:02 AM",
        os: "ios",
      },
    ],
    Android: [
      {
        title: "Samsung, Galaxy S24 (Android 14)",
        guid: "c41e0b7a-52d8-4f93-9a6e-18b3d7f20c45",
        added: "Added Nov 27, 2026, 9:40 AM",
        os: "android",
      },
      {
        title: "Google, Pixel 8 (Android 15)",
        guid: "8f3a7c10-d2e6-4b95-a104-7e9c5b2d61fa",
        added: "Added Nov 02, 2026, 10:14 AM",
        os: "android",
      },
      {
        title: "OnePlus, 12R (Android 14)",
        guid: "2d64e8b1-5c7f-4a39-9e20-b3f180a4c6d7",
        added: "Added Oct 19, 2026, 6:55 PM",
        os: "android",
      },
    ],
    Web: [
      {
        title: "Chrome, Mac OS X",
        guid: "5d92a1c7-0e4b-48f3-b7a9-3c60e8d12f74",
        added: "Added Nov 26, 2026, 6:12 PM",
        os: "mac",
      },
      {
        title: "Safari, Mac",
        guid: "a73f08e5-b1d2-4c69-8e05-94d7c3a6b218",
        added: "Added Mar 11, 2026, 9:59 PM",
        os: "mac",
      },
      {
        title: "Edge, Windows 11",
        guid: "f6a01d93-48b7-4e2c-b5d8-1c9e73a0524b",
        added: "Added Sep 08, 2026, 3:21 PM",
        os: "windows",
      },
    ],
  },
  segments: ["Fitness enthusiasts", "Deal seekers", "Email engaged"],
  journeys: ["Welcome series"],
  subscribed: ["Product updates newsletter", "Weekly deals"],
  mergedProfiles: [
    {
      id: "5d92a1c7-0e4b-48f3-b7a9-3c60e8d12f74",
      firstSeen: "Oct 21, 2026 07:30 PM",
      source: "Web · Chrome on Android",
      mergedOn: "Nov 02, 2026 10:14 AM",
      events: 17,
    },
    {
      id: "a73f08e5-b1d2-4c69-8e05-94d7c3a6b218",
      firstSeen: "Oct 27, 2026 12:48 PM",
      source: "Android app · Galaxy S24",
      mergedOn: "Nov 02, 2026 10:14 AM",
      events: 11,
    },
  ],
  messageHistory: [
    {
      channel: "Email",
      event: "Clicked",
      time: "Nov 26, 2026 06:30 PM",
      campaign: "Weekend sale",
      source: "Campaign",
      message: "Variant A",
      destination: "aarav.sharma@example.com",
    },
    {
      channel: "Email",
      event: "Opened",
      time: "Nov 26, 2026 06:12 PM",
      campaign: "Weekend sale",
      source: "Campaign",
      message: "Variant A",
      destination: "aarav.sharma@example.com",
      anon: "5d92a1c7-0e4b-48f3-b7a9-3c60e8d12f74",
    },
    {
      channel: "SMS",
      event: "Delivered",
      time: "Nov 20, 2026 11:00 AM",
      campaign: "Welcome series",
      source: "Journey",
      message: "Step 1",
      destination: "+91-9820417365",
    },
    {
      channel: "App push",
      event: "Sent",
      time: "Nov 14, 2026 08:00 PM",
      campaign: "New arrivals alert",
      source: "Campaign",
      message: "Variant B",
      destination: "Galaxy S24",
      anon: "a73f08e5-b1d2-4c69-8e05-94d7c3a6b218",
    },
    {
      channel: "App push",
      event: "Clicked",
      time: "Nov 14, 2026 08:06 PM",
      campaign: "New arrivals alert",
      source: "Campaign",
      message: "Variant B",
      destination: "Galaxy S24",
    },
    {
      channel: "Email",
      event: "Opened",
      time: "Nov 09, 2026 09:18 AM",
      campaign: "Welcome series",
      source: "Journey",
      message: "Step 2",
      destination: "aarav.sharma@example.com",
    },
    {
      channel: "Email",
      event: "Delivered",
      time: "Nov 09, 2026 09:00 AM",
      campaign: "Welcome series",
      source: "Journey",
      message: "Step 2",
      destination: "aarav.sharma@example.com",
    },
    {
      channel: "SMS",
      event: "Delivered",
      time: "Nov 06, 2026 05:30 PM",
      campaign: "Flash sale",
      source: "Campaign",
      message: "Variant A",
      destination: "+91-9820417365",
    },
    {
      channel: "WhatsApp",
      event: "Read",
      time: "Nov 03, 2026 12:15 PM",
      campaign: "Welcome series",
      source: "Journey",
      message: "Step 1",
      destination: "+91-9820417365",
    },
    {
      channel: "Email",
      event: "Delivered",
      time: "Nov 02, 2026 10:30 AM",
      campaign: "Welcome series",
      source: "Journey",
      message: "Step 1",
      destination: "aarav.sharma@example.com",
    },
  ],
};

const PRIYA_PROFILE: ProfileSummary = {
  rowId: "pXXXXXXXXX@example.net",
  number: "14768305",
  name: "Priya Nair",
  initials: "PN",
  customerId: "NC - 5530917",
  summary: [
    ["Email (Primary key)", "priya.nair@example.net"],
    ["Phone", "+91 - 9886205418"],
    ["City", "Bengaluru, India"],
    ["Date added", "18 October, 2026 14:05 via Campaign"],
    ["Date modified", "01 December, 2026 09:27"],
  ],
  insights: [
    { label: "Predicted CLTV", value: "$3,450" },
    { label: "CLTV", value: "$2,310", trend: "6.2%" },
    { label: "Total spend", value: "$1,740" },
    { label: "Average order value", value: "$78" },
  ],
  affinities: ["Beauty", "Home decor"],
  traits: ["Brand-loyal", "Early adopter", "Weekday shopper"],
  persona: ["Wellness seekers"],
  propensities: [
    {
      label: "Likely to uninstall in 14 days",
      level: "Low",
      fill: 0.2,
      color: "#FFA26B",
      face: "😊",
    },
    {
      label: "Likely to purchase in 14 days",
      level: "Medium",
      fill: 0.55,
      color: "#FFCF5C",
      face: "😐",
    },
    {
      label: "Likely to abandon cart in 14 days",
      level: "Medium",
      fill: 0.48,
      color: "#FFCF5C",
      face: "😐",
    },
    {
      label: "Likely to add to cart in 7 days",
      level: "High",
      fill: 0.8,
      color: "#00C48C",
      face: "😊",
    },
  ],
};

const PRIYA_ZENO: ZenoInsights = {
  read: {
    summary:
      "A brand-loyal beauty shopper who buys on weekday mornings and keeps adding items to her cart. Churn risk is low. The best move is a skincare bundle reminder by email, on a weekday morning.",
    grounded: [
      { text: "Last order on Dec 1 at Nykaa", source: "Orders" },
      {
        text: "80% likely to add to cart in the next 7 days",
        source: "Propensity model",
      },
      {
        text: "Most active on Tuesday, 10 AM–12 PM",
        source: "Activity patterns",
      },
    ],
  },
  profileTiles: [
    {
      label: "Lifecycle stage",
      value: "Growing",
      tone: "green",
      note: "Recent orders and rising cart activity",
    },
    {
      label: "Customer segment",
      value: "Brand loyal",
      note: "Repeats beauty brands she trusts",
    },
    {
      label: "Customer value",
      value: "High value",
      tone: "green",
      note: "Predicted CLTV $3,450 against $2,310 today",
    },
    {
      label: "Engagement level",
      value: "High",
      tone: "green",
      note: "Opens and clicks email and push",
    },
  ],
  behaviours: [55, 20, 62, 70],
  behavioural: {
    time: "10 AM – 12 PM",
    channel: "Email",
    price: "Low",
    pattern: "Weekday active",
  },
  action: {
    title: "Follow up on her cart with a skincare bundle",
    description:
      "Priya adds to cart often but buys about half the time. A reminder with a skincare bundle, sent by email on a weekday morning, should help her buy.",
    reasons: ["High add-to-cart intent", "Email preference", "Brand loyal"],
  },
  predictions: [
    { value: 20, tone: "green", badge: "Low risk" },
    { value: 55, tone: "amber", badge: "Medium likelihood" },
    { value: 70, tone: "green" },
    { value: 62, tone: "amber" },
  ],
  factors: [
    { label: "Carts abandoned about half the time", value: 0.19 },
    { label: "SMS and RCS reach unknown", value: 0.08 },
    { label: "Ordered from Nykaa on Dec 1", value: -0.28 },
    { label: "Clicked the Skincare week email", value: -0.21 },
  ],
  suggested: {
    title: "Send a skincare bundle reminder",
    description: "Reach Priya on a weekday morning, when she is most active.",
  },
  peak: "Tuesday, 10 AM–12 PM",
  prefs: {
    channel: "Email",
    time: "10:00 AM",
    content: "Skincare and home decor",
    style: "Brand-led",
  },
  interests: [
    "Beauty",
    "Home decor",
    "Brand-loyal",
    "Early adopter",
    "Weekday shopper",
  ],
  change: {
    title: "Engaging with skincare content",
    detail:
      "Opened and clicked the Skincare week email within 7 minutes on Dec 1.",
    signal: "A good moment to follow up",
    tone: "green",
  },
  next: {
    title: "Send a skincare bundle reminder",
    description:
      "She is 80% likely to add to cart this week. A bundle reminder can help turn those carts into orders.",
  },
  channel: {
    name: "Email",
    note: "Preferred channel. She clicked Skincare week on Dec 1.",
  },
  strategy: {
    title: "Brand-led product recommendation",
    text: "Priya is loyal to a few beauty brands. Recommend products from them rather than discounts.",
  },
  drivers: [
    "High likelihood to add to cart (80%)",
    "Clicked the Skincare week email",
    "Most active on weekday mornings",
  ],
  basis: {
    scores: [
      {
        label: "Conversion",
        subtitle: "Purchase · 14 days",
        value: "55%",
        confidence: "Medium",
        why: [
          "She is likely to buy soon as she adds items to her cart often, but she leaves about half her carts without checking out.",
        ],
      },
      {
        label: "Retention risk",
        subtitle: "Lapse risk · 30 days",
        value: "20%",
        confidence: "High",
        why: [
          "The risk is low as she ordered recently (Dec 1) and also interacted with the ",
          { campaign: "Skincare week" },
          " email campaign.",
        ],
      },
      {
        label: "Value",
        subtitle: "Predicted value · 12 months",
        value: "$3,450",
        confidence: "Medium",
        why: [
          "Her value is high as she is a Gold tier member with 3,240 loyalty points, though her orders are smaller than average ($78).",
        ],
      },
      {
        label: "Incentive sensitivity",
        subtitle: "Discount need",
        value: "24%",
        confidence: "Medium",
        why: [
          "She rarely needs a discount as she sticks to a few beauty brands, though she came back after the ",
          { campaign: "Cart reminder" },
          " push campaign (Nov 28).",
        ],
      },
    ],
    affinities: [
      { label: "Skincare", value: 86 },
      { label: "Home decor", value: 64 },
      { label: "Wellness", value: 48 },
    ],
    channels: [
      { label: "Email", value: 58 },
      { label: "App push", value: 41 },
      { label: "WhatsApp", value: 35 },
    ],
    bestTimes: ["Weekday morning · 10 am–12 pm", "Friday evening · 7–9 pm"],
  },
};

const PRIYA: ProfileData = {
  zenoTab: true,
  zeno: PRIYA_ZENO,
  combinedActivity: true,
  profile: PRIYA_PROFILE,
  activities: [
    {
      date: "Dec 01, 2026",
      title: "Order placed - Nykaa",
      detail:
        "Bought a Forest Essentials Soundarya night cream and a rose water toner.",
      time: "09:27:14 am",
    },
    {
      date: "Nov 28, 2026",
      title: "Payment - Urban Company",
      detail: "Paid for a deep-clean home service, 2 BHK.",
      time: "04:48:02 pm",
    },
    {
      date: "Nov 22, 2026",
      title: "Subscription Payment - Headspace",
      detail: "Renewed the annual plan.",
      time: "08:05:39 am",
    },
    {
      date: "Nov 15, 2026",
      title: "Order placed - Pepperfry",
      detail: "Bought a Nordic teak bedside table.",
      time: "07:31:50 pm",
    },
  ],
  olderActivities: [
    {
      date: "Nov 03, 2026",
      title: "Return - Myntra",
      detail: "Returned a Biba cotton kurta set, size S.",
      time: "12:40:18 pm",
    },
    {
      date: "Oct 24, 2026",
      title: "Payment - BigBasket",
      detail: "Paid for a monthly grocery bundle.",
      time: "06:12:44 pm",
    },
  ],
  reachability: [
    { channel: "App push", reach: "yes" },
    { channel: "Email", reach: "yes", preferred: true },
    { channel: "In-app", reach: "yes" },
    { channel: "SMS", reach: "unknown" },
    { channel: "Web push", reach: "no" },
    { channel: "WhatsApp", reach: "yes" },
    { channel: "RCS", reach: "unknown" },
  ],
  heatmap: [
    ["Sun", "LLLLLLLLLMMLLLMMMLL"],
    ["Mon", "LLLLLLMMHHLLLLMMMLL"],
    ["Tue", "LLLLLLMHHHMLLLLMMLL"],
    ["Wed", "LLLLLLMMMHHMLLLLHAL"],
    ["Thu", "LLLLLLMMHHLLLLMMMLL"],
    ["Fri", "LLLLLLLMMMMLLLHHHAL"],
    ["Sat", "LLLMMMLLLLMMMLLLLLL"],
  ],
  personal: [
    ["First name", "Priya"],
    ["Last name", "Nair"],
    ["Gender", "Female"],
    ["Date of birth", "July 19, 1992"],
    ["Age", "34"],
  ],
  contact: [
    ["Email (Primary key)", "priya.nair@example.net"],
    ["Phone", "+91-9886205418"],
    ["Alternate email", "priya.n@studio-mail.in"],
  ],
  location: [
    ["City", "Bengaluru"],
    ["State", "Karnataka"],
    ["Country", "India"],
    ["Postal code", "560034"],
  ],
  custom: [
    ["Membership tier", "Gold"],
    ["Loyalty points", "3240"],
    ["Preferred language", "English"],
    ["Skin type", "Combination"],
  ],
  technographics: { iOS: [], Android: [], Web: [] },
  devices: {
    iOS: [
      {
        title: "Apple, iPhone 15 (iOS 18.1)",
        guid: "3a8e51c6-d092-47b4-a1f7-9c05e2b86d13",
        added: "Added Oct 18, 2026, 2:05 PM",
        os: "ios",
      },
    ],
    Android: [],
    Web: [
      {
        title: "Chrome, Mac OS X",
        guid: "b94d27e0-6f13-4c58-82a9-e7105d3f4ac6",
        added: "Added Nov 22, 2026, 8:03 AM",
        os: "mac",
      },
    ],
  },
  segments: ["Wellness seekers", "Beauty loyalists"],
  journeys: ["Welcome series", "Post-purchase care"],
  subscribed: ["Product updates newsletter", "Beauty launches"],
  mergedProfiles: [],
  messageHistory: [
    {
      channel: "Email",
      event: "Clicked",
      time: "Dec 01, 2026 09:05 AM",
      campaign: "Skincare week",
      source: "Campaign",
      message: "Variant A",
      destination: "priya.nair@example.net",
    },
    {
      channel: "Email",
      event: "Opened",
      time: "Dec 01, 2026 08:58 AM",
      campaign: "Skincare week",
      source: "Campaign",
      message: "Variant A",
      destination: "priya.nair@example.net",
    },
    {
      channel: "App push",
      event: "Clicked",
      time: "Nov 28, 2026 06:12 PM",
      campaign: "Cart reminder",
      source: "Campaign",
      message: "Variant B",
      destination: "iPhone 15",
    },
    {
      channel: "App push",
      event: "Sent",
      time: "Nov 28, 2026 06:00 PM",
      campaign: "Cart reminder",
      source: "Campaign",
      message: "Variant B",
      destination: "iPhone 15",
    },
    {
      channel: "WhatsApp",
      event: "Read",
      time: "Nov 20, 2026 11:20 AM",
      campaign: "Post-purchase care",
      source: "Journey",
      message: "Step 2",
      destination: "+91-9886205418",
    },
    {
      channel: "In-app",
      event: "Viewed",
      time: "Nov 15, 2026 07:10 PM",
      campaign: "Post-purchase care",
      source: "Journey",
      message: "Step 1",
      destination: "iPhone 15",
    },
    {
      channel: "Email",
      event: "Delivered",
      time: "Nov 10, 2026 10:00 AM",
      campaign: "Welcome series",
      source: "Journey",
      message: "Step 3",
      destination: "priya.nair@example.net",
    },
    {
      channel: "SMS",
      event: "Delivered",
      time: "Oct 30, 2026 05:30 PM",
      campaign: "Diwali offers",
      source: "Campaign",
      message: "Variant A",
      destination: "+91-9886205418",
    },
  ],
};

export const PROFILES: ProfileData[] = [JATIN, AARAV, PRIYA];
