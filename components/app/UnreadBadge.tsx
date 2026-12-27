import { listNotifications } from "@/lib/db/queries";
import { getSessionUser } from "@/lib/db/session";

/**
 * Unread-indicator dot for the app header. Rendered as a server component and
 * passed into the client shell so the shell itself stays static.
 */
export async function UnreadBadge() {
  let hasUnread = false;
  try {
    const user = await getSessionUser();
    const list = await listNotifications(user?.id ?? null);
    hasUnread = list.some((n) => n.unread);
  } catch {
    return null;
  }
  if (!hasUnread) return null;
  return <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-coral" />;
}
