/**
 * @fileoverview Housing Doctor application source (see docs/CODE_CONVENTIONS.md).
 * @module lib/dashboard-types
 * SPDX-License-Identifier: LicenseRef-Proprietary
 */

export type DashboardSession = {
  memberId: string;
  email: string;
  role: string;
  societyId: string;
  contextSocietyId: string;
};
