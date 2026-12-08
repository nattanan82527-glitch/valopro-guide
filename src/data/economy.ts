export interface WeaponPrice {
  name: string;
  price: number;
  type: string;
}

export const WEAPON_PRICES: WeaponPrice[] = [
  { name: 'Classic', price: 0, type: 'ปืนพก' },
  { name: 'Shorty', price: 300, type: 'ปืนพก' },
  { name: 'Frenzy', price: 450, type: 'ปืนพก' },
  { name: 'Ghost', price: 500, type: 'ปืนพก' },
  { name: 'Bandit', price: 600, type: 'ปืนพก' },
  { name: 'Sheriff', price: 800, type: 'ปืนพก' },
  { name: 'Marshal', price: 950, type: 'สไนเปอร์' },
  { name: 'Bucky', price: 850, type: 'ลูกซอง' },
  { name: 'Stinger', price: 1100, type: 'SMG' },
  { name: 'Spectre', price: 1600, type: 'SMG' },
  { name: 'Ares', price: 1600, type: 'ปืนกล' },
  { name: 'Judge', price: 1850, type: 'ลูกซอง' },
  { name: 'Bulldog', price: 2050, type: 'ไรเฟิล' },
  { name: 'Guardian', price: 2250, type: 'ไรเฟิล' },
  { name: 'Outlaw', price: 2400, type: 'สไนเปอร์' },
  { name: 'Vandal', price: 2900, type: 'ไรเฟิล' },
  { name: 'Phantom', price: 2900, type: 'ไรเฟิล' },
  { name: 'Warden', price: 2900, type: 'ไรเฟิล' },
  { name: 'Odin', price: 3200, type: 'ปืนกล' },
  { name: 'Operator', price: 4700, type: 'สไนเปอร์' },
];

export const SHIELD_PRICES = {
  light: 400,
  regen: 650,
  heavy: 1000,
} as const;

export const CREDIT_RULES = [
  { label: 'ชนะรอบ', labelEn: 'Round win', value: '+3,000', detail: 'ได้รับเท่ากันทุกคนในทีมที่ชนะ', detailEn: 'Awarded to every player on the winning team.' },
  { label: 'แพ้รอบแรกในชุดที่แพ้ติดกัน', labelEn: 'First consecutive loss', value: '+1,900', detail: 'เมื่อทีมเพิ่งเริ่มแพ้ต่อเนื่อง', detailEn: 'Paid when the team starts a loss streak.' },
  { label: 'แพ้รอบที่ 2 ติดต่อกัน', labelEn: 'Second consecutive loss', value: '+2,400', detail: 'เพิ่มขึ้นเพื่อช่วยให้ทีมกลับมาตั้งตัว', detailEn: 'Increased loss bonus to help the team recover.' },
  { label: 'แพ้รอบที่ 3 ติดต่อกันขึ้นไป', labelEn: 'Third consecutive loss or more', value: '+2,900', detail: 'โบนัสแพ้สูงสุดในโหมดปกติ', detailEn: 'Maximum standard loss bonus.' },
  { label: 'ฆ่าศัตรู 1 คน', labelEn: 'Per enemy kill', value: '+200', detail: 'นับแยกตามจำนวนคิลของผู้เล่น', detailEn: 'Awarded individually for each kill.' },
  { label: 'วาง Spike สำเร็จ', labelEn: 'Successful Spike plant', value: '+300', detail: 'ได้รับทุกคนในทีมบุก แม้สุดท้ายจะแพ้รอบ', detailEn: 'All attackers receive this, even if the round is lost.' },
  { label: 'Defuse Spike สำเร็จ', labelEn: 'Successful Spike defuse', value: '+0', detail: 'การปลด Spike ไม่ได้ให้เครดิตพิเศษเพิ่มจากโบนัสชนะรอบ', detailEn: 'Defusing does not grant extra credits beyond the round-win bonus.' },
];

export type RoundResult = 'win' | 'loss';
export type Side = 'attack' | 'defense';

export interface RoundSettings {
  result: RoundResult;
  spend: number | null;
  kills: number;
  planted: boolean;
  lowLossPayout: boolean;
}

export interface RoundState {
  credits: number;
  lossStreak: number;
}

export interface PayoutProjection {
  payout: number;
  nextCredits: number;
  nextLossStreak: number;
  baseReward: number;
  killReward: number;
  plantReward: number;
}

export function lossReward(lossStreakBefore: number): number {
  if (lossStreakBefore === 0) return 1900;
  if (lossStreakBefore === 1) return 2400;
  return 2900;
}

export function suggestedSpend(credits: number, roundNumber: number): number {
  if (roundNumber === 12) return credits;
  if (roundNumber === 1) return Math.min(credits, 800);
  if (credits >= 4500) return 4500;
  if (credits >= 3900) return 3900;
  if (credits >= 3050) return 3050;
  if (credits >= 2600) return 2600;
  if (credits >= 2450) return 2450;
  if (credits >= 1500) return 1500;
  if (credits >= 950) return 950;
  if (credits >= 800) return 800;
  return 0;
}

export type BuyType = 'PISTOL ROUND' | 'BONUS' | 'FULL BUY' | 'HALF BUY' | 'SAVE';

export function getBuyType(credits: number, roundNumber: number, bonusRound: boolean): BuyType {
  if (roundNumber === 1) return 'PISTOL ROUND';
  if (bonusRound) return 'BONUS';
  if (credits >= 3900) return 'FULL BUY';
  if (credits >= 2050) return 'HALF BUY';
  return 'SAVE';
}

