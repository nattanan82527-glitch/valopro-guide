import { useMemo, useState } from 'react';
import { Check, Coins, Crosshair, Info, RotateCcw, Shield, TrendingDown, Trophy } from 'lucide-react';
import {
  CREDIT_RULES,
  defaultRoundSettings,
  getBuyType,
  loadoutAdvice,
  projectPayout,
  suggestedSpend,
  type RoundResult,
  type RoundSettings,
  type Side,
} from '../data/economy';
import { useLanguage } from '../i18n';

interface ProjectionCardProps {
  result: RoundResult;
  baseReward: number;
  killReward: number;
  plantReward: number;
  nextCredits: number;
  nextRound: number;
  bonusNextRound?: boolean;
}

function ProjectionCard({ result, baseReward, killReward, plantReward, nextCredits, nextRound, bonusNextRound = false }: ProjectionCardProps) {
  const { language, text } = useLanguage();
  const won = result === 'win';
  const displayedCredits = nextRound > 12 ? 800 : nextCredits;
  const buyType = getBuyType(displayedCredits, nextRound, bonusNextRound);
  return (
    <div className={`rounded-xl border p-4 ${won ? 'border-emerald-400/25 bg-emerald-400/[0.06]' : 'border-rose-400/25 bg-rose-400/[0.06]'}`}>
      <div className="mb-3 flex items-center justify-between gap-2">
        <span className={`flex items-center gap-2 text-sm font-bold ${won ? 'text-emerald-300' : 'text-rose-300'}`}>
          {won ? <Trophy size={16} /> : <TrendingDown size={16} />}
          {won ? text('ถ้าชนะรอบนี้', 'If you win this round') : text('ถ้าแพ้รอบนี้', 'If you lose this round')}
        </span>
        <span className="text-xs text-slate-400">{text('เงินรอบถัดไป', 'Next-round credits')}</span>
      </div>
      <div className="space-y-1 text-xs text-slate-300">
        <div className="flex justify-between gap-3"><span>{won ? text('โบนัสชนะ', 'Win bonus') : text('โบนัสแพ้', 'Loss bonus')}</span><b>+{baseReward.toLocaleString()}</b></div>
        <div className="flex justify-between gap-3"><span>{text('โบนัสคิล', 'Kill bonus')}</span><b>+{killReward.toLocaleString()}</b></div>
        <div className="flex justify-between gap-3"><span>{text('โบนัสวาง Spike', 'Spike plant bonus')}</span><b>+{plantReward.toLocaleString()}</b></div>
      </div>
      <div className="my-3 border-t border-white/10" />
      <div className="flex items-end justify-between gap-3">
        <div>
          <div className="text-[11px] text-slate-400">{text(`เครดิตที่มีในรอบ ${nextRound > 12 ? 'ถัดไป / ครึ่งใหม่' : nextRound}`, `Credits for ${nextRound > 12 ? 'next half' : `round ${nextRound}`}`)}</div>
          <div className="font-display text-2xl font-bold text-white">{displayedCredits.toLocaleString('en-US')}</div>
          {nextRound <= 12 && <span className="buy-type mt-1 inline-flex rounded px-2 py-0.5 text-[9px] font-black tracking-widest">{buyType}</span>}
        </div>
        {nextRound <= 12 && <span className="max-w-[190px] text-right text-[11px] leading-relaxed text-slate-400">{loadoutAdvice(displayedCredits, nextRound, bonusNextRound, language)}</span>}
        {nextRound > 12 && <span className="text-right text-[11px] text-slate-400">{text('เริ่มครึ่งใหม่ที่ 800 เครดิต', 'New half starts at 800 credits')}</span>}
      </div>
    </div>
  );
}

