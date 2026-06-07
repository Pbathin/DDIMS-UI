export interface Region {
  id: string;
  name: string;
  code: string;
  zones: number;
  organizations: number;
  active: boolean;
}

export interface Zone {
  id: string;
  name: string;
  regionId: string;
  regionName: string;
  organizations: number;
  active: boolean;
}

export interface AdminUserRow {
  id: string;
  name: string;
  email: string;
  phone: string;
  organization: string;
  memberships: number;
  status: "ACTIVE" | "SUSPENDED";
  joinedAt: string;
}

export interface AuditLog {
  id: string;
  actor: string;
  action: string;
  target: string;
  category: "Auth" | "Membership" | "Organization" | "User" | "System";
  at: string;
}

export interface Announcement {
  id: string;
  title: string;
  body: string;
  publishedAt: string | null;
  status: "DRAFT" | "PUBLISHED";
}

export interface PendingOrganization {
  id: string;
  name: string;
  category: string;
  requestedBy: string;
  requestedAt: string;
  status: "PENDING" | "APPROVED" | "REJECTED" | "SUSPENDED";
}

export interface PendingMembership {
  id: string;
  memberName: string;
  email: string;
  organization: string;
  requestedAt: string;
  status: "PENDING" | "APPROVED" | "REJECTED" | "SUSPENDED";
}

export const EAE_KPIS = {
  totalUsers: 1284,
  totalOrganizations: 42,
  totalMembers: 4612,
  pendingOrganizations: 5,
  pendingMemberships: 23,
  activeSessions: 187,
};

export const ORG_KPIS = {
  totalMembers: 85,
  pendingRequests: 6,
  suspendedMembers: 2,
  announcements: 4,
};

export const REGIONS: Region[] = [
  { id: "r1", name: "Central Kerala", code: "CKL", zones: 4, organizations: 12, active: true },
  { id: "r2", name: "North Kerala", code: "NKL", zones: 3, organizations: 9, active: true },
  { id: "r3", name: "South Kerala", code: "SKL", zones: 3, organizations: 8, active: true },
  { id: "r4", name: "Diaspora — Gulf", code: "GLF", zones: 2, organizations: 7, active: true },
  { id: "r5", name: "Diaspora — Americas", code: "AMR", zones: 2, organizations: 6, active: false },
];

export const ZONES: Zone[] = [
  {
    id: "z1",
    name: "Ernakulam",
    regionId: "r1",
    regionName: "Central Kerala",
    organizations: 5,
    active: true,
  },
  {
    id: "z2",
    name: "Kottayam",
    regionId: "r1",
    regionName: "Central Kerala",
    organizations: 4,
    active: true,
  },
  {
    id: "z3",
    name: "Idukki",
    regionId: "r1",
    regionName: "Central Kerala",
    organizations: 3,
    active: true,
  },
  {
    id: "z4",
    name: "Kozhikode",
    regionId: "r2",
    regionName: "North Kerala",
    organizations: 4,
    active: true,
  },
  {
    id: "z5",
    name: "Kannur",
    regionId: "r2",
    regionName: "North Kerala",
    organizations: 3,
    active: true,
  },
  {
    id: "z6",
    name: "Thiruvananthapuram",
    regionId: "r3",
    regionName: "South Kerala",
    organizations: 4,
    active: true,
  },
  {
    id: "z7",
    name: "Dubai",
    regionId: "r4",
    regionName: "Diaspora — Gulf",
    organizations: 4,
    active: true,
  },
  {
    id: "z8",
    name: "New York",
    regionId: "r5",
    regionName: "Diaspora — Americas",
    organizations: 3,
    active: false,
  },
];

