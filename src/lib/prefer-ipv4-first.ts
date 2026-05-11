/**
 * @fileoverview Side effect: prefer IPv4 DNS resolution order (avoids broken IPv6 routes for some DB hosts).
 * @module lib/prefer-ipv4-first
 * Housing Doctor — proprietary application source
 * SPDX-License-Identifier: LicenseRef-Proprietary
 */

import { setDefaultResultOrder } from "node:dns";

setDefaultResultOrder("ipv4first");