export function loadoutAdvice(credits: number, roundNumber: number, bonusRound: boolean, language: 'th' | 'en' = 'th'): string {
  if (roundNumber === 1) {
    return language === 'th'
      ? 'PISTOL ROUND — ใช้ Classic คู่กับเกราะหรือสกิลที่จำเป็น หรือเลือก Ghost / Sheriff ตามความถนัด อย่าใช้เงินจนไม่มีสกิลสำคัญ'
      : 'PISTOL ROUND — Use Classic with essential utility or choose Ghost / Sheriff based on your aim. Keep enough credits for key abilities.';
  }
  if (roundNumber === 3 && bonusRound) {
    return language === 'th'
      ? 'BONUS — ถ้าชนะรอบ 1 และ 2 ให้ใช้ปืนที่ซื้อไว้ต่อ เช่น Spectre, Bulldog หรือ Marshal แล้วเติมเกราะและสกิลเท่าที่จำเป็น ไม่ต้องรีบเปลี่ยนเป็นไรเฟิล'
      : 'BONUS — After winning rounds 1 and 2, keep your Spectre, Bulldog, or Marshal. Add armor and utility as needed instead of forcing rifles.';
  }
  if (roundNumber === 12) {
    const label = getBuyType(credits, roundNumber, bonusRound);
    return language === 'th'
      ? `${label} — รอบสุดท้ายของครึ่งเกม ใช้เครดิตที่มีให้คุ้มที่สุด ซื้อปืน เกราะ และสกิลตามงบ เพราะครึ่งใหม่จะเริ่มที่ 800 เครดิต`
      : `${label} — Final round of the half. Spend your available credits efficiently on weapons, armor, and utility; the next half starts at 800 credits.`;
  }
  if (credits >= 4500) {
    return language === 'th'
      ? 'FULL BUY — Vandal / Phantom 2,900 + เกราะหนัก 1,000 และเหลือเครดิตสำหรับสกิล ควรซื้อให้พร้อมกันทั้งทีม'
      : 'FULL BUY — Vandal / Phantom (2,900) + Heavy Shields (1,000), with credits left for utility. Coordinate the purchase as a team.';
  }
  if (credits >= 3900) {
    return language === 'th'
      ? 'FULL BUY — ซื้อ Vandal / Phantom 2,900 + เกราะหนัก 1,000 หากสกิลไม่พอให้คุยกับทีมและปรับงบพร้อมกัน'
      : 'FULL BUY — Buy Vandal / Phantom (2,900) + Heavy Shields (1,000). Coordinate utility spending with your team.';
  }
  if (credits >= 3050) {
    return language === 'th'
      ? 'HALF BUY — เลือก Bulldog 2,050 หรือ Guardian 2,250 พร้อมเกราะตามงบ และเหลือเงินซื้อสกิลเท่าที่จำเป็น'
      : 'HALF BUY — Consider Bulldog (2,050) or Guardian (2,250), add armor within budget, and keep some utility.';
  }
  if (credits >= 2600) {
    return language === 'th'
      ? 'HALF BUY — เลือก Spectre 1,600 + เกราะหนัก 1,000 หรือ Bulldog + เกราะเบา แล้วซื้อสกิลเท่าที่เหลือ'
      : 'HALF BUY — Choose Spectre (1,600) + Heavy Shields (1,000), or Bulldog + Light Shields. Spend remaining credits on utility.';
  }
  if (credits >= 2050) {
    return language === 'th'
      ? 'HALF BUY — เลือก Bulldog 2,050 หรือ Stinger / Spectre ตามเงินที่เหลือ อาจลดระดับเกราะเพื่อเก็บสกิล'
      : 'HALF BUY — Choose Bulldog (2,050) or an SMG based on your remaining credits. Consider lighter armor to afford utility.';
  }
  if (credits >= 950) {
    return language === 'th'
      ? 'SAVE — ใช้ Marshal 950 หรือ Sheriff 800 ในกรณีจำเป็น หรือเก็บเงินและใช้ Classic เพื่อกลับมาซื้อพร้อมทีมรอบหน้า'
      : 'SAVE — Use Marshal (950) or Sheriff (800) only when needed, or keep the Classic and save for a coordinated next-round buy.';
  }
  return language === 'th'
    ? 'SAVE — ใช้ Classic ฟรี ซื้อเฉพาะสกิลที่จำเป็น และเก็บเครดิตเพื่อให้ทีมซื้อพร้อมกันในรอบหน้า'
    : 'SAVE — Keep the free Classic, buy only essential utility, and save so the team can buy together next round.';
}

export function projectPayout(
  state: RoundState,
  round: RoundSettings,
  side: Side,
  result: RoundResult,
): PayoutProjection {
  const baseReward = result === 'win'
    ? 3000
    : round.lowLossPayout
      ? 1000
      : lossReward(state.lossStreak);
  const killReward = Math.max(0, Math.min(5, round.kills)) * 200;
  const plantReward = side === 'attack' && round.planted ? 300 : 0;
  const nextLossStreak = result === 'win' ? 0 : state.lossStreak + 1;
  const nextCredits = Math.min(9000, Math.max(0, state.credits) + baseReward + killReward + plantReward);
  return {
    payout: baseReward + killReward + plantReward,
    nextCredits,
    nextLossStreak,
    baseReward,
    killReward,
    plantReward,
  };
}

export function defaultRoundSettings(): RoundSettings[] {
  return Array.from({ length: 12 }, () => ({
    result: 'win' as RoundResult,
    spend: null,
    kills: 0,
    planted: false,
    lowLossPayout: false,
  }));
}
