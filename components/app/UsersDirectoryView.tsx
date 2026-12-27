"use client";

import { useState } from "react";
import { Icon } from "@/components/Icons";
import { PageHeader, Panel, PointStatusBadge, DataTable, Avatar } from "@/components/app/AppPrimitives";
import { roles, type DirectoryUser, type Organisation } from "@/lib/mock-data";

const rolesFilter = ["All roles", ...roles.filter((r) => r.id !== "reporter").map((r) => r.label)];

export function UsersDirectoryView({
  users,
  organisations,
}: {
  users: DirectoryUser[];
  organisations: Organisation[];
}) {
  const [role, setRole] = useState("All roles");
  const [query, setQuery] = useState("");
  const [inviteOpen, setInviteOpen] = useState(false);
  const [invited, setInvited] = useState("");

  const rows = users.filter((u) => {
    const matchesRole = role === "All roles" || u.role === role;
    const matchesQuery = `${u.name} ${u.email} ${u.org}`.toLowerCase().includes(query.toLowerCase());
    return matchesRole && matchesQuery;
  });

  return (
    <div className="space-y-7">
      <PageHeader
        eyebrow="Super Admin · Identity"
        title="User directory"
        description="Everyone with access to Paani Alert across organisations, coordinators, technicians, and reporters."
        actions={
          <button
            type="button"
            onClick={() => setInviteOpen((v) => !v)}
            className="inline-flex h-10 items-center gap-2 rounded-full bg-ink px-5 text-[0.85rem] font-bold text-white hover:bg-ocean"
          >
            {inviteOpen ? "Close invite" : "Invite a user"}
            <Icon name="send" size={15} />
          </button>
        }
      />

      {inviteOpen ? (
        <Panel title="Invite a user (UI preview)" subtitle="No invitation is sent — preview only">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setInvited("Preview only: invitation would be queued here.");
            }}
            className="grid gap-4 md:grid-cols-[1fr_1fr_1fr_auto] md:items-end"
          >
            <div>
              <label htmlFor="inv-email" className="block text-[0.78rem] font-bold text-ink">Email</label>
              <input id="inv-email" type="email" required placeholder="name@organisation.org" className="mt-1.5 h-10 w-full rounded-xl border border-line bg-paper px-3 text-[0.85rem] outline-none focus:border-azure" />
            </div>
            <div>
              <label htmlFor="inv-role" className="block text-[0.78rem] font-bold text-ink">Role</label>
              <select id="inv-role" className="mt-1.5 h-10 w-full rounded-xl border border-line bg-paper px-3 text-[0.85rem] outline-none focus:border-azure">
                {rolesFilter.slice(1).map((r) => <option key={r}>{r}</option>)}
              </select>
            </div>
            <div>
              <label htmlFor="inv-org" className="block text-[0.78rem] font-bold text-ink">Organisation</label>
              <select id="inv-org" className="mt-1.5 h-10 w-full rounded-xl border border-line bg-paper px-3 text-[0.85rem] outline-none focus:border-azure">
                {organisations.length === 0 ? (
                  <option>No organisations yet</option>
                ) : (
                  organisations.map((o) => <option key={o.name}>{o.name}</option>)
                )}
              </select>
            </div>
            <button type="submit" className="h-10 rounded-full bg-coral px-5 text-[0.84rem] font-bold text-white hover:bg-[#e25438]">
              Preview invite
            </button>
          </form>
          {invited ? <p className="mt-4 rounded-xl bg-[#e7f8f1] px-4 py-2.5 text-[0.8rem] font-semibold text-[#0f7c5b]">{invited}</p> : null}
        </Panel>
      ) : null}

      <Panel
        title={`Users (${rows.length})`}
        subtitle="Filter by role or search by name, email, or organisation"
        padded={false}
        action={
          <div className="flex flex-wrap items-center gap-2">
            <div className="flex items-center gap-2 rounded-xl border border-line bg-paper px-3 py-2">
              <Icon name="search" size={15} />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search users"
                aria-label="Search users"
                className="w-40 bg-transparent text-[0.8rem] outline-none"
              />
            </div>
            <select
              value={role}
              onChange={(e) => setRole(e.target.value)}
              aria-label="Filter by role"
              className="h-10 rounded-xl border border-line bg-paper px-3 text-[0.8rem] font-semibold text-ink outline-none"
            >
              {rolesFilter.map((r) => <option key={r}>{r}</option>)}
            </select>
          </div>
        }
      >
        {rows.length === 0 ? (
          <div className="px-6 py-14 text-center">
            <p className="font-display text-[1.1rem] font-bold text-ink">
              {users.length === 0 ? "No users yet" : "No users match"}
            </p>
            <p className="mt-2 text-[0.86rem] text-muted">
              {users.length === 0
                ? "Anyone who signs up appears here with their chosen role."
                : "Try a different role filter or search term."}
            </p>
          </div>
        ) : (
          <DataTable
            headers={["User", "Role", "Organisation", "Status", "Last active"]}
            rows={rows.map((u) => [
              <span key="u" className="flex items-center gap-2.5">
                <Avatar initials={u.name.split(" ").map((p) => p[0]).join("").slice(0, 2).toUpperCase()} tone="bg-mist text-ocean" size="sm" />
                <span>
                  <span className="block font-bold">{u.name}</span>
                  <span className="block font-mono text-[0.64rem] text-muted">{u.email}</span>
                </span>
              </span>,
              <span key="r" className="font-semibold">{u.role}</span>,
              <span key="o" className="text-muted">{u.org}</span>,
              <PointStatusBadge key="s" status={u.status} />,
              <span key="l" className="font-mono text-muted">{u.last}</span>,
            ])}
          />
        )}
      </Panel>
    </div>
  );
}
