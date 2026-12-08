import { Heart, Trash2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import AgentCard from '../components/AgentCard';
import { ErrorState, LoadingState } from '../components/ApiState';
import { useAgents } from '../hooks/useValorant';
import { useValoStore } from '../stores/useValoStore';
import { useLanguage } from '../i18n';

export default function MyPoolPage() {
  const { data: agents = [], isLoading, isError, error, refetch } = useAgents();
  const savedIds = useValoStore((state) => state.savedIds);
  const teamSlots = useValoStore((state) => state.teamSlots);
  const removeSaved = useValoStore((state) => state.removeSaved);
  const { text } = useLanguage();
  const savedAgents = agents.filter((agent) => savedIds.includes(agent.uuid));
  const filledTeam = Object.values(teamSlots).filter(Boolean).length;

  return (
    <div className="space-y-7">
      <section className="neon-panel rounded-3xl p-6 sm:p-8">
        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end"><div><div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-cyan-300"><Heart size={14} /> Personal collection</div><h1 className="mt-2 font-display text-3xl font-bold text-white sm:text-4xl">My Pool</h1><p className="mt-2 text-sm text-slate-400">{text('รวมเอเจนท์ที่บันทึกไว้ และดูความคืบหน้าการจัดทีมของคุณ', 'Your saved agents and current team composition.')}</p></div><div className="flex gap-6"><div><div className="font-display text-3xl font-bold text-white">{savedIds.length}</div><div className="text-xs text-slate-500">{text('เอเจนท์ที่บันทึก', 'Saved agents')}</div></div><div><div className="font-display text-3xl font-bold text-white">{filledTeam}/5</div><div className="text-xs text-slate-500">{text('ตำแหน่งในทีม', 'Team roles')}</div></div></div></div>
      </section>
      <section>
        <div className="mb-4 flex items-center justify-between gap-3"><h2 className="font-display text-xl font-bold text-white">{text('เอเจนท์ที่บันทึกไว้', 'Saved agents')}</h2><Link to="/" className="text-xs font-bold text-cyan-200 hover:text-white">{text('ค้นหาเอเจนท์เพิ่ม', 'Find more agents')} →</Link></div>
        {isLoading && <LoadingState label={text('กำลังโหลดเอเจนท์...', 'Loading agents...')} />}
        {isError && <ErrorState message={error instanceof Error ? error.message : text('ไม่สามารถโหลดข้อมูลเอเจนท์', 'Unable to load agents.')} onRetry={() => void refetch()} />}
        {!isLoading && !isError && savedAgents.length === 0 && <div className="neon-panel rounded-2xl p-10 text-center"><Heart size={28} className="mx-auto text-slate-600" /><p className="mt-3 text-sm font-semibold text-slate-300">{text('ยังไม่มีเอเจนท์ใน My Pool', 'Your My Pool is empty.')}</p><p className="mt-1 text-xs text-slate-500">{text('กดรูปหัวใจบนการ์ดเอเจนท์เพื่อบันทึกไว้ที่นี่', 'Tap the heart on an agent card to save them here.')}</p><Link to="/" className="mt-4 inline-flex rounded-lg bg-cyan-300/15 px-4 py-2 text-sm font-bold text-cyan-100 ring-1 ring-cyan-200/30">{text('ไปเลือกเอเจนท์', 'Browse agents')}</Link></div>}
        {!isLoading && savedAgents.length > 0 && <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">{savedAgents.map((agent) => <div key={agent.uuid} className="relative"><AgentCard agent={agent} /><button onClick={() => removeSaved(agent.uuid)} title={text('นำออกจาก My Pool', 'Remove from My Pool')} className="absolute bottom-4 right-4 z-20 flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-[#080f1d]/90 text-slate-400 hover:border-rose-400/50 hover:text-rose-300"><Trash2 size={14} /></button></div>)}</div>}
      </section>
    </div>
  );
}
