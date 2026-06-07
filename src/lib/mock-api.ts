export type OrgCategory = "Church" | "Chapel" | "Educational Institution" | "Welfare Home";
export type MembershipStatus = "PENDING" | "APPROVED" | "REJECTED" | "SUSPENDED";

export interface Organization {
  id: string;
  name: string;
  category: OrgCategory;
  location: string;
  description: string;
  members: number;
  establishedYear: number;
}

export interface Membership {
  id: string;
  organizationId: string;
  organizationName: string;
  category: OrgCategory;
  status: MembershipStatus;
  requestedAt: string;
}

export interface NewsPost {
  id: string;
  title: string;
  excerpt: string;
  category: "Announcement" | "Event" | "Mission" | "Reflection";
  author: string;
  publishedAt: string;
  imageUrl?: string;
}

const POSTS: NewsPost[] = [
  {
    id: "post-1",
    title: "Centenary Thanksgiving Service at the Cathedral",
    excerpt:
      "His Eminence Mor Chrysostomos Markose Metropolitan led the centenary thanksgiving Holy Qurbono, joined by clergy and faithful from across the Archdiocese.",
    category: "Event",
    author: "EAE Media Desk",
    publishedAt: "2026-05-28T09:00:00Z",
  },
  {
    id: "post-2",
    title: "New Wing Inaugurated at AGCM Karunalayam",
    excerpt:
      "A new accessible residential wing was inaugurated at AGCM Karunalayam Old Age Home, expanding care capacity for elderly residents with disabilities.",
    category: "Announcement",
    author: "Welfare Committee",
    publishedAt: "2026-05-22T14:30:00Z",
  },
  {
    id: "post-3",
    title: "Mission Outreach in North Kerala",
    excerpt:
      "The Mor Aphrem Mission Center concluded a week-long gospel outreach, distributing relief kits and conducting prayer gatherings across five villages.",
    category: "Mission",
    author: "Mission Cell",
    publishedAt: "2026-05-15T08:00:00Z",
  },
  {
    id: "post-4",
    title: "Arise, Shine — A Reflection on Isaiah 60",
    excerpt:
      "A short pastoral reflection on the EAE motto and its call to renewed service in the centenary year.",
    category: "Reflection",
    author: "Fr. Mathai Geevarghese",
    publishedAt: "2026-05-10T07:00:00Z",
  },
];

const ORGS: Organization[] = [
  {
    id: "org-1",
    name: "AGCM Karunalayam Old Age Home",
    category: "Welfare Home",
    location: "Piravom, Kerala",
    description:
      "A haven of compassion inspired by the legacy of Athunkal Geevarghese Cor-Episcopa. Offers personalized care, companionship, and a family-like environment for the elderly, with special attention to those with disabilities.",
    members: 85,
    establishedYear: 1995,
  },
  {
    id: "org-2",
    name: "St. Thomas Boys Home",
    category: "Welfare Home",
    location: "Perumbavoor, Kerala",
    description:
      "Founded in 1951 within the EAE Head Office Compound, this faith-based residential facility supports boys from underprivileged backgrounds with shelter, nutrition, education, healthcare and moral guidance.",
    members: 60,
    establishedYear: 1951,
  },
  {
    id: "org-3",
    name: "Eleos Seniors Home",
    category: "Welfare Home",
    location: "Kerala",
    description:
      "A compassionate care home for elderly women providing secure housing, nutritious meals, medical care, and emotional support in a dignified, family-like environment.",
    members: 45,
    establishedYear: 2010,
  },
  {
    id: "org-4",
    name: "EAE Archdiocese Cathedral",
    category: "Church",
    location: "Perumbavoor, Kerala",
    description:
      "The principal parish of the EAE Archdiocese under the Syriac Orthodox Patriarchate of Antioch and All the East, hosting liturgical services and community gatherings.",
    members: 1850,
    establishedYear: 1924,
  },
  {
    id: "org-5",
    name: "St. Peter's Syriac Orthodox Chapel",
    category: "Chapel",
    location: "Ernakulam, Kerala",
    description:
      "A serene chapel under the EAE Archdiocese offering daily prayers, Holy Qurbono, and spiritual retreats in the Syriac Orthodox tradition.",
    members: 240,
    establishedYear: 1968,
  },
  {
    id: "org-6",
    name: "EAE English Medium School",
    category: "Educational Institution",
    location: "Perumbavoor, Kerala",
    description:
      "An educational institution affiliated with state and central boards, fostering knowledge through observation, experience and moral habits rooted in Christian values.",
    members: 1200,
    establishedYear: 1978,
  },
  {
    id: "org-7",
    name: "Athunkal Memorial Higher Secondary",
    category: "Educational Institution",
    location: "Piravom, Kerala",
    description:
      "Named after the founder Malphono Nasiho Cor-Episcopo Geevarghese Athunkal, providing quality higher secondary education with a focus on character formation.",
    members: 950,
    establishedYear: 1985,
  },
  {
    id: "org-8",
    name: "Mor Aphrem Mission Center",
    category: "Chapel",
    location: "Kerala",
    description:
      "A mission and gospel outreach center preserving the faith and liturgy of the Syriac Orthodox Church, established 37 A.D. by St. Peter the Apostle.",
    members: 180,
    establishedYear: 2002,
  },
];

const MEMBERSHIPS_KEY = "ddims_memberships";

function delay<T>(value: T, ms = 400): Promise<T> {
  return new Promise((r) => setTimeout(() => r(value), ms));
}

export const mockApi = {
  async listOrganizations(): Promise<Organization[]> {
    return delay(ORGS);
  },
  async getOrganization(id: string): Promise<Organization | null> {
    return delay(ORGS.find((o) => o.id === id) ?? null);
  },
  async listMyMemberships(): Promise<Membership[]> {
    const raw = typeof window !== "undefined" ? localStorage.getItem(MEMBERSHIPS_KEY) : null;
    return delay(raw ? (JSON.parse(raw) as Membership[]) : []);
  },
  async requestMembership(organizationId: string): Promise<Membership> {
    const org = ORGS.find((o) => o.id === organizationId);
    if (!org) throw new Error("Organization not found");
    const raw = localStorage.getItem(MEMBERSHIPS_KEY);
    const existing: Membership[] = raw ? JSON.parse(raw) : [];
    if (existing.some((m) => m.organizationId === organizationId)) {
      throw new Error("You have already requested membership for this organization");
    }
    const m: Membership = {
      id: `mem-${Date.now()}`,
      organizationId,
      organizationName: org.name,
      category: org.category,
      status: "PENDING",
      requestedAt: new Date().toISOString(),
    };
    localStorage.setItem(MEMBERSHIPS_KEY, JSON.stringify([m, ...existing]));
    return delay(m, 600);
  },
  async listNewsPosts(): Promise<NewsPost[]> {
    return delay(POSTS);
  },
};
