import { useMemo, useState } from 'react';
import { Search, SlidersHorizontal, Sparkles } from 'lucide-react';
import AgentCard from '../components/AgentCard';
import { ErrorState, LoadingState } from '../components/ApiState';
import { useAgents } from '../hooks/useValorant';
import { useValoStore } from '../stores/useValoStore';
import { useLanguage } from '../i18n';

export default function AgentListPage() {
  const { data: agents = [], isLoading, isError, error, refetch } = useAgents();
  const savedIds = useValoStore((state) => state.savedIds);
  const { language, text } = useLanguage();
  const roles = [
    { value: 'all', label: text('ทั้งหมด', 'All roles') },
    { value: 'Duelist', label: 'Duelist' },
    { value: 'Initiator', label: 'Initiator' },
    { value: 'Controller', label: 'Controller' },
    { value: 'Sentinel', label: 'Sentinel' },
  ];
  const [search, setSearch] = useState('');
  const [role, setRole] = useState('all');
  const [savedOnly, setSavedOnly] = useState(false);

  const coveredRoles = useMemo(() => new Set(agents.filter((agent) => savedIds.includes(agent.uuid)).map((agent) => agent.role?.displayName).filter(Boolean)).size, [agents, savedIds]);

  const filtered = useMemo(() => agents.filter((agent) => {
    const matchesName = agent.displayName.toLowerCase().includes(search.trim().toLowerCase());
    const matchesRole = role === 'all' || agent.role?.displayName === role;
    const matchesSaved = !savedOnly || savedIds.includes(agent.uuid);
    return matchesName && matchesRole && matchesSaved;
  }), [agents, search, role, savedOnly, savedIds]);

  return (
    <div className="space-y-8">
      <section className="neon-panel relative overflow-hidden rounded-3xl px-5 py-8 sm:px-8 sm:py-10">
        <div className="absolute -right-12 -top-16 h-64 w-64 rounded-full border-[36px] border-cyan-300/[0.08]" />
        <div className="absolute right-10 top-8 h-32 w-32 rounded-full bg-cyan-300/10 blur-3xl" />
        <div className="relative z-10 max-w-3xl">
          <div className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.22em] text-cyan-200"><Sparkles size={14} /> {text('ยินดีต้อนรับสู่ Protocol', 'Welcome to the Protocol')}</div>
          <h1 className="font-display text-3xl font-bold leading-tight text-white sm:text-5xl">{text('รู้จักเอเจนท์', 'Know your agent')}<br /><span className="neon-cyan">{text('ก่อนลงสนามจริง', 'before entering the battlefield')}</span></h1>
          <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-300 sm:text-base">{text('รวมข้อมูลตัวละคร ตำแหน่ง และสกิลภาษาไทย พร้อมบันทึกเอเจนท์ที่ชอบและจัดทีมสำหรับแผนที่ต่าง ๆ', 'Explore agent roles and abilities, save your favorites, and build a squad for every map.')}</p>
          <div className="mt-6 flex flex-wrap gap-6 text-xs text-slate-400">
            <span><b className="font-display text-2xl text-white">{agents.length || '—'}</b><br />{text('เอเจนท์', 'Agents')}</span>
            <span><b className="font-display text-2xl text-white">{savedIds.length}</b><br />{text('บันทึกไว้', 'Saved')}</span>
            <span><b className="font-display text-2xl text-white">{coveredRoles}/4</b><br />{text('ตำแหน่งที่ครอบคลุม', 'Roles covered')}</span>
          </div>
        </div>
      </section>

      <section>
        <div className="mb-5 flex flex-col gap-4 xl:flex-row xl:items-end xl:justify-between">
          <div><div className="text-xs font-bold uppercase tracking-[0.2em] text-cyan-300">Agent database / 01</div><h2 className="mt-1 font-display text-2xl font-bold text-white">{text('เลือกเอเจนท์ของคุณ', 'Choose your agent')}</h2><p className="mt-1 text-xs text-slate-500">{text('ค้นหาตามชื่อ เลือกตามตำแหน่ง หรือกรองเฉพาะตัวที่บันทึกไว้', 'Search by name, filter by role, or show saved agents only.')}</p></div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <label className="relative min-w-0 sm:w-64"><Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" /><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder={text('ค้นหาชื่อตัวละคร...', 'Search agents...')} className="w-full rounded-lg border border-cyan-200/15 bg-[#17181b] py-2.5 pl-9 pr-3 text-sm text-white outline-none transition focus:border-cyan-200/60 focus:shadow-[0_0_16px_rgba(255,70,85,.12)]" /></label>
            <label className="flex items-center gap-2 rounded-lg border border-cyan-200/15 bg-[#17181b] px-3 py-2.5 text-sm text-slate-300"><SlidersHorizontal size={15} className="text-cyan-200/70" /><select value={role} onChange={(event) => setRole(event.target.value)} className="bg-transparent outline-none">{roles.map((item) => <option key={item.value} value={item.value} className="bg-[#1a1b1e]">{item.label}</option>)}</select></label>
            <label className="flex cursor-pointer items-center gap-2 rounded-lg border border-cyan-200/15 bg-[#17181b] px-3 py-2.5 text-xs text-slate-300"><input type="checkbox" checked={savedOnly} onChange={(event) => setSavedOnly(event.target.checked)} className="accent-cyan-300" /> {text('เฉพาะที่บันทึก', 'Saved only')}</label>
          </div>
        </div>

        {isLoading && <LoadingState label={text('กำลังโหลดรายชื่อเอเจนท์จาก Valorant API...', 'Loading agents from Valorant API...')} />}
        {isError && <ErrorState message={error instanceof Error ? error.message : text('ตรวจสอบการเชื่อมต่ออินเทอร์เน็ตแล้วลองใหม่', 'Check your internet connection and try again.')} onRetry={() => void refetch()} />}
        {!isLoading && !isError && filtered.length === 0 && <div className="neon-panel rounded-2xl p-10 text-center text-sm text-slate-400">{text('ไม่พบเอเจนท์ที่ตรงกับคำค้นหา ลองเปลี่ยนตัวกรองดูนะ', 'No agents match your search. Try another filter.')}</div>}
        {!isLoading && !isError && filtered.length > 0 && <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">{filtered.map((agent) => <AgentCard key={agent.uuid} agent={agent} />)}</div>}
      </section>
    </div>
  );
}
