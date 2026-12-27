export type RoleId =
  | "super-admin"
  | "manager"
  | "coordinator"
  | "technician"
  | "reporter";

export type Role = {
  id: RoleId;
  label: string;
  short: string;
  home: string;
  user: string;
  email: string;
  initials: string;
  description: string;
  accent: string;
};

export const roles: Role[] = [
  {
    id: "super-admin",
    label: "Super Admin",
    short: "Admin",
    home: "/app/super-admin",
    user: "Super Admin",
    email: "admin@paanialert.org",
    initials: "SA",
    description: "Platform health, organisations, users, and global configuration.",
    accent: "bg-ink text-white",
  },
  {
    id: "manager",
    label: "Programme Manager",
    short: "Manager",
    home: "/app/manager",
    user: "Manager",
    email: "manager@paanialert.org",
    initials: "PM",
    description: "What breaks most, how long repairs take, and zone performance.",
    accent: "bg-[#fff7e6] text-[#a86a05]",
  },
  {
    id: "coordinator",
    label: "Zone Coordinator",
    short: "Coordinator",
    home: "/app/coordinator",
    user: "Coordinator",
    email: "coordinator@paanialert.org",
    initials: "ZC",
    description: "Triage incoming reports and assign the right technician.",
    accent: "bg-mist text-ocean",
  },
  {
    id: "technician",
    label: "Field Technician",
    short: "Technician",
    home: "/app/technician",
    user: "Technician",
    email: "technician@paanialert.org",
    initials: "FT",
    description: "Today's assigned jobs, field notes, and repair verification.",
    accent: "bg-[#e7f8f1] text-[#0f7c5b]",
  },
  {
    id: "reporter",
    label: "Reporter / Public",
    short: "Reporter",
    home: "/app/report",
    user: "Reporter",
    email: "reporter@paanialert.org",
    initials: "RP",
    description: "Report a fault by QR or map and follow it until fixed.",
    accent: "bg-[#fff0ec] text-[#c8472e]",
  },
];

export function getRole(id: RoleId): Role {
  return roles.find((r) => r.id === id) ?? roles[0];
}

export type TicketStatus =
  | "new"
  | "triage"
  | "assigned"
  | "on-site"
  | "in-repair"
  | "verified";

export type Ticket = {
  id: string;
  pointId: string;
  pointName: string;
  zone: string;
  category: string;
  priority: "High" | "Medium" | "Low";
  status: TicketStatus;
  reporter: string;
  assignee: string | null;
  created: string;
  elapsed: string;
  sla: string;
  note: string;
  photoUrl: string | null;
  afterPhotoUrl: string | null;
  gemini: string;
  confidence: number;
  parts: string;
  timeline: { title: string; detail: string; time: string; state: "done" | "current" | "pending" }[];
};

export const statusMeta: Record<TicketStatus, { label: string; tone: "alert" | "progress" | "done" | "neutral" }> = {
  new: { label: "New report", tone: "alert" },
  triage: { label: "In triage", tone: "progress" },
  assigned: { label: "Assigned", tone: "neutral" },
  "on-site": { label: "On site", tone: "progress" },
  "in-repair": { label: "In repair", tone: "progress" },
  verified: { label: "Verified", tone: "done" },
};

export const tickets: Ticket[] = [];

export type WaterPoint = {
  id: string;
  zone: string;
  name: string;
  status: string;
  type: string;
  lastCheck: string;
  repairs: number;
  qr: string;
};

export const waterPoints: WaterPoint[] = [];

export type Technician = {
  initials: string;
  name: string;
  zone: string;
  active: number;
  avg: string;
  status: string;
  phone: string;
};

export const technicians: Technician[] = [];

export type Organisation = {
  name: string;
  type: string;
  city: string;
  zones: number;
  points: number;
  openTickets: number;
  status: string;
  joined: string;
};

export const organisations: Organisation[] = [];

export type DirectoryUser = {
  name: string;
  email: string;
  role: string;
  org: string;
  status: string;
  last: string;
};

export const directoryUsers: DirectoryUser[] = [];

export type NotificationItem = {
  id: number;
  title: string;
  body: string;
  time: string;
  tone: "alert" | "progress" | "done" | "neutral";
  unread: boolean;
};

export const notifications: NotificationItem[] = [];

export type FaultBreakdownItem = { label: string; count: number; pct: number; color: string };
export const faultBreakdown: FaultBreakdownItem[] = [];

export type ZonePerformance = { zone: string; points: number; open: number; median: string; online: string };
export const zonesPerformance: ZonePerformance[] = [];
