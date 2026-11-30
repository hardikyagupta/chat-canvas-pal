export const SMS_CATEGORIES = [
  "Promotions",
  "Cart recovery",
  "Order updates",
  "Delivery alerts",
  "Payment reminders",
  "Authentication",
  "Feedback & surveys",
] as const;

/** Starts as the seeded list; new templates can introduce categories of their own. */
export type SmsCategory = string;

export const DLT_TEMPLATE_TYPES = [
  "Service Explicit",
  "Service Implicit",
  "Promotional",
  "Transactional",
] as const;

export type DltTemplateType = (typeof DLT_TEMPLATE_TYPES)[number];

/**
 * Who the template is sent to. Indian templates follow DLT (a registered ID and type, DLT tags as
 * variables); international ones have none of that and use numbered [[n]] variables.
 */
export type SmsCustomerType = "indian" | "international";

export interface SmsTemplate {
  id: number;
  name: string;
  /** Omitted means Indian. */
  customerType?: SmsCustomerType;
  /** Registered DLT template ID — what the operator checks the send against. Empty for international. */
  dltId: string;
  category: SmsCategory;
  dltType?: DltTemplateType;
  /** {#var#} (Indian) or [[n]] (international) marks a value filled in per recipient at send time. */
  body: string;
  /** Liquid expression each {{n}} in the body is filled from. */
  /** Mapping per variable slot: "1" for [[1]], "#1" for the first DLT tag, … (see variableSlots). */
  variables?: Record<string, string>;
}

export const smsTemplates: SmsTemplate[] = [
  {
    id: 104,
    name: "Flash sale — 30% off",
    dltType: "Promotional",
    dltId: "1107171884520193",
    category: "Promotions",
    body: "FLASH SALE! Flat 30% off on all candles and diffusers till midnight. Use code GLOW30 at checkout. Shop now: {#var#} T&C apply.",
  },
  {
    id: 103,
    name: "Cart reminder",
    dltType: "Service Implicit",
    dltId: "1107171884520187",
    category: "Cart recovery",
    body: "Hi {#var#}, you left something in your cart. Complete your order today and get free shipping above Rs.999. Pick up where you left off: {#var#}",
  },
  {
    id: 102,
    name: "Order confirmed",
    dltType: "Transactional",
    dltId: "1107171884520164",
    category: "Order updates",
    body: "Hi {#var#}, your order #{#var#} is confirmed and will reach you by {#var#}. Track your package here: {#var#} - Bloomwood",
  },
  {
    id: 101,
    name: "Login OTP",
    dltType: "Service Explicit",
    dltId: "1107171884520142",
    category: "Authentication",
    body: "{#var#} is your one-time password for Bloomwood. It is valid for 10 minutes. Please do not share this code with anyone.",
  },
];

/** DLT reserves 30 characters for every DLT tag, whatever it ends up holding. */
export const DLT_VAR_LENGTH = 30;

/** DLT placeholder tags (with their short aliases) that stand for a value filled in per recipient. */
export const DLT_TAGS = [
  "var",
  "numeric",
  "num",
  "number",
  "alphanumeric",
  "alp",
  "url",
  "urg",
  "urlott",
  "uro",
  "cbn",
  "email",
  "eml",
] as const;

/**
 * Matches one variable in a message: a numbered [[n]] (group 1, international templates) or a DLT
 * tag (group 2, Indian ones). Each customer type recognises only its own kind.
 */
export const variableTokenRe = (type: SmsCustomerType = "indian") =>
  new RegExp(
    type === "international" ? "\\[\\[(\\d+)\\]\\]" : `(?!)(\\d+)|\\{#(${DLT_TAGS.join("|")})#\\}`,
    "g"
  );

/** Every variable token in the text, in order. */
export function variableTokens(text: string, type?: SmsCustomerType): string[] {
  return text.match(variableTokenRe(type)) ?? [];
}

/**
 * Per-tag guidance shown under a variable's name: the point past which the value is cut off
 * in the SMS actually sent. `{#var#}` is the
 * generic placeholder and has no rule of its own.
 */
const TAG_TIPS: Record<string, string> = {
  numeric: "Tip: Values exceeding 40 characters will be truncated in the SMS sent to users.",
  alphanumeric: "Tip: Values exceeding 40 characters will be truncated in the SMS sent to users.",
  url: "Tip: URLs exceeding 120 characters will be truncated in the SMS sent to users.",
  urlott: "Tip: URLs exceeding 120 characters will be truncated in the SMS sent to users.",
  cbn: "Tip: Values exceeding 14 characters will be truncated in the SMS sent to users.",
  email: "Tip: Email addresses exceeding 40 characters will be truncated in the SMS sent to users.",
};
/** Short aliases share their full tag's rule. */
const TAG_ALIASES: Record<string, string> = {
  num: "numeric",
  number: "numeric",
  alp: "alphanumeric",
  urg: "url",
  uro: "urlott",
  eml: "email",
};

/** The tip for a tag name (e.g. "url" or "urg"), if it has one. */
export function dltTagTip(tag: string): string | undefined {
  return TAG_TIPS[TAG_ALIASES[tag] ?? tag];
}

export interface VariableSlot {
  /** Key of its mapping: "1" for [[1]], "#1" for the first DLT tag in the text, "#2" for the next, … */
  key: string;
  /** The token as typed, e.g. "[[1]]" or "{#numeric#}". */
  token: string;
  /** The DLT tag's name without the braces, e.g. "url" (empty for a numbered variable). */
  tag: string;
  /** Row label — the token as typed. */
  label: string;
}

/**
 * The variables a message contains, in the order they appear: one slot per distinct [[n]]
 * and one per DLT-tag occurrence. Each slot gets a row to map to a value.
 */
export function variableSlots(body: string, type?: SmsCustomerType): VariableSlot[] {
  const slots: VariableSlot[] = [];
  const seenNumbers = new Set<string>();
  let tagOrdinal = 0;
  for (const m of body.matchAll(variableTokenRe(type))) {
    if (m[1] !== undefined) {
      if (seenNumbers.has(m[1])) continue;
      seenNumbers.add(m[1]);
      slots.push({ key: m[1], token: m[0], tag: "", label: m[0] });
    } else {
      tagOrdinal++;
      slots.push({
        key: `#${tagOrdinal}`,
        token: m[0],
        tag: m[2],
        label: m[0],
      });
    }
  }
  return slots;
}

/**
 * Billable length of a template body. For Indian templates each DLT variable counts at its DLT
 * size; international ones have no such allowance, so the text counts as typed.
 */
export function smsLength(body: string, type: SmsCustomerType = "indian"): number {
  let length = body.length;
  if (type === "international") return length;
  for (const v of variableTokens(body)) length += DLT_VAR_LENGTH - v.length;
  return length;
}

/** Single-part SMS holds 160 characters; concatenated parts carry 153 each. */
export function smsParts(length: number): number {
  return length <= 160 ? 1 : Math.ceil(length / 153);
}
