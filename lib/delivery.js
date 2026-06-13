// -----------------------------------------------------------------------
// DELIVERY CHARGE CONFIGURATION
// -----------------------------------------------------------------------
// Edit the numbers below any time to change your delivery pricing.
// No coding knowledge needed beyond changing these numbers.
//
// HOW IT WORKS:
// 1. Every Indian state/UT is grouped into a "zone".
// 2. Each zone has TWO delivery rates:
//      - "below"  -> charged when the order subtotal is LESS than FREE_DELIVERY_THRESHOLD
//      - "above"  -> charged when the order subtotal is GREATER THAN OR EQUAL TO it
//
// Example with the defaults below:
//   Order subtotal = Rs. 250, delivery to Andhra Pradesh (local zone)
//      -> subtotal < 399, so charge = zones.local.below = Rs. 30
//
//   Order subtotal = Rs. 500, delivery to Maharashtra (zone2)
//      -> subtotal >= 399, so charge = zones.zone2.above = Rs. 40
// -----------------------------------------------------------------------

// The order value at/above which the cheaper "above" delivery rate applies
export const FREE_DELIVERY_THRESHOLD = 399;

// Delivery rates per zone (in Rupees)
export const ZONE_RATES = {
  local: { below: 30, above: 0, label: "Local (Andhra Pradesh)" },
  zone1: { below: 50, above: 20, label: "Nearby States" },
  zone2: { below: 70, above: 40, label: "Rest of India" },
  remote: { below: 130, above: 90, label: "Remote / North-East / Islands" },
};

// Map every Indian state & union territory to a zone.
// CHANGE "local" below to YOUR home state for cheapest local rates.
export const STATE_ZONE_MAP = {
  "Andhra Pradesh": "local",

  Telangana: "zone1",
  "Tamil Nadu": "zone1",
  Karnataka: "zone1",
  Kerala: "zone1",
  Odisha: "zone1",
  Puducherry: "zone1",

  Maharashtra: "zone2",
  "Madhya Pradesh": "zone2",
  Chhattisgarh: "zone2",
  Goa: "zone2",
  Gujarat: "zone2",
  Rajasthan: "zone2",
  "Uttar Pradesh": "zone2",
  "Uttarakhand": "zone2",
  Bihar: "zone2",
  Jharkhand: "zone2",
  "West Bengal": "zone2",
  Delhi: "zone2",
  Punjab: "zone2",
  Haryana: "zone2",
  "Himachal Pradesh": "zone2",
  Chandigarh: "zone2",

  "Jammu and Kashmir": "remote",
  Ladakh: "remote",
  "Andaman and Nicobar Islands": "remote",
  Lakshadweep: "remote",
  "Arunachal Pradesh": "remote",
  Assam: "remote",
  Manipur: "remote",
  Meghalaya: "remote",
  Mizoram: "remote",
  Nagaland: "remote",
  Sikkim: "remote",
  Tripura: "remote",
};

// List used to populate the state dropdown on the checkout page
export const INDIAN_STATES = Object.keys(STATE_ZONE_MAP).sort();

/**
 * Calculate the delivery charge for an order.
 * @param {number} subtotal - sum of (price * qty) for all cart items
 * @param {string} state - the customer's selected Indian state
 * @returns {number} delivery charge in Rupees
 */
export function calculateDelivery(subtotal, state) {
  const zoneKey = STATE_ZONE_MAP[state] || "zone2";
  const rates = ZONE_RATES[zoneKey] || ZONE_RATES.zone2;
  return subtotal >= FREE_DELIVERY_THRESHOLD ? rates.above : rates.below;
}
