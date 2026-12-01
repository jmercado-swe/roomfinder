// Formats 8500 as "₱8,500"
export function formatPrice(price: number): string {
  return `₱${price.toLocaleString("en-PH")}`;
}

// Formats an ISO date as "Dec 1, 2026"
export function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString("en-US", {
    timeZone: "Asia/Manila",
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}
