import { createBrowserRouter, createHashRouter, Navigate } from "react-router"
const createRouter = import.meta.env.VITE_HASH_ROUTER ? createHashRouter : createBrowserRouter

/*
 * EXTRIA Customer Portal (web). This repo opens only the customer side:
 * sign-in, sign-up from the invitation and the customer website.
 * The EXTRIA admin and the other apps live in their own repos.
 */
const P = async () => await import("@/phase2/external/customerPages")
const M = async () => await import("@/phase2/external/customerMore")

export const router = createRouter([
  { path: "/", element: <Navigate to="/portal/customer/login" replace /> },
  { path: "/portal/customer/login", lazy: async () => ({ Component: (await P()).CustomerLogin }) },
  { path: "/portal/customer/forgot", lazy: async () => ({ Component: (await P()).CustomerForgot }) },
  { path: "/portal/customer/signup", lazy: async () => ({ Component: (await P()).CustomerSignup }) },
  {
    path: "/portal/customer",
    lazy: async () => ({ Component: (await import("@/phase2/external/customerKit")).CustomerLayout }),
    children: [
      { index: true, lazy: async () => ({ Component: (await P()).CustomerHome }) },
      { path: "book", lazy: async () => ({ Component: (await M()).CustomerBook }) },
      { path: "deliveries", lazy: async () => ({ Component: (await P()).CustomerDeliveries }) },
      { path: "deliveries/:id", lazy: async () => ({ Component: (await P()).CustomerDelivery }) },
      { path: "tracking", lazy: async () => ({ Component: (await P()).CustomerTracking }) },
      { path: "rooms", lazy: async () => ({ Component: (await P()).CustomerRooms }) },
      { path: "rooms/:id", lazy: async () => ({ Component: (await P()).CustomerRooms }) },
      { path: "emails", lazy: async () => ({ Component: (await M()).CustomerEmails }) },
      { path: "emails/:id", lazy: async () => ({ Component: (await M()).CustomerEmail }) },
      { path: "alerts", lazy: async () => ({ Component: (await P()).CustomerAlerts }) },
      { path: "calls", lazy: async () => ({ Component: (await P()).CustomerCalls }) },
      { path: "calls/:id", lazy: async () => ({ Component: (await P()).CustomerCallDetail }) },
      { path: "invoices", lazy: async () => ({ Component: (await M()).CustomerInvoices }) },
      { path: "invoices/:id", lazy: async () => ({ Component: (await M()).CustomerInvoice }) },
      { path: "sites", lazy: async () => ({ Component: (await M()).CustomerSites }) },
      { path: "sites/:id", lazy: async () => ({ Component: (await M()).CustomerSite }) },
      { path: "team", lazy: async () => ({ Component: (await M()).CustomerTeam }) },
      { path: "team/role/:id", lazy: async () => ({ Component: (await M()).CustomerRole }) },
      { path: "team/:id", lazy: async () => ({ Component: (await M()).CustomerMember }) },
      { path: "account", lazy: async () => ({ Component: (await M()).CustomerAccount }) },
      { path: "support", lazy: async () => ({ Component: (await M()).CustomerSupport }) },
      { path: "support/:id", lazy: async () => ({ Component: (await M()).CustomerTicket }) },
    ],
  },
  { path: "*", element: <Navigate to="/portal/customer/login" replace /> },
])