export const ADMIN_USERS: AdminUserRow[] = [
  {
    id: "u1",
    name: "John Mathew",
    email: "john@example.com",
    phone: "9876543210",
    organization: "EAE Cathedral",
    memberships: 2,
    status: "ACTIVE",
    joinedAt: "2025-03-12",
  },
  {
    id: "u2",
    name: "Mariam George",
    email: "mariam@example.com",
    phone: "9876512345",
    organization: "Karunalayam",
    memberships: 1,
    status: "ACTIVE",
    joinedAt: "2025-04-02",
  },
  {
    id: "u3",
    name: "Thomas Chacko",
    email: "thomas@example.com",
    phone: "9988776655",
    organization: "EAE English School",
    memberships: 3,
    status: "SUSPENDED",
    joinedAt: "2024-12-19",
  },
  {
    id: "u4",
    name: "Anna Kurien",
    email: "anna@example.com",
    phone: "9123456780",
    organization: "St. Peter's Chapel",
    memberships: 1,
    status: "ACTIVE",
    joinedAt: "2026-01-05",
  },
  {
    id: "u5",
    name: "Stephen Issac",
    email: "stephen@example.com",
    phone: "9001122334",
    organization: "Mor Aphrem Mission",
    memberships: 2,
    status: "ACTIVE",
    joinedAt: "2026-02-18",
  },
  {
    id: "u6",
    name: "Rachel Joseph",
    email: "rachel@example.com",
    phone: "9445566778",
    organization: "Eleos Seniors Home",
    memberships: 1,
    status: "ACTIVE",
    joinedAt: "2026-03-01",
  },
];

export const AUDIT_LOGS: AuditLog[] = [
  {
    id: "a1",
    actor: "admin@eae.org",
    action: "Approved organization",
    target: "Mor Aphrem Mission Center",
    category: "Organization",
    at: "2026-05-30T10:12:00Z",
  },
  {
    id: "a2",
    actor: "admin@eae.org",
    action: "Suspended user",
    target: "thomas@example.com",
    category: "User",
    at: "2026-05-29T15:42:00Z",
  },
  {
    id: "a3",
    actor: "orgadmin@eae.org",
    action: "Approved membership",
    target: "mariam@example.com → Karunalayam",
    category: "Membership",
    at: "2026-05-28T09:08:00Z",
  },
  {
    id: "a4",
    actor: "admin@eae.org",
    action: "Login",
    target: "Web",
    category: "Auth",
    at: "2026-05-28T08:55:00Z",
  },
  {
    id: "a5",
    actor: "system",
    action: "Membership rule updated",
    target: "Auto-expiry: 365d",
    category: "System",
    at: "2026-05-26T11:30:00Z",
  },
  {
    id: "a6",
    actor: "orgadmin@eae.org",
    action: "Published announcement",
    target: "Annual Day 2026",
    category: "Organization",
    at: "2026-05-25T14:00:00Z",
  },
  {
    id: "a7",
    actor: "admin@eae.org",
    action: "Logout",
    target: "Web",
    category: "Auth",
    at: "2026-05-24T19:21:00Z",
  },
];

export const ANNOUNCEMENTS: Announcement[] = [
  {
    id: "an1",
    title: "Annual Day 2026 — Save the Date",
    body: "Join us on June 28 for the Annual Day celebrations at the Cathedral grounds.",
    publishedAt: "2026-05-20T10:00:00Z",
    status: "PUBLISHED",
  },
  {
    id: "an2",
    title: "Renewal drive for centenary members",
    body: "All members are requested to renew their participation forms before June 15.",
    publishedAt: "2026-05-15T09:00:00Z",
    status: "PUBLISHED",
  },
  {
    id: "an3",
    title: "Volunteer registrations open",
    body: "Sign up to volunteer for the upcoming mission outreach in North Kerala.",
    publishedAt: "2026-05-10T08:00:00Z",
    status: "PUBLISHED",
  },
  {
    id: "an4",
    title: "Monthly newsletter — June edition (Draft)",
    body: "Draft of the June newsletter for review.",
    publishedAt: null,
    status: "DRAFT",
  },
];

