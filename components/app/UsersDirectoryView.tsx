"use client";

import { useState } from "react";
import { Icon } from "@/components/Icons";
import { PageHeader, Panel, PointStatusBadge, DataTable, Avatar } from "@/components/app/AppPrimitives";
import { roles, type DirectoryUser } from "@/lib/mock-data";

const rolesFilter = ["All roles", ...roles.filter((r) => r.id !== "reporter").map((r) => r.label)];

export function UsersDirectoryView({ users }: { users: DirectoryUser[] }) {
  const [role, setRole] = useState("All roles");
  const [query, setQuery] = useState("");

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
      />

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
