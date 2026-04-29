/** rental-core REST API — placeholder.
 *
 *  TODO: implement routes for the actions listed in
 *  docs/internet-products/01-todo.md §1.x for this plugin. */

import { Hono, requireAuth } from "@gutu-host";

export const rentalCoreRoutes = new Hono();
rentalCoreRoutes.use("*", requireAuth);

rentalCoreRoutes.get("/", (c) => c.json({
  plugin: "rental-core",
  status: "scaffold",
  resources: ["rental.assets","rental.availability","rental.reservations","rental.agreements","rental.deposits","rental.checkout-inspections","rental.checkin-inspections","rental.damage-claims","rental.late-fees","rental.maintenance-blocks"],
}));
