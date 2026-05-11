/**
 * @fileoverview Housing Doctor application source (see docs/CODE_CONVENTIONS.md).
 * @module lib/invoice-categories
 * SPDX-License-Identifier: LicenseRef-Proprietary
 */

export const INVOICE_CATEGORY_IDS = [
  "maintenance",
  "property_tax",
  "municipal_water",
  "electricity",
  "sinking_fund",
  "parking",
  "noc_fee",
  "share_transfer",
  "insurance",
  "penalty",
  "other",
] as const;

export type InvoiceCategoryId = (typeof INVOICE_CATEGORY_IDS)[number];

export const INVOICE_CATEGORY_LABELS_EN: Record<InvoiceCategoryId, string> = {
  maintenance: "Maintenance / common charges",
  property_tax: "Property / Corporation tax",
  municipal_water: "Municipal water charges",
  electricity: "Common electricity / DG / lift",
  sinking_fund: "Sinking / major repairs fund",
  parking: "Parking / stilt charges",
  noc_fee: "NOC / transfer / documentation fee",
  share_transfer: "Share certificate / transfer",
  insurance: "Building / machinery insurance",
  penalty: "Late payment / penalty",
  other: "Other society dues",
};
