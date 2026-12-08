/**
 * Server-Side Default-Deny RBAC Middleware (TypeScript / Cloudflare Workers / Next.js)
 * ------------------------------------------------------------------------------------
 * Ensures sensitive fields (supplier cost, internal margins, executive analytics)
 * are never returned unless the authenticated session explicitly holds the permission.
 */

export type RoleCode = "ADMIN" | "SALES" | "FINANCE" | "INVESTOR";

export interface SessionContext {
  userId: string;
  role: RoleCode;
  permissions: ReadonlySet<string>;
}

export function hasPermission(session: SessionContext | null, required: string): boolean {
  if (!session) return false;
  return session.permissions.has(required);
}

export function assertPermission(session: SessionContext | null, required: string): void {
  if (!hasPermission(session, required)) {
    const err = new Error(`Forbidden: missing permission '${required}'`);
    (err as Error & { status?: number }).status = 403;
    throw err;
  }
}

export interface InventoryItemInternal {
  sku: string;
  title: string;
  category: string;
  dimensionsCm: string;
  publicStatus: "READY" | "SOLD";
  askPrice: number;
  supplierCost: number;
  supplierCode: string;
}

/**
 * Strip cost & supplier fields on the server before serializing JSON to non-privileged roles.
 */
export function sanitizeInventoryForRole(
  item: InventoryItemInternal,
  session: SessionContext | null
): Record<string, unknown> {
  const base = {
    sku: item.sku,
    title: item.title,
    category: item.category,
    dimensionsCm: item.dimensionsCm,
    publicStatus: item.publicStatus,
    askPrice: item.askPrice,
  };

  if (hasPermission(session, "inventory.read_cost")) {
    return {
      ...base,
      supplierCost: item.supplierCost,
      supplierCode: item.supplierCode,
    };
  }
  return base;
}
