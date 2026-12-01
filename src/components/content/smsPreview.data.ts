import { variableTokenRe, type SmsCustomerType } from "./smsTemplates.data";
import { CONTENT_FETCHES, PAYLOAD_EVENTS } from "./smsVariables.data";

/** Mobile numbers offered under "Recently used" in the preview-user field. */
export const RECENT_PREVIEW_USERS = ["90000 55621", "98204 17365", "99870 44128", "98111 62093"];

type Row = Record<string, string>;

export interface PreviewContext {
  user: Row;
  payload: Row;
  content_fetch: Record<string, Row>;
}

/** Stable 32-bit hash, so the same key always generates the same person. */
function hash(s: string): number {
  let h = 5381;
  for (let i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) >>> 0;
  return h;
}

const pick = <T,>(list: T[], seed: number, salt = 0): T => list[(seed + salt * 7919) % list.length];

const CITIES = ["Mumbai", "Delhi", "Bengaluru", "Hyderabad", "Chennai", "Pune", "Kolkata", "Ahmedabad", "Jaipur"];
/** One profile behind a mobile number — the primary key is the customer ID. */
export interface PreviewRecord {
  custId: string;
  mobile: string;
  email: string;
  city: string;
  productPreference: string;
  productAffinity: string;
}

/** Known profiles, so a demo with a known id always reads the same. A shared mobile gives several. */
const PROFILES: PreviewRecord[] = [
  { custId: "NC - 14736873", mobile: "90000 55621", email: "john.doe@gmail.com", city: "Mumbai", productPreference: "Scented candle", productAffinity: "High" },
  { custId: "NC - 14739215", mobile: "90000 55621", email: "john.doe@gmail.com", city: "Pune", productPreference: "Reed diffuser", productAffinity: "Medium" },
  { custId: "NC - 14741508", mobile: "98204 17365", email: "priya.sharma@gmail.com", city: "Bengaluru", productPreference: "Linen throw", productAffinity: "High" },
  { custId: "NC - 14752064", mobile: "99870 44128", email: "aarav.mehta@bloomwood.com", city: "Delhi", productPreference: "Ceramic planter", productAffinity: "Low" },
  { custId: "NC - 14768392", mobile: "98111 62093", email: "neha.kapoor@gmail.com", city: "Pune", productPreference: "Room spray", productAffinity: "Medium" },
];

/** Compares ids however they were typed: spacing, dashes, case and a +91 prefix don't matter. */
export const normalizeKey = (key: string) =>
  key.toLowerCase().replace(/[^a-z0-9]/g, "").replace(/^91(?=\d{10}$)/, "");

const profilesFor = (key: string) => {
  const id = normalizeKey(key);
  return PROFILES.filter((p) => normalizeKey(p.mobile) === id || normalizeKey(p.custId) === id);
};

/** The profiles to choose between: only ids that resolve to more than one, or John Doe's, get the table. */
export const previewRecords = (key: string): PreviewRecord[] => {
  const found = profilesFor(key);
  return found.some((p) => p.email === "john.doe@gmail.com") ? found : [];
};

/** The context with the chosen record's values laid over the user. */
export function withRecord(ctx: PreviewContext, record?: PreviewRecord): PreviewContext {
  if (!record) return ctx;
  return {
    ...ctx,
    user: {
      ...ctx.user,
      phone_number: `+91 ${record.mobile}`,
      city: record.city,
      product_preference: record.productPreference,
      product_affinity: record.productAffinity,
    },
  };
}

const PRODUCTS = ["Amber Glow Candle", "Cedar Diffuser", "Linen Throw", "Ceramic Planter", "Oud Room Spray"];
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

const titleCase = (s: string) => s.charAt(0).toUpperCase() + s.slice(1).toLowerCase();

function dateFrom(seed: number, salt: number): string {
  const day = 1 + ((seed >> salt) % 28);
  return `${day} ${MONTHS[(seed >> (salt + 3)) % 12]}`;
}

/** A believable profile for any CUSTID or mobile number; unknown ones are seeded by the id. */
export function profileFor(key: string): Row {
  const id = normalizeKey(key);
  const seed = hash(id);
  const known = profilesFor(key)[0];
  const words = (known?.email.split("@")[0] ?? "").split(/[._\-\d]+/).filter(Boolean);
  const first = titleCase(words[0] ?? "Customer");
  const last = words[1] ? titleCase(words[1]) : "";
  const orders = 2 + (seed % 23);
  return {
    email: known?.email ?? "",
    first_name: first,
    last_name: last,
    name: [first, last].filter(Boolean).join(" "),
    phone_number: known ? `+91 ${known.mobile}` : /^\d{10}$/.test(id) ? `+91 ${id}` : `+91 9${String(seed).padStart(9, "0").slice(-9)}`,
    city: known?.city ?? pick(CITIES, seed),
    country: "India",
    lifetime_orders: String(orders),
    lifetime_revenue: `Rs.${(orders * (900 + (seed % 1400))).toLocaleString("en-IN")}`,
    last_purchase_date: dateFrom(seed, 2),
    signup_date: `${dateFrom(seed, 5)} 2025`,
  };
}

