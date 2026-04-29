/** Host-plugin contribution for rental-core.
 *
 *  Rentable assets, reservations, deposits, inspections, damage claims, late fees.
 *
 *  STATUS: scaffold-only. Resources declared; actions/events/jobs/
 *  workflows TODO. Reference implementation lives in
 *  gutu-plugin-entitlements-core. */

import type { HostPlugin } from "@gutu-host/plugin-contract";
import { migrate } from "./db/migrate";
import { rentalCoreRoutes } from "./routes/rental-core";

export const hostPlugin: HostPlugin = {
  id: "rental-core",
  version: "1.0.0",
  manifest: {
    label: "Rentals",
    description: "Rentable assets, reservations, deposits, inspections, damage claims, late fees.",
    icon: "KeyRound",
    vendor: "gutu",
    permissions: ["db.read", "db.write", "audit.write"],
  },
  dependsOn: ["auth-core"],
  resources: [
      "rental.assets",
      "rental.availability",
      "rental.reservations",
      "rental.agreements",
      "rental.deposits",
      "rental.checkout-inspections",
      "rental.checkin-inspections",
      "rental.damage-claims",
      "rental.late-fees",
      "rental.maintenance-blocks"
  ],
  migrate,
  routes: [
    { mountPath: "/rental", router: rentalCoreRoutes },
  ],
  health: async () => ({ ok: true }),
};

export * from "./lib";
