import { ExternalLink, Info, ShieldCheck, Zap } from 'lucide-react';
import RoundEconomyPlanner from '../components/RoundEconomyPlanner';
import { SHIELD_PRICES, WEAPON_PRICES } from '../data/economy';
import { useLanguage } from '../i18n';

const priceSources = [
  { label: 'VALORANT Wiki — Credits & weapon prices', url: 'https://wiki.playvalorant.com/en-us/Credits' },
  { label: 'VALDB — Weapon list and prices', url: 'https://valdb.gg/weapons/' },
  { label: 'Riot Games — Patch 1.11 (reduced loss payout condition)', url: 'https://playvalorant.com/en-us/news/game-updates/valorant-patch-notes-1-11/' },
];

export default function EconomyPage() {
  const { language, text } = useLanguage();
  const weaponTypes: Record<string, string> = { 'ปืนพก': 'Sidearm', 'สไนเปอร์': 'Sniper', 'ลูกซอง': 'Shotgun', 'ปืนกล': 'Machine Gun', 'ไรเฟิล': 'Rifle', 'SMG': 'SMG' };
  const shields = [
    { name: text('เกราะเบา', 'Light Shields'), price: SHIELD_PRICES.light },
    { name: text('เกราะฟื้นฟู', 'Regenerative Shields'), price: SHIELD_PRICES.regen },
    { name: text('เกราะหนัก', 'Heavy Shields'), price: SHIELD_PRICES.heavy },
  ];

  return (
    <div className="space-y-8">
      <section className="neon-panel rounded-3xl p-6 sm:p-8">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-cyan-300"><Zap size={14} /> Credits & tactical buying</div>
        <h1 className="mt-2 font-display text-3xl font-bold text-white sm:text-4xl">{text('ระบบเงินและแผนซื้อปืน VALORANT', 'VALORANT economy & weapon buying guide')}</h1>
        <p className="mt-3 max-w-3xl text-sm leading-7 text-slate-300">{text('ดูว่าเครดิตได้จากอะไร ปืนแต่ละชนิดราคาเท่าไร และทดลองเลือกผลชนะหรือแพ้ในแต่ละรอบ เพื่อดูว่ารอบถัดไปควรซื้ออะไร โดยใช้คำเรียกแผนซื้อ Full Buy, Half Buy และ Save', 'Learn how credits are earned, compare weapon prices, and simulate round outcomes to plan your next purchase with Full Buy, Half Buy, and Save recommendations.')}</p>
      </section>

      <RoundEconomyPlanner />

      <section className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="neon-panel rounded-2xl p-5 sm:p-6">
          <h2 className="font-display text-xl font-bold text-white">{text('ราคาอาวุธที่ใช้แนะนำ', 'Recommended weapon prices')}</h2>
          <p className="mt-1 text-xs text-slate-500">{text('ราคาหน่วยเครดิตตามรายการอาวุธที่ตรวจสอบล่าสุด', 'Credit costs from the latest available weapon list.')}</p>
          <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-3">{WEAPON_PRICES.filter((weapon) => ['Classic', 'Ghost', 'Sheriff', 'Marshal', 'Stinger', 'Spectre', 'Bulldog', 'Guardian', 'Vandal', 'Phantom', 'Warden', 'Operator'].includes(weapon.name)).map((weapon) => <div key={weapon.name} className="flex items-center justify-between gap-2 rounded-lg border border-cyan-200/10 bg-[#080f1d] px-3 py-2"><div><div className="text-sm font-semibold text-slate-200">{weapon.name}</div><div className="text-[10px] text-slate-600">{language === 'th' ? weapon.type : (weaponTypes[weapon.type] ?? weapon.type)}</div></div><b className="font-display text-sm text-cyan-200">{weapon.price === 0 ? text('ฟรี', 'FREE') : weapon.price.toLocaleString('en-US')}</b></div>)}</div>
          <div className="mt-5 border-t border-white/10 pt-4"><h3 className="text-sm font-bold text-white">{text('ราคาเกราะ', 'Shield prices')}</h3><div className="mt-2 grid grid-cols-3 gap-2">{shields.map((shield) => <div key={shield.name} className="rounded-lg bg-[#080f1d] p-3"><div className="text-xs text-slate-400">{shield.name}</div><div className="mt-1 font-display text-lg font-bold text-white">{shield.price.toLocaleString('en-US')}</div></div>)}</div></div>
        </div>
        <div className="space-y-4">
          <div className="neon-panel rounded-2xl p-5 sm:p-6"><h2 className="font-display text-xl font-bold text-white">{text('จำคำเรียกแผนซื้อ', 'Buy strategy terms')}</h2><div className="mt-4 space-y-3 text-sm leading-6 text-slate-300">
            <div className="rounded-lg border border-cyan-200/20 bg-cyan-200/[0.05] p-3"><b className="font-display text-cyan-100">FULL BUY</b><p className="mt-1 text-xs text-slate-400">{text('ซื้อไรเฟิล เกราะ และสกิลให้พร้อมที่สุด โดยให้ทั้งทีมซื้อในระดับใกล้เคียงกัน', 'Buy rifles, armor, and utility. Coordinate so the whole team can afford a similar loadout.')}</p></div>
            <div className="rounded-lg border border-violet-200/20 bg-violet-200/[0.05] p-3"><b className="font-display text-violet-100">HALF BUY</b><p className="mt-1 text-xs text-slate-400">{text('ซื้ออาวุธระดับกลางหรือเกราะบางส่วน เพื่อให้ยังสู้ได้และเหลือเงินสำหรับรอบต่อไป', 'Buy mid-tier weapons or partial armor so you can fight while keeping credits for the next round.')}</p></div>
            <div className="rounded-lg border border-amber-200/20 bg-amber-200/[0.05] p-3"><b className="font-display text-amber-100">SAVE</b><p className="mt-1 text-xs text-slate-400">{text('ประหยัดเครดิต ใช้ Classic หรือซื้อเฉพาะสกิลจำเป็น เพื่อให้ทีมกลับมา Full Buy ได้พร้อมกัน', 'Save credits with a Classic or essential utility only, allowing the team to Full Buy together later.')}</p></div>
            <p className="text-xs text-slate-500">{text('ถ้าทีมชนะรอบปืนพก รอบ 2 อาจ Half Buy หรือ Full Buy ได้ตามเครดิต ส่วนรอบโบนัสหลังชนะ 2 รอบแรกมักใช้ปืนเดิมต่อ', 'After winning the pistol round, round 2 may be a Half Buy or Full Buy depending on credits. After two wins, teams often keep their existing weapons for the bonus round.')}</p>
          </div></div>
          <div className="rounded-2xl border border-cyan-300/15 bg-cyan-300/[0.035] p-4"><div className="flex gap-3"><Info size={17} className="mt-0.5 shrink-0 text-cyan-200" /><p className="text-xs leading-6 text-slate-400">{text('ราคาอาวุธและกติกาเครดิตอาจเปลี่ยนตามแพตช์ ส่วนค่าสกิลไม่เท่ากันในแต่ละเอเจนท์ ให้ตรวจราคาใน Buy Menu ของเกมอีกครั้งก่อนเล่นจริง', 'Weapon prices and credit rules may change with patches. Ability costs vary by agent, so verify the in-game Buy Menu before playing.')}</p></div></div>
        </div>
      </section>

      <section className="neon-panel rounded-2xl p-5 sm:p-6"><div className="mb-3 flex items-center gap-2"><ShieldCheck size={18} className="text-cyan-200" /><h2 className="font-display text-xl font-bold text-white">{text('แหล่งอ้างอิง', 'References')}</h2></div><div className="grid gap-2">{priceSources.map((source) => <a key={source.label} href={source.url} target="_blank" rel="noreferrer" className="flex items-center justify-between gap-3 rounded-lg bg-[#080f1d] px-4 py-3 text-xs text-slate-300 transition hover:text-cyan-100"><span>{source.label}</span><ExternalLink size={14} className="shrink-0 text-slate-500" /></a>)}</div></section>
    </div>
  );
}
