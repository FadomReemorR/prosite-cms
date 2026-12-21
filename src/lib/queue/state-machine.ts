export type SiteStatus = "queued" | "provisioning" | "active" | "suspended" | "failed";
export type PaymentStatus = "pending_transfer" | "paid" | "rejected" | "expired";

const ALLOWED: Record<SiteStatus, SiteStatus[]> = {
  queued: ["provisioning", "failed", "suspended"],
  provisioning: ["active", "failed", "queued"],
  active: ["suspended", "queued"],
  suspended: ["active", "queued"],
  failed: ["queued", "provisioning"],
};

export function canTransitionSite(current: SiteStatus, next: SiteStatus): boolean {
  return ALLOWED[current].includes(next);
}

export function canActivateSite(paymentStatus: PaymentStatus): boolean {
  return paymentStatus === "paid";
}
