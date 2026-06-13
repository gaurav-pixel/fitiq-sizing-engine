import {
  CustomerAction,
  ConditionGrade,
  GreenCreditsBreakdown,
  GreenCreditsRedemption,
} from '../types';

// ── Formula constants ──────────────────────────────────────────────────────────

const ACTION_BASE: Record<CustomerAction, number> = {
  local_pickup:      60,
  second_life_buy:   80,
  return_intercept:  40,
  fitiq_guided:      10,
  donate:           120,
  recycle:          100,
};

const ACTION_MULTIPLIER: Record<CustomerAction, number> = {
  local_pickup:     1.5,
  second_life_buy:  2.0,
  return_intercept: 1.2,
  fitiq_guided:     1.0,
  donate:           2.5,
  recycle:          2.2,
};

const GRADE_BONUS: Record<ConditionGrade, number> = {
  'A+': 50,
  'A':  30,
  'B':  15,
  'C':  5,
};

// CO2 saved (kg) per action — based on avg Indian logistics emission data
const CO2_BY_ACTION: Record<CustomerAction, number> = {
  local_pickup:     3.2,   // avoided last-mile van delivery
  second_life_buy:  4.8,   // avoided manufacturing + long-haul shipping
  return_intercept: 2.1,   // avoided reverse courier trip
  fitiq_guided:     0.6,   // avoided potential future return
  donate:           5.5,   // full lifecycle extension
  recycle:          4.0,   // material recovery value
};

// ── Core formula ───────────────────────────────────────────────────────────────
//
// totalCredits = round(
//   (BASE + mrpBonus + distanceBonus + gradeBonus) × actionMultiplier
// )
//
// mrpBonus     = floor(mrp / 500)           — 1 credit per ₹500 of MRP, capped at 100
// distanceBonus = max(0, 30 - distanceKm*3) — closer pickup = more credits, 0 beyond 10 km
// gradeBonus   = GRADE_BONUS[grade]
// co2SavedKg   = CO2_BY_ACTION[action] + distanceFactor
// redemptionValue = totalCredits × 0.50     — 1 credit = ₹0.50

export function calculateGreenCredits(
  action: CustomerAction,
  mrp: number,
  distanceKm: number,
  grade: ConditionGrade = 'A'
): GreenCreditsBreakdown {
  const baseCredits = ACTION_BASE[action];
  const mrpBonus = Math.min(Math.floor(mrp / 500), 100);
  const distanceBonus = Math.max(0, Math.round(30 - distanceKm * 3));
  const gradeBonus = GRADE_BONUS[grade];
  const actionMultiplier = ACTION_MULTIPLIER[action];

  const rawTotal = (baseCredits + mrpBonus + distanceBonus + gradeBonus) * actionMultiplier;
  const totalCredits = Math.round(rawTotal);

  const distanceFactor = distanceKm < 5 ? 1.2 : distanceKm < 10 ? 0.8 : 0.4;
  const co2SavedKg = parseFloat((CO2_BY_ACTION[action] * distanceFactor).toFixed(1));

  const redemptionValue = parseFloat((totalCredits * 0.5).toFixed(0));

  return {
    baseCredits,
    mrpBonus,
    distanceBonus,
    gradeBonus,
    actionMultiplier,
    totalCredits,
    co2SavedKg,
    redemptionValue,
  };
}

// ── Redemption catalogue ───────────────────────────────────────────────────────

export function getRedemptionOptions(currentCredits: number): GreenCreditsRedemption[] {
  const options: Omit<GreenCreditsRedemption, 'isUnlocked'>[] = [
    { type: 'status_badge',     tierName: '🌱 Seedling',    label: 'Sustainability Advocate',       creditsRequired: 0,    perks: ['Profile badge on reviews'] },
    { type: 'early_access',     tierName: '🌿 Sprout',      label: 'Early Access',                  creditsRequired: 100,  perks: ['30 min head start on Lightning Deals', 'Green packaging preference'] },
    { type: 'service_priority', tierName: '🌳 Canopy',      label: 'Verified Green Buyer',          creditsRequired: 300,  perks: ['"Verified Green Buyer" review badge', 'Priority customer service', 'Free same-day Locale pickup'] },
    { type: 'seller_invite',    tierName: '🌍 Guardian',    label: 'Amazon Locale Seller',          creditsRequired: 600,  perks: ['Invite-only Locale Seller privileges', '2% cashback on second-life', 'City Green Leaderboard'] },
    { type: 'vip_experience',   tierName: '♻️ Circulaire',  label: 'Sustainability Champion',       creditsRequired: 1000, perks: ['Amazon Vine free products for review', 'Annual LinkedIn certificate', 'Tree planted in your name'] },
  ];

  return options.map(o => ({ ...o, isUnlocked: currentCredits >= o.creditsRequired }));
}