export const PENDING_ORGANIZATIONS: PendingOrganization[] = [
  {
    id: "po1",
    name: "St. Gregorios Prayer Hall",
    category: "Chapel",
    requestedBy: "binu@example.com",
    requestedAt: "2026-05-29",
    status: "PENDING",
  },
  {
    id: "po2",
    name: "EAE Vocational Training Centre",
    category: "Educational Institution",
    requestedBy: "shaji@example.com",
    requestedAt: "2026-05-27",
    status: "PENDING",
  },
  {
    id: "po3",
    name: "Hope Children's Home",
    category: "Welfare Home",
    requestedBy: "sarah@example.com",
    requestedAt: "2026-05-25",
    status: "PENDING",
  },
  {
    id: "po4",
    name: "St. Mary's Chapel — Dubai",
    category: "Chapel",
    requestedBy: "manu@example.com",
    requestedAt: "2026-05-22",
    status: "PENDING",
  },
  {
    id: "po5",
    name: "Bethel Welfare Trust",
    category: "Welfare Home",
    requestedBy: "philip@example.com",
    requestedAt: "2026-05-20",
    status: "PENDING",
  },
];

export const PENDING_MEMBERSHIPS: PendingMembership[] = [
  {
    id: "pm1",
    memberName: "Reshma Varghese",
    email: "reshma@example.com",
    organization: "AGCM Karunalayam",
    requestedAt: "2026-05-30",
    status: "PENDING",
  },
  {
    id: "pm2",
    memberName: "Alex Daniel",
    email: "alex@example.com",
    organization: "AGCM Karunalayam",
    requestedAt: "2026-05-29",
    status: "PENDING",
  },
  {
    id: "pm3",
    memberName: "Geethu Sara",
    email: "geethu@example.com",
    organization: "AGCM Karunalayam",
    requestedAt: "2026-05-28",
    status: "PENDING",
  },
  {
    id: "pm4",
    memberName: "Jacob Mathew",
    email: "jacobm@example.com",
    organization: "AGCM Karunalayam",
    requestedAt: "2026-05-27",
    status: "PENDING",
  },
  {
    id: "pm5",
    memberName: "Liza Kuruvilla",
    email: "liza@example.com",
    organization: "AGCM Karunalayam",
    requestedAt: "2026-05-26",
    status: "PENDING",
  },
  {
    id: "pm6",
    memberName: "Noel Abraham",
    email: "noel@example.com",
    organization: "AGCM Karunalayam",
    requestedAt: "2026-05-25",
    status: "PENDING",
  },
];

export const ORG_MEMBERS: AdminUserRow[] = [
  {
    id: "m1",
    name: "Annie Thomas",
    email: "annie@example.com",
    phone: "9000011111",
    organization: "AGCM Karunalayam",
    memberships: 1,
    status: "ACTIVE",
    joinedAt: "2024-08-12",
  },
  {
    id: "m2",
    name: "Cherian Mathew",
    email: "cherian@example.com",
    phone: "9000022222",
    organization: "AGCM Karunalayam",
    memberships: 1,
    status: "ACTIVE",
    joinedAt: "2024-09-03",
  },
  {
    id: "m3",
    name: "Deepa Susan",
    email: "deepa@example.com",
    phone: "9000033333",
    organization: "AGCM Karunalayam",
    memberships: 1,
    status: "ACTIVE",
    joinedAt: "2025-01-19",
  },
  {
    id: "m4",
    name: "Eldho Varghese",
    email: "eldho@example.com",
    phone: "9000044444",
    organization: "AGCM Karunalayam",
    memberships: 1,
    status: "SUSPENDED",
    joinedAt: "2025-03-22",
  },
  {
    id: "m5",
    name: "Finny Joseph",
    email: "finny@example.com",
    phone: "9000055555",
    organization: "AGCM Karunalayam",
    memberships: 1,
    status: "ACTIVE",
    joinedAt: "2025-06-08",
  },
  {
    id: "m6",
    name: "George Kurien",
    email: "george@example.com",
    phone: "9000066666",
    organization: "AGCM Karunalayam",
    memberships: 1,
    status: "ACTIVE",
    joinedAt: "2025-09-14",
  },
];
