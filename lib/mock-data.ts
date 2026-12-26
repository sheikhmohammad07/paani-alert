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
    user: "Zainab Malik",
    email: "zainab@paanialert.org",
    initials: "ZM",
    description: "Platform health, organisations, users, and global configuration.",
    accent: "bg-ink text-white",
  },
  {
    id: "manager",
    label: "Programme Manager",
    short: "Manager",
    home: "/app/manager",
    user: "Ayesha Khan",
    email: "ayesha@saylani.org",
    initials: "AK",
    description: "What breaks most, how long repairs take, and zone performance.",
    accent: "bg-[#fff7e6] text-[#a86a05]",
  },
  {
    id: "coordinator",
    label: "Zone Coordinator",
    short: "Coordinator",
    home: "/app/coordinator",
    user: "Usman Tariq",
    email: "usman@saylani.org",
    initials: "UT",
    description: "Triage incoming reports and assign the right technician.",
    accent: "bg-mist text-ocean",
  },
  {
    id: "technician",
    label: "Field Technician",
    short: "Technician",
    home: "/app/technician",
    user: "Rafiq Ahmed",
    email: "rafiq@saylani.org",
    initials: "RA",
    description: "Today's assigned jobs, field notes, and repair verification.",
    accent: "bg-[#e7f8f1] text-[#0f7c5b]",
  },
  {
    id: "reporter",
    label: "Reporter / Public",
    short: "Reporter",
    home: "/app/report",
    user: "Sadia Noor",
    email: "sadia@example.org",
    initials: "SN",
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

export const tickets: Ticket[] = [
  {
    id: "PA-2481",
    pointId: "WP-1042",
    pointName: "Gulshan-e-Iqbal, Block 7 · Hand pump",
    zone: "Gulshan-e-Iqbal",
    category: "Leaking pipe",
    priority: "High",
    status: "in-repair",
    reporter: "Sadia Noor",
    assignee: "Rafiq Ahmed",
    created: "Today, 09:18",
    elapsed: "2h 12m",
    sla: "4h target",
    note: "Water spurting near the main tap, pressure dropped for the whole block.",
    gemini: "Damaged valve assembly",
    confidence: 82,
    parts: "Outlet valve + seal",
    timeline: [
      { title: "Fault reported", detail: "QR scan at WP-1042 · photo attached", time: "09:18", state: "done" },
      { title: "Gemini suggested likely fault", detail: "Damaged valve assembly · 82% match", time: "09:18", state: "done" },
      { title: "Repair assigned", detail: "Rafiq Ahmed · Gulshan maintenance", time: "09:26", state: "done" },
      { title: "Technician on site", detail: "Replacement in progress", time: "11:04", state: "current" },
      { title: "Fix verified & closed", detail: "Flow confirmed with after-photo", time: "Pending", state: "pending" },
    ],
  },
  {
    id: "PA-2480",
    pointId: "WP-1039",
    pointName: "Korangi Sector 9 · Public tap",
    zone: "Korangi",
    category: "Low pressure",
    priority: "Medium",
    status: "assigned",
    reporter: "Bilal Qureshi",
    assignee: "Imran Siddiqui",
    created: "Today, 08:42",
    elapsed: "2h 48m",
    sla: "6h target",
    note: "Only a trickle since last night, several households affected.",
    gemini: "Partial blockage in supply line",
    confidence: 74,
    parts: "Flushing kit",
    timeline: [
      { title: "Fault reported", detail: "Map pin at WP-1039 · photo attached", time: "08:42", state: "done" },
      { title: "Gemini suggested likely fault", detail: "Partial blockage · 74% match", time: "08:42", state: "done" },
      { title: "Repair assigned", detail: "Imran Siddiqui · Korangi team", time: "09:05", state: "current" },
      { title: "Technician on site", detail: "Awaiting arrival", time: "Pending", state: "pending" },
      { title: "Fix verified & closed", detail: "Flow confirmed with after-photo", time: "Pending", state: "pending" },
    ],
  },
  {
    id: "PA-2479",
    pointId: "WP-1018",
    pointName: "Lyari, Baghdadi · Hand pump",
    zone: "Lyari",
    category: "Pump not working",
    priority: "High",
    status: "new",
    reporter: "Hina Baloch",
    assignee: null,
    created: "Today, 10:35",
    elapsed: "35m",
    sla: "4h target",
    note: "Handle moves but no water comes out at all.",
    gemini: "Failed pump piston seal",
    confidence: 79,
    parts: "Piston seal kit",
    timeline: [
      { title: "Fault reported", detail: "QR scan at WP-1018 · photo attached", time: "10:35", state: "current" },
      { title: "Gemini suggested likely fault", detail: "Failed pump piston seal · 79% match", time: "10:35", state: "current" },
      { title: "Repair assigned", detail: "Awaiting coordinator", time: "Pending", state: "pending" },
      { title: "Technician on site", detail: "Awaiting arrival", time: "Pending", state: "pending" },
      { title: "Fix verified & closed", detail: "Flow confirmed with after-photo", time: "Pending", state: "pending" },
    ],
  },
  {
    id: "PA-2478",
    pointId: "WP-1004",
    pointName: "Orangi Town, Sector 11 · Public tap",
    zone: "Orangi",
    category: "Broken tap",
    priority: "Low",
    status: "triage",
    reporter: "Farooq Ali",
    assignee: null,
    created: "Today, 09:52",
    elapsed: "1h 18m",
    sla: "8h target",
    note: "One of the two taps is broken and wastes water onto the street.",
    gemini: "Cracked tap spindle",
    confidence: 88,
    parts: "Tap spindle + washer",
    timeline: [
      { title: "Fault reported", detail: "QR scan at WP-1004 · photo attached", time: "09:52", state: "done" },
      { title: "Gemini suggested likely fault", detail: "Cracked tap spindle · 88% match", time: "09:52", state: "current" },
      { title: "Repair assigned", detail: "Awaiting coordinator", time: "Pending", state: "pending" },
      { title: "Technician on site", detail: "Awaiting arrival", time: "Pending", state: "pending" },
      { title: "Fix verified & closed", detail: "Flow confirmed with after-photo", time: "Pending", state: "pending" },
    ],
  },
  {
    id: "PA-2477",
    pointId: "WP-1031",
    pointName: "Baldia Town, Block 3 · Hand pump",
    zone: "Baldia",
    category: "Leaking pipe",
    priority: "Medium",
    status: "on-site",
    reporter: "Mehmood Khan",
    assignee: "Sanaullah Khan",
    created: "Yesterday, 16:20",
    elapsed: "18h 30m",
    sla: "Overdue",
    note: "Water pooling around the pump base since afternoon.",
    gemini: "Loose coupling joint",
    confidence: 71,
    parts: "Coupling + gasket",
    timeline: [
      { title: "Fault reported", detail: "Map pin at WP-1031 · photo attached", time: "16:20", state: "done" },
      { title: "Gemini suggested likely fault", detail: "Loose coupling joint · 71% match", time: "16:20", state: "done" },
      { title: "Repair assigned", detail: "Sanaullah Khan · Baldia team", time: "16:45", state: "done" },
      { title: "Technician on site", detail: "Excavating coupling", time: "08:10", state: "current" },
      { title: "Fix verified & closed", detail: "Flow confirmed with after-photo", time: "Pending", state: "pending" },
    ],
  },
  {
    id: "PA-2476",
    pointId: "WP-1022",
    pointName: "Malir, Sector 8 · Public tap",
    zone: "Malir",
    category: "Low pressure",
    priority: "Low",
    status: "verified",
    reporter: "Sadia Noor",
    assignee: "Bilal Hussain",
    created: "Yesterday, 10:05",
    elapsed: "3h 14m",
    sla: "6h target",
    note: "Pressure dropped after the morning supply window.",
    gemini: "Blocked strainer",
    confidence: 85,
    parts: "Strainer cleaning",
    timeline: [
      { title: "Fault reported", detail: "QR scan at WP-1022 · photo attached", time: "10:05", state: "done" },
      { title: "Gemini suggested likely fault", detail: "Blocked strainer · 85% match", time: "10:05", state: "done" },
      { title: "Repair assigned", detail: "Bilal Hussain · Malir team", time: "10:22", state: "done" },
      { title: "Technician on site", detail: "Strainer cleaned", time: "11:40", state: "done" },
      { title: "Fix verified & closed", detail: "Flow confirmed with after-photo · 13:19", time: "13:19", state: "done" },
    ],
  },
];

export const waterPoints = [
  { id: "WP-1042", zone: "Gulshan-e-Iqbal", name: "Block 7 · Hand pump", status: "Fault", type: "Hand pump", lastCheck: "Today, 09:18", repairs: 3, qr: "PAANI-WP-1042" },
  { id: "WP-1018", zone: "Lyari", name: "Baghdadi · Hand pump", status: "Fault", type: "Hand pump", lastCheck: "Today, 10:35", repairs: 5, qr: "PAANI-WP-1018" },
  { id: "WP-1039", zone: "Korangi", name: "Sector 9 · Public tap", status: "In repair", type: "Public tap", lastCheck: "Today, 08:42", repairs: 2, qr: "PAANI-WP-1039" },
  { id: "WP-1004", zone: "Orangi", name: "Sector 11 · Public tap", status: "In triage", type: "Public tap", lastCheck: "Today, 09:52", repairs: 4, qr: "PAANI-WP-1004" },
  { id: "WP-1031", zone: "Baldia", name: "Block 3 · Hand pump", status: "In repair", type: "Hand pump", lastCheck: "Yesterday", repairs: 6, qr: "PAANI-WP-1031" },
  { id: "WP-1022", zone: "Malir", name: "Sector 8 · Public tap", status: "Flowing", type: "Public tap", lastCheck: "Today, 13:19", repairs: 1, qr: "PAANI-WP-1022" },
  { id: "WP-1009", zone: "Gulshan-e-Iqbal", name: "Block 5 · Public tap", status: "Flowing", type: "Public tap", lastCheck: "Today, 07:40", repairs: 1, qr: "PAANI-WP-1009" },
  { id: "WP-1050", zone: "Korangi", name: "Sector 2 · Hand pump", status: "Flowing", type: "Hand pump", lastCheck: "Yesterday", repairs: 2, qr: "PAANI-WP-1050" },
];

export const technicians = [
  { initials: "RA", name: "Rafiq Ahmed", zone: "Gulshan-e-Iqbal", active: 3, avg: "3.8h", status: "On site", phone: "+92 300 412 8871" },
  { initials: "IS", name: "Imran Siddiqui", zone: "Korangi", active: 2, avg: "4.2h", status: "Assigned", phone: "+92 301 558 2043" },
  { initials: "SK", name: "Sanaullah Khan", zone: "Baldia", active: 4, avg: "5.1h", status: "On site", phone: "+92 332 901 4450" },
  { initials: "BH", name: "Bilal Hussain", zone: "Malir", active: 1, avg: "3.2h", status: "Available", phone: "+92 345 227 1198" },
  { initials: "FA", name: "Farhan Ali", zone: "Lyari", active: 2, avg: "4.0h", status: "Available", phone: "+92 300 776 3312" },
];

export const organisations = [
  { name: "Saylani Water Points", type: "NGO network", city: "Karachi", zones: 6, points: 144, openTickets: 5, status: "Active", joined: "Jan 2026" },
  { name: "Karachi City Water", type: "Municipal utility", city: "Karachi", zones: 18, points: 2180, openTickets: 42, status: "Active", joined: "Mar 2026" },
  { name: "Hyderabad Water Services", type: "Municipal utility", city: "Hyderabad", zones: 7, points: 690, openTickets: 11, status: "Onboarding", joined: "Nov 2026" },
  { name: "Lahore Water Authority", type: "Municipal utility", city: "Lahore", zones: 10, points: 1420, openTickets: 0, status: "Pilot", joined: "Dec 2026" },
];

export const directoryUsers = [
  { name: "Zainab Malik", email: "zainab@paanialert.org", role: "Super Admin", org: "Paani Alert", status: "Active", last: "Just now" },
  { name: "Ayesha Khan", email: "ayesha@saylani.org", role: "Programme Manager", org: "Saylani Water Points", status: "Active", last: "12m ago" },
  { name: "Usman Tariq", email: "usman@saylani.org", role: "Zone Coordinator", org: "Saylani Water Points", status: "Active", last: "4m ago" },
  { name: "Rafiq Ahmed", email: "rafiq@saylani.org", role: "Field Technician", org: "Saylani Water Points", status: "Active", last: "2m ago" },
  { name: "Imran Siddiqui", email: "imran@saylani.org", role: "Field Technician", org: "Saylani Water Points", status: "Active", last: "28m ago" },
  { name: "Nadia Hussain", email: "nadia@karachicity.gov.pk", role: "Programme Manager", org: "Karachi City Water", status: "Active", last: "1h ago" },
  { name: "Farhan Ali", email: "farhan@saylani.org", role: "Field Technician", org: "Saylani Water Points", status: "Invited", last: "—" },
];

export const notifications = [
  { title: "New fault reported at WP-1018", body: "Sadia Noor reported a pump fault in Lyari with a photo.", time: "6m ago", tone: "alert" as const, unread: true },
  { title: "PA-2481 is in repair", body: "Rafiq Ahmed started work on the valve assembly at WP-1042.", time: "14m ago", tone: "progress" as const, unread: true },
  { title: "PA-2477 is overdue", body: "Baldia coupling repair has passed its 8h target.", time: "32m ago", tone: "alert" as const, unread: true },
  { title: "PA-2476 verified & closed", body: "Water flow confirmed at WP-1022 with an after-photo.", time: "2h ago", tone: "done" as const, unread: false },
  { title: "Gemini triage enabled", body: "Photo suggestions are active for Saylani Water Points.", time: "Yesterday", tone: "neutral" as const, unread: false },
];

export const faultBreakdown = [
  { label: "Valve / tap leak", count: 14, pct: 37, color: "bg-coral" },
  { label: "Low pressure", count: 9, pct: 24, color: "bg-amber" },
  { label: "Pump fault", count: 7, pct: 18, color: "bg-azure" },
  { label: "Pipe burst", count: 5, pct: 13, color: "bg-ocean" },
  { label: "Other", count: 3, pct: 8, color: "bg-mint" },
];

export const zonesPerformance = [
  { zone: "Gulshan-e-Iqbal", points: 28, open: 1, median: "4.1h", online: "96%" },
  { zone: "Korangi", points: 24, open: 1, median: "5.6h", online: "92%" },
  { zone: "Lyari", points: 22, open: 1, median: "3.9h", online: "95%" },
  { zone: "Orangi", points: 26, open: 1, median: "6.2h", online: "88%" },
  { zone: "Baldia", points: 24, open: 1, median: "7.4h", online: "86%" },
  { zone: "Malir", points: 20, open: 0, median: "3.2h", online: "100%" },
];
