/**
 * Demo rows for Audience → All contacts. Every person here is invented and the
 * addresses sit on reserved example domains. Email, mobile and DOB are masked
 * the way the listing shows them; a missing attribute renders as "NA".
 */

export const CONTACT_COLUMNS = [
  { key: "mobile", label: "MOBILE" },
  { key: "dob", label: "DOB" },
  { key: "lastName", label: "LAST_NAME" },
  { key: "firstName", label: "FIRSTNAME" },
  { key: "name", label: "NAME" },
  { key: "city", label: "CITY" },
  { key: "dateTesting", label: "DATE_TESTING" },
] as const;

export type ContactColumnKey = (typeof CONTACT_COLUMNS)[number]["key"];

export type Contact = {
  /** Email for identified contacts, anonymous ID otherwise. */
  id: string;
} & Partial<Record<ContactColumnKey, string>>;

export const IDENTIFIED_TOTAL = 14_683_856;
export const ANONYMOUS_TOTAL = 2_032_647;

export const identifiedContacts: Contact[] = [
  { id: "jXXXXXX@gmail.com", mobile: "XXXXXXX7021", dob: "1XXXXXXXX2", lastName: "M", firstName: "Jatin", name: "Jatin M", city: "Mumbai", dateTesting: "21 Jan 2026" },
  { id: "aXXXXXXXXXXX@example.com", mobile: "XXXXXXX4527", dob: "1XXXXXXXX2", lastName: "Sharma", firstName: "Aarav", name: "Aarav Sharma", city: "Mumbai", dateTesting: "02 Nov 2026" },
  { id: "pXXXXXXXXX@example.net", mobile: "XXXXXXX8341", dob: "1XXXXXXXX5", lastName: "Nair", firstName: "Priya", name: "Priya Nair", city: "Bengaluru", dateTesting: "18 Oct 2026" },
  { id: "rXXXXXXXXXX@example.com", mobile: "XXXXXXX3196", dob: "1XXXXXXXX9", lastName: "Mehta", firstName: "Rohan", name: "Rohan Mehta", city: "Pune", dateTesting: "24 Nov 2026" },
  { id: "aXXXXXXXXXX@example.org", mobile: "XXXXXXX7802", dob: "1XXXXXXXX7", lastName: "Iyer", firstName: "Ananya", name: "Ananya Iyer", city: "Chennai" },
  { id: "vXXXXXXXXXXX@example.com", mobile: "XXXXXXX1264", lastName: "Reddy", firstName: "Vikram", name: "Vikram Reddy", city: "Hyderabad", dateTesting: "09 Sep 2026" },
  { id: "sXXXXXXXXXXXXX@example.net", mobile: "XXXXXXX6938", dob: "1XXXXXXXX3", lastName: "Kulkarni", firstName: "Sneha", name: "Sneha Kulkarni", city: "Pune", dateTesting: "15 Nov 2026" },
  { id: "aXXXXXXXXX@example.com", dob: "1XXXXXXXX6", lastName: "Bose", firstName: "Arjun", name: "Arjun Bose", city: "Kolkata", dateTesting: "28 Oct 2026" },
  { id: "kXXXXXXXXXX@example.org", mobile: "XXXXXXX2015", dob: "1XXXXXXXX9", lastName: "Menon", firstName: "Kavya", name: "Kavya Menon", city: "Kochi", dateTesting: "21 Nov 2026" },
  { id: "iXXXXXXXXXXX@example.com", mobile: "XXXXXXX4470", dob: "1XXXXXXXX1", lastName: "Gupta", firstName: "Ishaan", name: "Ishaan Gupta", city: "New Delhi", dateTesting: "03 Nov 2026" },
  { id: "mXXXXXXXXXX@example.net", mobile: "XXXXXXX0583", dob: "1XXXXXXXX0", lastName: "Joshi", firstName: "Meera", name: "Meera Joshi", dateTesting: "12 Oct 2026" },
];

export const anonymousContacts: Contact[] = [
  { id: "anon_8f2c41a9", city: "Mumbai", dateTesting: "25 Nov 2026" },
  { id: "anon_3b77d0e2", city: "Pune", dateTesting: "25 Nov 2026" },
  { id: "anon_a19e5c64", city: "New Delhi", dateTesting: "24 Nov 2026" },
  { id: "anon_6d04bb18", city: "Bengaluru", dateTesting: "24 Nov 2026" },
  { id: "anon_c5f92a73", dateTesting: "23 Nov 2026" },
  { id: "anon_0e4a8d5f", city: "Hyderabad", dateTesting: "22 Nov 2026" },
  { id: "anon_94b1c206", city: "Gurugram", dateTesting: "21 Nov 2026" },
  { id: "anon_2a6f73bd", city: "Chennai", dateTesting: "20 Nov 2026" },
  { id: "anon_d83c19e4", city: "Ahmedabad", dateTesting: "19 Nov 2026" },
  { id: "anon_57e0a4c1", city: "Jaipur", dateTesting: "18 Nov 2026" },
];
