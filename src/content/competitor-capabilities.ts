/**
 * @fileoverview Housing Doctor application source (see docs/CODE_CONVENTIONS.md).
 * @module content/competitor-capabilities
 * SPDX-License-Identifier: LicenseRef-Proprietary
 */

/**
 * High-level parity notes vs common society-management platforms (India + gate-app adjacency).
 * Not exhaustive; use for product roadmap prioritization.
 */
export const competitorCapabilityAreas = [
  {
    area: "Billing & collections",
    examples: [
      "ApnaComplex: auto maintenance runs, payment gateways, defaulter lists, aging",
      "ADDA / ApartmentADDA: batch invoices, receipts, partial settlements",
      "MyGate / NoBrokerHood: collections adjacent to gate and resident app",
    ],
    inHousingDoctor: ["Dues notices + email (Resend)", "Partial/paid via payment ledger", "CSV exports"],
  },
  {
    area: "Accounting & bank reco",
    examples: [
      "Tally / Busy exports, bank statement import, budget heads, auditor closing packs",
      "Platform-native ledgers in larger CHS SaaS bundles",
    ],
    inHousingDoctor: ["Payment allocations per invoice (foundation)"],
  },
  {
    area: "Documents & compliance",
    examples: [
      "Central document vault, AGM minutes, bye-laws, NOCs, flat deeds (varies by vendor)",
      "RWA / CHS templates and e-filing adjacency in some products",
    ],
    inHousingDoctor: ["Vault uploads with scan-status field + policy copy"],
  },
  {
    area: "Operations",
    examples: [
      "Helpdesk / ticketing, amenities booking, parking, asset registry",
      "Visitor + gate management (often separate from pure society ERP)",
    ],
    inHousingDoctor: ["Register modules: complaints, notices, meetings, vendors"],
  },
  {
    area: "Governance",
    examples: ["AGM/SGM workflows, elections, e-voting integrations, motion tracking"],
    inHousingDoctor: ["Meeting/election register rows + expert routing"],
  },
  {
    area: "Communications",
    examples: [
      "Notice boards, SMS/WhatsApp/push digests, polls, community forums",
      "Broadcast templates and read-receipt expectations in mature tools",
    ],
    inHousingDoctor: ["Invoice emails; notices as structured register"],
  },
  {
    area: "Security & audit",
    examples: [
      "Role matrices (treasurer vs auditor vs guard), IP allowlists in enterprise tiers",
      "Export controls and long-retention audit logs",
    ],
    inHousingDoctor: ["Session cookie, audit_events, role-based exports"],
  },
] as const;