/** Value for a payload / content-fetch field, chosen from what its name suggests. */
function valueFor(field: string, seed: number): string {
  const f = field.toLowerCase();
  if (/url|link/.test(f)) return `https://bwd.co/${(seed % 46656).toString(36).padStart(3, "0")}k`;
  if (/date|eta|expiry/.test(f)) return dateFrom(seed, 1);
  if (/value|amount|price|revenue|balance/.test(f)) return `Rs.${(499 + (seed % 4500)).toLocaleString("en-IN")}`;
  if (/count|orders|points/.test(f)) return String(1 + (seed % 12));
  if (/mode/.test(f)) return pick(["UPI", "Credit card", "Net banking"], seed);
  if (/status/.test(f)) return pick(["Confirmed", "Shipped", "Out for delivery"], seed);
  if (/tier/.test(f)) return pick(["Silver", "Gold", "Platinum"], seed);
  if (/code/.test(f)) return `BLOOM${10 + (seed % 40)}`;
  if (/id/.test(f)) return `BW${100000 + (seed % 900000)}`;
  if (/name|product/.test(f)) return pick(PRODUCTS, seed);
  return titleCase(pick(["sample", "example", "demo"], seed));
}

/** Everything a template can pull from for one user, optionally with one activity's payload loaded. */
export function previewContext(userKey: string, activityKey: string): PreviewContext {
  const seed = hash(normalizeKey(userKey));
  const event = PAYLOAD_EVENTS.find((e) => e.key === activityKey);
  return {
    user: profileFor(userKey),
    payload: Object.fromEntries((event?.fields ?? []).map((f) => [f.key, valueFor(f.key, seed + hash(f.key))])),
    content_fetch: Object.fromEntries(
      CONTENT_FETCHES.map((g) => [g.key, Object.fromEntries(g.fields.map((f) => [f.key, valueFor(f.key, seed + hash(g.key + f.key))]))])
    ),
  };
}

const unquote = (s: string) => s.trim().replace(/^(["'])(.*)\1$/, "$2");

function applyFilter(value: string, filter: string): string {
  const [name, ...rest] = filter.split(":");
  const arg = unquote(rest.join(":"));
  switch (name.trim()) {
    case "upcase":
      return value.toUpperCase();
    case "downcase":
      return value.toLowerCase();
    case "capitalize":
      return value ? value.charAt(0).toUpperCase() + value.slice(1).toLowerCase() : value;
    case "strip":
      return value.trim();
    case "url_encode":
      return encodeURIComponent(value);
    case "truncate": {
      const n = Number(arg) || 50;
      return value.length > n ? `${value.slice(0, Math.max(0, n - 3))}...` : value;
    }
    default:
      return value;
  }
}

/** Fills every `{{ path | filter }}` in a mapping from the context; anything unknown falls back to its default or nothing. */
export function renderLiquid(expression: string, ctx: PreviewContext): string {
  return expression.replace(/\{\{\s*([^}]*?)\s*\}\}/g, (_, inner: string) => {
    const [path, ...filters] = inner.split("|").map((p) => p.trim());
    const [root, ...keys] = path.split(".");
    let value: unknown = (ctx as unknown as Record<string, unknown>)[root];
    for (const k of keys) value = (value as Record<string, unknown> | undefined)?.[k];
    let out = typeof value === "string" ? value : "";
    for (const f of filters) {
      if (f.startsWith("default")) {
        if (!out) out = unquote(f.split(":").slice(1).join(":"));
      } else {
        out = applyFilter(out, f);
      }
    }
    return out;
  });
}

/** The message as the chosen user would receive it: each variable replaced by its rendered mapping. */
export function renderBody(
  body: string,
  mappings: Record<string, string>,
  ctx: PreviewContext,
  type?: SmsCustomerType
): string {
  let tagOrdinal = 0;
  return body.replace(variableTokenRe(type), (token) => {
    const mapping = mappings[`#${++tagOrdinal}`]?.trim();
    return (mapping && renderLiquid(mapping, ctx)) || token;
  });
}
