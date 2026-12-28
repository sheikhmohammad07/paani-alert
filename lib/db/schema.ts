import {
  bigserial,
  boolean,
  index,
  integer,
  jsonb,
  pgSequence,
  pgTable,
  text,
  timestamp,
  uuid,
} from "drizzle-orm/pg-core";

/**
 * Application schema for Paani Alert.
 *
 * Auth users/sessions live in the `neon_auth` schema (Managed Better Auth);
 * `profiles` links an auth user to their workspace role.
 */

export const demoRequests = pgTable("demo_requests", {
  id: bigserial("id", { mode: "number" }).primaryKey(),
  name: text("name").notNull(),
  email: text("email").notNull(),
  organisation: text("organisation"),
  points: text("points"),
  interests: text("interests").array().notNull().default([]),
  notes: text("notes"),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export const organisations = pgTable("organisations", {
  id: text("id").primaryKey(),
  name: text("name").notNull(),
  type: text("type").notNull(),
  city: text("city").notNull(),
  status: text("status").notNull().default("Active"),
  joinedAt: timestamp("joined_at", { withTimezone: true }).notNull().defaultNow(),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export const profiles = pgTable(
  "profiles",
  {
    userId: uuid("user_id").primaryKey(),
    name: text("name").notNull(),
    email: text("email").notNull(),
    role: text("role").notNull().default("reporter"),
    organisationId: text("organisation_id").references(() => organisations.id, {
      onDelete: "set null",
    }),
    zone: text("zone"),
    phone: text("phone"),
    preferences: jsonb("preferences").$type<Record<string, boolean>>().notNull().default({}),
    status: text("status").notNull().default("Active"),
    lastActiveAt: timestamp("last_active_at", { withTimezone: true }).notNull().defaultNow(),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [index("profiles_org_idx").on(t.organisationId)]
);

export const ticketSeq = pgSequence("ticket_seq", { startWith: 1, minValue: 1 });
export const pointSeq = pgSequence("point_seq", { startWith: 1, minValue: 1 });

export const waterPoints = pgTable(
  "water_points",
  {
    id: text("id").primaryKey(),
    organisationId: text("organisation_id").references(() => organisations.id, {
      onDelete: "set null",
    }),
    zone: text("zone").notNull(),
    name: text("name").notNull(),
    type: text("type").notNull().default("Public tap"),
    status: text("status").notNull().default("Flowing"),
    qrCode: text("qr_code").notNull(),
    repairs: integer("repairs").notNull().default(0),
    lastCheckAt: timestamp("last_check_at", { withTimezone: true }),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [index("water_points_zone_idx").on(t.zone)]
);

export const tickets = pgTable(
  "tickets",
  {
    id: text("id").primaryKey(),
    waterPointId: text("water_point_id")
      .notNull()
      .references(() => waterPoints.id, { onDelete: "restrict" }),
    zone: text("zone").notNull(),
    category: text("category").notNull(),
    priority: text("priority").notNull().default("Medium"),
    status: text("status").notNull().default("new"),
    reporterName: text("reporter_name"),
    reporterPhone: text("reporter_phone"),
    note: text("note"),
    photoUrl: text("photo_url"),
    afterPhotoUrl: text("after_photo_url"),
    geminiSuggestion: text("gemini_suggestion"),
    geminiConfidence: integer("gemini_confidence"),
    parts: text("parts"),
    assigneeId: uuid("assignee_id"),
    slaHours: integer("sla_hours").notNull().default(8),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
    verifiedAt: timestamp("verified_at", { withTimezone: true }),
  },
  (t) => [
    index("tickets_status_idx").on(t.status),
    index("tickets_point_idx").on(t.waterPointId),
    index("tickets_assignee_idx").on(t.assigneeId),
  ]
);

export const ticketEvents = pgTable(
  "ticket_events",
  {
    id: bigserial("id", { mode: "number" }).primaryKey(),
    ticketId: text("ticket_id")
      .notNull()
      .references(() => tickets.id, { onDelete: "cascade" }),
    title: text("title").notNull(),
    detail: text("detail").notNull(),
    state: text("state").notNull().default("pending"),
    occurredAt: timestamp("occurred_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [index("ticket_events_ticket_idx").on(t.ticketId)]
);

export const notifications = pgTable(
  "notifications",
  {
    id: bigserial("id", { mode: "number" }).primaryKey(),
    userId: uuid("user_id"),
    title: text("title").notNull(),
    body: text("body").notNull(),
    tone: text("tone").notNull().default("neutral"),
    read: boolean("read").notNull().default(false),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [index("notifications_user_idx").on(t.userId)]
);

export type Organisation = typeof organisations.$inferSelect;
export type Profile = typeof profiles.$inferSelect;
export type WaterPoint = typeof waterPoints.$inferSelect;
export type Ticket = typeof tickets.$inferSelect;
export type TicketEvent = typeof ticketEvents.$inferSelect;
export type Notification = typeof notifications.$inferSelect;