export default function RoundEconomyPlanner() {
  const [side, setSide] = useState<Side>('attack');
  const [settings, setSettings] = useState<RoundSettings[]>(defaultRoundSettings);
  const { language, text } = useLanguage();

  const rounds = useMemo(() => {
    let credits = 800;
    let lossStreak = 0;
    return settings.map((config, index) => {
      const roundNumber = index + 1;
      const isBonusRound = roundNumber === 3 && settings[0]?.result === 'win' && settings[1]?.result === 'win';
      const autoSpend = isBonusRound ? Math.min(credits, 1000) : suggestedSpend(credits, roundNumber);
      const spend = Math.min(credits, config.spend ?? autoSpend);
      const remainingCredits = Math.max(0, credits - spend);
      const projectedState = { credits: remainingCredits, lossStreak };
      const win = projectPayout(projectedState, config, side, 'win');
      const loss = projectPayout(projectedState, config, side, 'loss');
      const row = { roundNumber, startCredits: credits, spend, remainingCredits, lossStreak, isBonusRound, win, loss, config };
      const chosen = config.result === 'win' ? win : loss;
      credits = chosen.nextCredits;
      lossStreak = chosen.nextLossStreak;
      return row;
    });
  }, [settings, side]);

  const updateRound = (index: number, patch: Partial<RoundSettings>) => {
    setSettings((current) => current.map((round, i) => i === index ? { ...round, ...patch } : round));
  };

  const reset = () => setSettings(defaultRoundSettings());
  const finalCredits = rounds.length === 12 ? 800 : 0;

  return (
    <section className="space-y-6">
      <div className="neon-panel rounded-2xl p-4 sm:p-6">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div>
            <div className="mb-2 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.22em] text-cyan-300"><Coins size={15} /> Economy simulator / 12 rounds</div>
            <h2 className="font-display text-2xl font-bold text-white sm:text-3xl">{text('วางแผนเครดิต 12 รอบ', '12-round economy planner')}</h2>
            <p className="mt-2 max-w-3xl text-sm leading-7 text-slate-400">{text('เลือกผลการแข่งขันของแต่ละรอบเพื่อจำลองเงินที่จะเหลือในรอบต่อไป ระบบจะแสดงให้เทียบทั้งกรณีชนะและแพ้ พร้อมแนะนำปืนตามเครดิตที่คำนวณได้จริง', 'Choose each round result to project your next-round credits. Compare win and loss payouts and get weapon recommendations based on your actual budget.')}</p>
          </div>
          <button onClick={reset} className="inline-flex items-center justify-center gap-2 rounded-lg border border-cyan-200/20 px-4 py-2.5 text-sm font-semibold text-cyan-50 transition hover:border-cyan-200/60 hover:bg-cyan-200/[0.06]">
            <RotateCcw size={15} /> {text('เริ่มจำลองใหม่', 'Reset simulation')}
          </button>
        </div>
        <div className="mt-5 flex flex-wrap items-center gap-3">
          <span className="text-sm text-slate-400">{text('ฝั่งที่เล่น:', 'Side:')}</span>
          <button onClick={() => setSide('attack')} className={`rounded-lg px-4 py-2 text-sm font-semibold transition ${side === 'attack' ? 'bg-cyan-300/20 text-cyan-100 ring-1 ring-cyan-200/40' : 'bg-[#121214] text-slate-400 hover:text-white'}`}>{text('โจมตี', 'Attack')}</button>
          <button onClick={() => setSide('defense')} className={`rounded-lg px-4 py-2 text-sm font-semibold transition ${side === 'defense' ? 'bg-cyan-300/20 text-cyan-100 ring-1 ring-cyan-200/40' : 'bg-[#121214] text-slate-400 hover:text-white'}`}>{text('ป้องกัน', 'Defense')}</button>
          <span className="text-xs text-slate-500">{text('เริ่มต้นรอบ 1 ที่ 800 เครดิต · เงินสูงสุด 9,000 เครดิต · ค่าเริ่มต้นตั้งผลเป็นชนะเพื่อให้เห็นตัวอย่าง', 'Round 1 starts at 800 credits · 9,000 credit cap · Default results are set to wins as an example.')}</span>
        </div>
      </div>

      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
        {CREDIT_RULES.map((rule) => (
          <div key={rule.label} className="rounded-xl border border-cyan-200/10 bg-[#1a1b1e]/85 p-4">
            <div className="flex items-center justify-between gap-2"><span className="text-sm font-semibold text-slate-200">{text(rule.label, rule.labelEn)}</span><b className="font-display text-lg text-cyan-200">{rule.value}</b></div>
            <p className="mt-1 text-xs leading-5 text-slate-500">{text(rule.detail, rule.detailEn)}</p>
          </div>
        ))}
      </div>

      <div className="space-y-4">
        {rounds.map((round, index) => {
          const selectedWin = round.config.result === 'win';
          const suggested = loadoutAdvice(round.startCredits, round.roundNumber, round.isBonusRound, language);
          const buyType = getBuyType(round.startCredits, round.roundNumber, round.isBonusRound);
          return (
            <article key={round.roundNumber} className="overflow-hidden rounded-2xl border border-cyan-200/12 bg-[#1a1b1e]">
              <div className="flex flex-col gap-3 border-b border-cyan-200/10 bg-cyan-200/[0.025] p-4 sm:flex-row sm:items-center sm:justify-between sm:px-5">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-cyan-200/20 bg-cyan-300/10 font-display text-xl font-bold text-cyan-100">{String(round.roundNumber).padStart(2, '0')}</div>
                  <div>
                    <div className="font-display text-lg font-bold text-white">ROUND {round.roundNumber}</div>
                    <div className="text-xs text-slate-500">{round.roundNumber === 1 ? text('เริ่มครึ่งเกม / รอบปืนพก', 'Half start / pistol round') : round.roundNumber === 12 ? text('รอบสุดท้ายก่อนสลับฝั่ง', 'Final round before sides switch') : round.isBonusRound ? text('รอบโบนัสหลังชนะ 2 รอบแรก', 'Bonus round after winning the first two rounds') : text(`แพ้ติดกันก่อนหน้านี้ ${round.lossStreak} รอบ`, `${round.lossStreak} consecutive losses before this round`)}</div>
                  </div>
                  <span className="buy-type rounded px-2 py-1 text-[9px] font-black tracking-widest">{buyType}</span>
                </div>
                <div className="flex flex-wrap items-center gap-3">
                  <div className="text-right"><div className="text-[11px] text-slate-500">{text('เครดิตก่อนซื้อ', 'Credits before buy')}</div><div className="font-display text-xl font-bold text-white">{round.startCredits.toLocaleString('en-US')}</div></div>
                  <span className="hidden h-8 w-px bg-white/10 sm:block" />
                  <div className="text-right"><div className="text-[11px] text-slate-500">{text('เครดิตคงเหลือหลังซื้อ', 'Credits after buy')}</div><div className="font-display text-xl font-bold text-cyan-200">{round.remainingCredits.toLocaleString('en-US')}</div></div>
                </div>
              </div>

              <div className="grid gap-5 p-4 sm:p-5 lg:grid-cols-[0.85fr_1.15fr]">
                <div className="space-y-4">
                  <div className="rounded-xl border border-cyan-200/15 bg-cyan-200/[0.045] p-4">
                    <div className="mb-2 flex items-center justify-between gap-2"><div className="flex items-center gap-2 text-sm font-bold text-white"><Crosshair size={16} className="text-cyan-200" /> {text('แนวทางซื้อรอบนี้', 'Recommended buy')}</div><span className="buy-type rounded px-2 py-1 text-[9px] font-black tracking-widest">{buyType}</span></div>
                    <p className="text-sm leading-7 text-slate-300">{suggested}</p>
                  </div>

                  <div className="grid gap-3 sm:grid-cols-2">
                    <label className="block">
                      <span className="mb-1.5 block text-xs font-semibold text-slate-400">{text('เงินที่ใช้ซื้อในรอบนี้', 'Credits spent this round')}</span>
                      <input type="number" min={0} max={round.startCredits} value={round.spend} onChange={(event) => updateRound(index, { spend: Math.min(round.startCredits, Math.max(0, Number(event.target.value) || 0)) })} className="w-full rounded-lg border border-cyan-200/15 bg-[#121214] px-3 py-2.5 text-sm text-white outline-none focus:border-cyan-200/60" />
                    </label>
                    <label className="block">
                      <span className="mb-1.5 block text-xs font-semibold text-slate-400">{text('จำนวนคิลในรอบนี้ (0–5)', 'Kills this round (0–5)')}</span>
                      <select value={round.config.kills} onChange={(event) => updateRound(index, { kills: Number(event.target.value) })} className="w-full rounded-lg border border-cyan-200/15 bg-[#121214] px-3 py-2.5 text-sm text-white outline-none focus:border-cyan-200/60">
                        {[0, 1, 2, 3, 4, 5].map((kills) => <option key={kills} value={kills}>{language === 'th' ? `${kills} คิล (+${(kills * 200).toLocaleString()} เครดิต)` : `${kills} kills (+${(kills * 200).toLocaleString()} credits)`}</option>)}
                      </select>
                    </label>
                  </div>

                  {side === 'attack' ? (
                    <label className="flex cursor-pointer items-start gap-3 rounded-lg border border-white/10 bg-[#121214]/75 p-3 text-sm text-slate-300">
                      <input type="checkbox" checked={round.config.planted} onChange={(event) => updateRound(index, { planted: event.target.checked })} className="mt-0.5 accent-cyan-300" />
                      <span><b className="block text-slate-100">{text('ทีมวาง Spike สำเร็จ', 'Team plants the Spike')}</b><span className="text-xs text-slate-500">{text('ทุกคนฝั่งบุกได้เพิ่ม 300 เครดิต แม้รอบนั้นจะแพ้', 'Every attacker gains 300 credits, even if the round is lost.')}</span></span>
                    </label>
                  ) : (
                    <div className="rounded-lg border border-white/10 bg-[#121214]/75 p-3 text-xs leading-5 text-slate-500">{text('ฝั่งป้องกันไม่ได้รับโบนัสวาง Spike (+300) โบนัสนี้ให้เฉพาะผู้เล่นฝั่งโจมตี', 'Defenders do not receive the +300 Spike plant bonus. It is awarded to attackers only.')}</div>
                  )}

                  <label className="flex cursor-pointer items-start gap-3 rounded-lg border border-amber-400/20 bg-amber-400/[0.04] p-3 text-sm text-slate-300">
                    <input type="checkbox" checked={round.config.lowLossPayout} onChange={(event) => updateRound(index, { lowLossPayout: event.target.checked })} className="mt-0.5 accent-amber-400" />
                    <span><b className="block text-amber-200">{text('ถ้าแพ้ จะเข้าเงื่อนไขรับเพียง 1,000 เครดิต', 'Reduced loss payout: only 1,000 credits')}</b><span className="text-xs text-slate-500">{text('ฝั่งบุกแพ้และรอดโดยไม่ได้วาง Spike / Spike หมดเวลา หรือฝั่งรับรอดหลัง Spike ระเบิด', 'Applies when attackers lose and survive without planting, the Spike timer expires, or defenders survive after the Spike explodes.')}</span></span>
                  </label>

                  <div>
                    <div className="mb-2 text-xs font-bold text-slate-400">{text('เลือกผลการแข่งขันจริง เพื่อคำนวณรอบถัดไป', 'Select the actual result to calculate the next round')}</div>
                    <div className="grid grid-cols-2 gap-2">
                      <button onClick={() => updateRound(index, { result: 'win' })} className={`flex items-center justify-center gap-2 rounded-lg border px-3 py-3 text-sm font-bold transition ${selectedWin ? 'border-emerald-400/50 bg-emerald-400/15 text-emerald-200' : 'border-white/10 bg-[#121214] text-slate-400 hover:border-emerald-400/30'}`}><Check size={15} /> {text('ชนะ', 'Win')}</button>
                      <button onClick={() => updateRound(index, { result: 'loss' })} className={`flex items-center justify-center gap-2 rounded-lg border px-3 py-3 text-sm font-bold transition ${!selectedWin ? 'border-rose-400/50 bg-rose-400/15 text-rose-200' : 'border-white/10 bg-[#121214] text-slate-400 hover:border-rose-400/30'}`}><TrendingDown size={15} /> {text('แพ้', 'Loss')}</button>
                    </div>
                    <p className="mt-2 text-[11px] leading-5 text-slate-500">{text('ปุ่มนี้มีผลกับยอดเงินตั้งต้นของรอบถัดไปเท่านั้น การ์ดด้านขวายังแสดงผลลัพธ์ให้เทียบทั้งสองกรณี', 'This selection changes the next round’s starting credits. Both win and loss projections remain visible for comparison.')}</p>
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-500"><Shield size={15} /> {text('เงินที่จะได้รับและปืนที่ซื้อได้ในรอบหน้า', 'Next-round payout and buy options')}</div>
                  <ProjectionCard result="win" baseReward={round.win.baseReward} killReward={round.win.killReward} plantReward={round.win.plantReward} nextCredits={round.win.nextCredits} nextRound={round.roundNumber + 1} bonusNextRound={round.roundNumber === 2 && settings[0]?.result === 'win'} />
                  <ProjectionCard result="loss" baseReward={round.loss.baseReward} killReward={round.loss.killReward} plantReward={round.loss.plantReward} nextCredits={round.loss.nextCredits} nextRound={round.roundNumber + 1} />
                  {round.roundNumber === 12 && <div className="rounded-lg border border-cyan-200/15 bg-cyan-200/[0.04] p-3 text-xs leading-5 text-slate-300"><b className="text-cyan-100">{text('จำไว้:', 'Remember:')}</b> {text('หลังจบรอบ 12 จะสลับฝั่งและเริ่มครึ่งใหม่ รอบ 13 จึงกลับไปเริ่มที่ 800 เครดิต ไม่จำเป็นต้องเก็บเงินข้ามครึ่งเกม', 'After round 12, teams switch sides and a new half begins. Round 13 starts at 800 credits, so there is no need to save credits across halves.')}</div>}
                </div>
              </div>
            </article>
          );
        })}
      </div>

      <div className="neon-panel rounded-2xl p-4 sm:p-5">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <div><div className="text-xs font-bold uppercase tracking-widest text-slate-500">Simulation result</div><div className="mt-1 text-sm text-slate-300">{text('เครดิตหลังจบรอบ 12 ตามผลที่เลือกไว้ในแต่ละรอบ', 'Credits after round 12 based on your selected results.')}</div></div>
          <div className="font-display text-3xl font-bold text-white">{finalCredits.toLocaleString('en-US')} <span className="text-sm font-medium text-slate-400">{text('เครดิต (เริ่มครึ่งใหม่)', 'credits (new half)')}</span></div>
        </div>
      </div>

      <div className="rounded-xl border border-cyan-300/15 bg-cyan-300/[0.035] p-4">
        <div className="flex items-start gap-3"><Info size={17} className="mt-0.5 shrink-0 text-cyan-200" /><div className="text-xs leading-6 text-slate-400">{text('คำแนะนำปืนเป็นแนวทางสำหรับผู้เล่นใหม่ ไม่ใช่กฎบังคับ และเงินซื้อจริงขึ้นกับสกิลของเอเจนท์ อาวุธที่เก็บรอดมาจากรอบก่อน และการซื้อให้พร้อมกันทั้งทีม ตัวเลขจำลองคิดเครดิตจากยอดที่เหลือหลังซื้อ บวกโบนัสของรอบนั้น และจำกัดกระเป๋าไว้ที่ 9,000 เครดิต', 'Weapon suggestions are guidelines, not strict rules. Actual spending depends on agent abilities, saved weapons, and team coordination. The simulation adds round rewards to your remaining credits and applies the 9,000-credit cap.')}</div></div>
      </div>
    </section>
  );
}
