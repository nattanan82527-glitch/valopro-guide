import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Heart, ShieldCheck, Swords, Zap } from 'lucide-react';
import { ErrorState, LoadingState } from '../components/ApiState';
import RoundEconomyPlanner from '../components/RoundEconomyPlanner';
import { useAgent } from '../hooks/useValorant';
import { useValoStore } from '../stores/useValoStore';
import { abilityKey, getRoleDescription, humanizeAbilityDescription } from '../utils/valoHelper';
import { useLanguage } from '../i18n';

const abilityOrder: Record<string, number> = { Grenade: 0, Ability1: 1, Ability2: 2, Ultimate: 3 };

export default function AgentDetailPage() {
  const { id } = useParams();
  const { data: agent, isLoading, isError, error, refetch } = useAgent(id);
  const isSaved = useValoStore((state) => state.savedIds.includes(id ?? ''));
  const toggleSaved = useValoStore((state) => state.toggleSaved);
  const { language, text } = useLanguage();

  if (isLoading) return <LoadingState label={text('กำลังโหลดข้อมูลเอเจนท์...', 'Loading agent details...')} />;
  if (isError || !agent) return <ErrorState message={error instanceof Error ? error.message : text('ไม่พบข้อมูลเอเจนท์นี้', 'Agent not found.')} onRetry={() => void refetch()} />;

  const abilities = [...(agent.abilities ?? [])].sort((a, b) => (abilityOrder[a.slot] ?? 9) - (abilityOrder[b.slot] ?? 9));
  const role = agent.role?.displayName ?? text('ไม่ระบุตำแหน่ง', 'Unassigned');

  return (
    <div className="space-y-9">
      <Link to="/" className="inline-flex items-center gap-2 text-sm text-slate-400 transition hover:text-cyan-100"><ArrowLeft size={16} /> {text('กลับไปหน้าเอเจนท์', 'Back to agents')}</Link>

      <section className="neon-panel relative overflow-hidden rounded-3xl">
        {agent.background && <img src={agent.background} alt="" className="absolute inset-0 h-full w-full object-cover opacity-25" />}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_75%_55%,rgba(255,70,85,.18),transparent_38%),linear-gradient(90deg,rgba(14,14,16,.98),rgba(14,14,16,.72),rgba(14,14,16,.2))]" />
        <div className="relative z-10 grid min-h-[340px] items-center gap-4 p-5 sm:grid-cols-[1fr_260px] sm:p-8 lg:grid-cols-[1fr_320px]">
          <div className="max-w-2xl">
            <div className="mb-3 inline-flex rounded-full border border-cyan-200/35 bg-cyan-200/10 px-3 py-1 text-xs font-bold text-cyan-100">{role}</div>
            <h1 className="font-display text-4xl font-bold text-white sm:text-6xl">{agent.displayName}</h1>
            <p className="mt-4 text-sm leading-7 text-slate-300">{humanizeAbilityDescription(agent.description, language)}</p>
            <p className="mt-4 border-l-2 border-cyan-300 pl-3 text-sm leading-6 text-slate-200">{getRoleDescription(role, language)}</p>
            <button onClick={() => toggleSaved(agent.uuid)} className={`mt-6 inline-flex items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-bold transition hover:-translate-y-0.5 ${isSaved ? 'bg-[#ff4655] text-white shadow-[0_0_20px_rgba(255,70,85,.3)]' : 'border border-cyan-200/30 bg-cyan-200/[0.07] text-cyan-50 hover:border-cyan-200/70 hover:shadow-[0_0_20px_rgba(255,70,85,.12)]'}`}>
              <Heart size={16} fill={isSaved ? 'currentColor' : 'none'} /> {isSaved ? text('ถูกใจแล้ว', 'Liked (in My Pool)') : text('ถูกใจ (เพิ่มลง My Pool)', 'Like (add to My Pool)')}
            </button>
          </div>
          <div className="hidden h-full items-end justify-center sm:flex">
            <img src={agent.fullPortrait || agent.displayIcon} alt={agent.displayName} className="detail-portrait max-h-[360px] max-w-full object-contain object-bottom" />
          </div>
        </div>
      </section>

      <section>
        <div className="mb-5 flex items-end justify-between gap-4"><div><div className="text-xs font-bold uppercase tracking-[0.2em] text-cyan-300">{text('ความสามารถ', 'Abilities')}</div><h2 className="mt-1 font-display text-2xl font-bold text-white">{text(`สกิลของ ${agent.displayName}`, `${agent.displayName}'s abilities`)}</h2><p className="mt-1 text-xs text-slate-500">{text('อธิบายเป็นประโยคอ่านง่าย โดยตัดแท็กและสัญลักษณ์ HTML ที่ติดมากับ API ออก', 'Clean descriptions with HTML markup removed for easier reading.')}</p></div><ShieldCheck size={24} className="text-cyan-200/60" /></div>
        <div className="grid gap-4 md:grid-cols-2">
          {abilities.map((ability) => (
            <article key={`${ability.slot}-${ability.displayName}`} className="ability-card rounded-2xl border border-cyan-200/15 bg-[#1a1b1e] p-4 sm:p-5">
              <div className="flex items-start gap-4">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border border-cyan-200/20 bg-[#121214]">
                  {ability.displayIcon ? <img src={ability.displayIcon} alt="" className="h-9 w-9 object-contain" loading="lazy" /> : <span className="font-display text-xl font-bold text-cyan-200">{abilityKey(ability.slot)}</span>}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2"><span className="rounded border border-cyan-200/20 bg-cyan-200/10 px-2 py-1 font-display text-xs font-bold text-cyan-100">{abilityKey(ability.slot)}</span><h3 className="font-display text-lg font-bold text-white">{ability.displayName}</h3></div>
                  <p className="mt-2 text-sm leading-7 text-slate-300">{humanizeAbilityDescription(ability.description, language)}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="space-y-4">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between"><div><div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-cyan-300"><Swords size={14} /> {text('แผนซื้ออาวุธ', 'Buy strategy')}</div><h2 className="mt-1 font-display text-2xl font-bold text-white">{text('แนะนำปืนตามรอบ 1–12', 'Round-by-round buy guide')}</h2><p className="mt-1 text-xs leading-6 text-slate-500">{text('ใช้คำเรียกแผนซื้อแบบ Full Buy, Half Buy และ Save พร้อมคำนวณเครดิตตามผลการแข่งขัน', 'Uses Full Buy, Half Buy, and Save terminology with economy projections.')}</p></div><Link to="/economy" className="text-xs font-bold text-cyan-200 hover:text-white">{text('เปิดหน้าแผนเศรษฐกิจเต็ม', 'Open full economy planner')} →</Link></div>
        <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[.18em] text-cyan-100/55"><Zap size={12} /> Protocol recommendation engine</div>
        <RoundEconomyPlanner />
      </section>
    </div>
  );
}
