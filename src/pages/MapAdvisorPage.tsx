import { useMemo, useState } from 'react';
import { CheckCircle2, MapPinned, Users, Crosshair, Shield, Target, RadioTower } from 'lucide-react';
import { ErrorState, LoadingState } from '../components/ApiState';
import { useAgents, useMaps } from '../hooks/useValorant';
import { useValoStore, type TeamSlots } from '../stores/useValoStore';
import type { Agent, MapCallout, ValorantMap } from '../types/valorant';
import { useLanguage } from '../i18n';
import { mapAgentTips } from '../data/mapAgents';

const roleSlots: Array<{ key: keyof TeamSlots }> = [
  { key: 'Duelist' }, { key: 'Initiator' }, { key: 'Controller' }, { key: 'Sentinel' }, { key: 'Flex' },
];

function TeamAgentCard({ slot, agents, selectedId, onSelect }: { slot: keyof TeamSlots; agents: Agent[]; selectedId: string; onSelect: (id: string) => void }) {
  const { text } = useLanguage();
  const available = slot === 'Flex' ? agents : agents.filter((agent) => agent.role?.displayName === slot);
  const selected = agents.find((agent) => agent.uuid === selectedId);
  const slotLabel = slot === 'Flex' ? text('ตำแหน่งอิสระ', 'Flex role') : slot;
  return (
    <div className="rounded-xl border border-cyan-200/15 bg-[#1a1b1e] p-3 transition hover:border-cyan-200/35">
      <div className="mb-2 text-[10px] font-bold uppercase tracking-[0.18em] text-cyan-200">{slotLabel}</div>
      <select value={selectedId} onChange={(event) => onSelect(event.target.value)} className="w-full rounded-lg border border-white/10 bg-[#121214] px-3 py-2.5 text-sm text-white outline-none focus:border-cyan-200/60">
        <option value="">{text('เลือกเอเจนท์', 'Select agent')}</option>
        {available.map((agent) => <option key={agent.uuid} value={agent.uuid} className="bg-[#1a1b1e]">{agent.displayName}</option>)}
      </select>
      {selected && <div className="mt-3 flex items-center gap-3"><img src={selected.displayIcon} alt="" className="h-11 w-11 rounded-lg bg-[#121214] object-contain" /><div className="min-w-0"><div className="truncate text-sm font-semibold text-white">{selected.displayName}</div><div className="text-[10px] text-slate-500">{selected.role?.displayName ?? 'Flex'}</div></div></div>}
    </div>
  );
}

type StrategicPoint = { callout: MapCallout; label: string; type: 'site' | 'spawn' | 'callout'; x: number; y: number };

function strategicPoints(map: ValorantMap): StrategicPoint[] {
  const xMul = map.xMultiplier;
  const yMul = map.yMultiplier;
  const xAdd = map.xScalarToAdd;
  const yAdd = map.yScalarToAdd;
  if (![xMul, yMul, xAdd, yAdd].every((value) => typeof value === 'number')) return [];

  return (map.callouts ?? []).flatMap((callout) => {
    const region = callout.regionName ?? '';
    const superRegion = callout.superRegionName ?? '';
    const combined = `${superRegion} ${region}`.toLowerCase();
    const isSpawn = /attacker.*spawn|spawn.*attacker|defender.*spawn|spawn.*defender/.test(combined)
      || (region.toLowerCase() === 'spawn' && /attacker|defender/.test(superRegion.toLowerCase()));
    const isSite = /site/i.test(region) || (/site/i.test(superRegion) && /^[abc]$/i.test(region));

    // VALORANT's map transform swaps game X/Y when projecting onto the minimap.
    const x = ((callout.location.y * xMul!) + xAdd!) * 100;
    const y = ((callout.location.x * yMul!) + yAdd!) * 100;
    if (!Number.isFinite(x) || !Number.isFinite(y) || x < -2 || x > 102 || y < -2 || y > 102) return [];

    let label = region;
    if (!isSpawn && !isSite) {
      const sup = superRegion.trim();
      label = sup && !region.toLowerCase().includes(sup.toLowerCase()) ? `${sup} ${region}` : region;
    } else if (isSpawn) {
      label = /attacker/i.test(combined) ? 'Attacker Spawn' : 'Defender Spawn';
    } else {
      const siteMatch = `${superRegion} ${region}`.match(/\b([ABC])\b/i);
      label = siteMatch ? `${siteMatch[1].toUpperCase()} Site` : region;
    }
    return [{ callout, label, type: isSpawn ? 'spawn' as const : isSite ? 'site' as const : 'callout' as const, x, y }];
  });
}

function AgentTipsPanel({ map }: { map: ValorantMap }) {
  const { language, text } = useLanguage();
  const { data: agents = [] } = useAgents();
  const tip = mapAgentTips[map.displayName.trim().toLowerCase()];
  return (
    <div className="rounded-xl border border-[#ff4655]/25 bg-[#17181b] p-4">
      <div className="mb-3 flex items-center gap-2 text-sm font-bold text-white"><Users size={15} className="text-[#ff4655]" /> {text('เอเจนท์ที่เหมาะกับแมพนี้', 'Agents that suit this map')}</div>
      {tip ? <>
        <div className="grid grid-cols-5 gap-2">{tip.agents.map((name) => { const agent = agents.find((item) => item.displayName.toLowerCase() === name.toLowerCase() || item.developerName?.toLowerCase() === name.toLowerCase()); return <div key={name} className="rounded-lg border border-white/10 bg-white/[0.03] p-2 text-center"><img src={agent?.displayIcon} alt="" className="mx-auto h-10 w-10 rounded-md bg-[#121214] object-contain" /><div className="mt-1 truncate text-[10px] font-semibold text-slate-200">{name}</div><div className="text-[9px] text-slate-500">{agent?.role?.displayName ?? ''}</div></div>; })}</div>
        <p className="mt-3 text-xs leading-6 text-slate-400">{language === 'th' ? tip.th : tip.en}</p>
        <p className="mt-2 text-[10px] leading-5 text-slate-600">{text('คำแนะนำทั่วไปสำหรับมือใหม่ ไม่ผูกกับแพตช์ล่าสุด เมต้าเปลี่ยนได้เสมอ', 'General beginner guidance, not tied to the latest patch. The meta can shift.')}</p>
      </> : <p className="text-xs leading-6 text-slate-500">{text('ยังไม่มีข้อมูลแนะนำสำหรับแมพนี้', 'No agent recommendations for this map yet.')}</p>}
    </div>
  );
}

function MapTacticalPanel({ map }: { map: ValorantMap }) {
  const { text } = useLanguage();
  const [showLabels, setShowLabels] = useState(true);
  const [aspect, setAspect] = useState(1);
  const points = useMemo(() => strategicPoints(map), [map]);
  const calloutCount = points.filter((point) => point.type === 'callout').length;
  const sites = points.filter((point) => point.type === 'site');
  const spawns = points.filter((point) => point.type === 'spawn');
  const fallbackCallouts = (map.callouts ?? []).slice(0, 12);

  return (
    <div className="mt-5 grid gap-5">
      <div>
        <div className="mb-2 flex items-center justify-between gap-3"><div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[.18em] text-cyan-200"><Crosshair size={14} /> {text('แผนผังจุดสำคัญ', 'Tactical minimap')}</div><button onClick={() => setShowLabels((value) => !value)} className="rounded-md border border-white/10 px-2 py-1 text-[10px] font-semibold text-slate-300 transition hover:border-[#ff4655]/50">{showLabels ? text(`ซ่อนชื่อจุด (${calloutCount})`, `Hide callout names (${calloutCount})`) : text(`แสดงชื่อจุด (${calloutCount})`, `Show callout names (${calloutCount})`)}</button></div>
        <div style={{ aspectRatio: aspect }} className="relative mx-auto w-full max-w-[880px] overflow-hidden rounded-2xl border border-cyan-200/20 bg-[#09090a] shadow-[0_0_35px_rgba(255,70,85,.08)]">
          {map.displayIcon || map.listViewIcon ? <img src={map.displayIcon || map.listViewIcon || ''} alt={`${map.displayName} minimap`} className="absolute inset-0 h-full w-full object-contain" onLoad={(event) => { const { naturalWidth, naturalHeight } = event.currentTarget; if (naturalWidth && naturalHeight) setAspect(naturalWidth / naturalHeight); }} /> : <div className="absolute inset-0 grid place-items-center text-sm text-slate-500">{text('ไม่มีภาพ Minimap', 'Minimap unavailable')}</div>}
          <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(0deg,rgba(0,0,0,.14),transparent_30%,rgba(0,0,0,.1))]" />
          {points.map((point, index) => (
            <div key={`${point.label}-${index}`} className={`map-marker map-marker-${point.type} group`} style={{ left: `${point.x}%`, top: `${point.y}%` }} title={point.label}>
              <span className="map-marker-dot">{point.type === 'site' ? point.label.charAt(0) : point.type === 'spawn' ? (point.label.startsWith('Attacker') ? 'ATK' : 'DEF') : ''}</span>
              {(point.type !== 'callout' || showLabels) && <span className={`map-marker-label ${point.x > 68 ? 'map-marker-label-left' : ''}`}>{point.label}</span>}
            </div>
          ))}
        </div>
        <div className="mt-3 flex flex-wrap gap-4 text-[11px] text-slate-400"><span className="flex items-center gap-2"><span className="h-3 w-3 rounded-full bg-[#ff4655] shadow-[0_0_9px_rgba(255,73,107,.6)]" /> {text('จุดวาง Spike', 'Spike site')}</span><span className="flex items-center gap-2"><span className="h-3 w-3 rounded-full bg-zinc-400 shadow-[0_0_9px_rgba(200,200,205,.5)]" /> {text('จุดเกิด', 'Spawn')}</span></div>
      </div>

      <div className="space-y-4">
        <div className="grid gap-3 sm:grid-cols-2">
          <div className="rounded-xl border border-cyan-200/15 bg-[#17181b] p-4">
            <div className="mb-3 flex items-center gap-2 text-sm font-bold text-cyan-100"><Target size={16} /> {text('จุดวาง Spike', 'Spike sites')}</div>
            {sites.length > 0 ? <div className="grid grid-cols-2 gap-2">{sites.map((point, index) => <div key={`${point.label}-${index}`} className="rounded-lg border border-rose-300/15 bg-rose-400/[0.06] p-3"><div className="font-display text-xl font-bold text-rose-200">{point.label}</div><div className="mt-1 text-[10px] text-slate-500">{text('ตำแหน่งโจมตี / ป้องกัน', 'Plant and retake area')}</div></div>)}</div> : <p className="text-xs leading-6 text-slate-500">{text('API ยังไม่มีพิกัดจุดวาง Spike สำหรับแผนที่นี้', 'The API does not provide site coordinates for this map.')}</p>}
          </div>
          <div className="rounded-xl border border-cyan-200/15 bg-[#17181b] p-4">
            <div className="mb-3 flex items-center gap-2 text-sm font-bold text-cyan-100"><RadioTower size={16} /> {text('จุดเกิดของทั้งสองทีม', 'Team spawns')}</div>
            {spawns.length > 0 ? <div className="space-y-2">{spawns.map((point, index) => <div key={`${point.label}-${index}`} className="flex items-center justify-between gap-3 rounded-lg border border-cyan-200/10 bg-cyan-300/[0.04] px-3 py-2"><span className="text-xs font-semibold text-slate-200">{point.label}</span><span className="text-[10px] text-cyan-200">{text('แสดงบนแผนที่', 'On minimap')}</span></div>)}</div> : <p className="text-xs leading-6 text-slate-500">{text('ไม่พบพิกัดจุดเกิดในข้อมูล API', 'Spawn coordinates are not available in the API response.')}</p>}
          </div>
        </div>
        <AgentTipsPanel map={map} />
        <div className="rounded-xl border border-white/10 bg-[#17181b] p-4">
          <div className="mb-2 flex items-center gap-2 text-sm font-bold text-slate-100"><Shield size={15} className="text-cyan-200" /> {text('วิธีอ่านแผนที่', 'How to read this map')}</div>
          <p className="text-xs leading-6 text-slate-400">{text('จุดสีแดงคือพื้นที่วาง Spike เช่น A Site หรือ B Site ส่วนจุดสีฟ้าคือจุดเกิดของฝั่งบุกและฝั่งรับ ใช้ Callout เหล่านี้สื่อสารกับเพื่อนร่วมทีม เช่น แจ้งตำแหน่งศัตรู วางแผนเข้ายึดพื้นที่ หรือหมุนกลับไปป้องกันไซต์', 'Red markers identify Spike plant areas such as A Site or B Site. Cyan markers show attacker and defender spawn locations. Use these callouts to communicate enemy positions, plan site hits, and coordinate rotations.')}</p>
          {fallbackCallouts.length > 0 && <div className="mt-3 border-t border-white/10 pt-3"><div className="mb-2 text-[10px] font-bold uppercase tracking-wider text-slate-500">{text('ตัวอย่าง Callouts', 'Sample callouts')}</div><div className="flex flex-wrap gap-1.5">{fallbackCallouts.map((callout, index) => <span key={`${callout.regionName}-${index}`} className="rounded-md border border-white/10 bg-white/[0.03] px-2 py-1 text-[10px] text-slate-300">{callout.superRegionName && callout.superRegionName !== 'Mid' ? `${callout.superRegionName} ` : ''}{callout.regionName}</span>)}</div></div>}
        </div>
      </div>
    </div>
  );
}

export default function MapAdvisorPage() {
  const { data: agents = [], isLoading: agentsLoading, isError: agentsError, error: agentError, refetch: refetchAgents } = useAgents();
  const { data: allMaps = [], isLoading: mapsLoading, isError: mapsError, error: mapError, refetch: refetchMaps } = useMaps();
  // Drop duplicate names (e.g. two training grounds) and list the standard 5v5 maps first.
  const maps = useMemo(() => {
    const seen = new Set<string>();
    const unique = allMaps.filter((map) => (seen.has(map.displayName) ? false : (seen.add(map.displayName), true)));
    const isMain = (map: ValorantMap) => Boolean(map.tacticalDescription);
    return [...unique.filter(isMain), ...unique.filter((map) => !isMain(map))];
  }, [allMaps]);
  const teamSlots = useValoStore((state) => state.teamSlots);
  const setTeamSlot = useValoStore((state) => state.setTeamSlot);
  const clearTeam = useValoStore((state) => state.clearTeam);
  const { text } = useLanguage();
  const [selectedMapId, setSelectedMapId] = useState('');
  const hasMinimap = (map: ValorantMap) => Boolean(map.tacticalDescription && (map.displayIcon || map.listViewIcon) && (map.callouts?.length ?? 0) > 0);
  const mainMaps = maps.filter(hasMinimap);
  const otherMaps = maps.filter((map) => !hasMinimap(map));
  const selectedMap = maps.find((map) => map.uuid === selectedMapId) ?? maps[0];
  const filled = Object.values(teamSlots).filter(Boolean).length;
  const chosen = useMemo(() => new Set(Object.values(teamSlots).filter(Boolean)), [teamSlots]);
  const duplicateCount = Object.values(teamSlots).filter(Boolean).length - chosen.size;

  if (agentsLoading || mapsLoading) return <LoadingState label={text('กำลังโหลดข้อมูลเอเจนท์และแผนที่...', 'Loading agents and maps...')} />;
  if (agentsError) return <ErrorState message={agentError instanceof Error ? agentError.message : text('โหลดเอเจนท์ไม่ได้', 'Could not load agents.')} onRetry={() => void refetchAgents()} />;
  if (mapsError) return <ErrorState message={mapError instanceof Error ? mapError.message : text('โหลดแผนที่ไม่ได้', 'Could not load maps.')} onRetry={() => void refetchMaps()} />;

  return (
    <div className="space-y-8">
      <section className="neon-panel rounded-3xl p-6 sm:p-8">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-cyan-300"><MapPinned size={14} /> Map & team advisor / 03</div>
        <h1 className="mt-2 font-display text-3xl font-bold text-white sm:text-4xl">{text('วางแผนแผนที่และจัดทีม', 'Map tactics & team builder')}</h1>
        <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-400">{text('ดูรายละเอียดแต่ละด่าน จุดเกิด จุดวาง Spike และจัดเอเจนท์ให้ครบ 4 ตำแหน่งหลักพร้อม Flex อีก 1 ตำแหน่ง', 'Explore each map, attacker and defender spawns, Spike sites, and build a squad with four core roles plus one Flex.')}</p>
      </section>

      <section className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
        <div className="space-y-4">
          <div className="flex items-center justify-between gap-3"><h2 className="font-display text-xl font-bold text-white">{text('แผนที่ในเกม', 'Game maps')}</h2><span className="text-[10px] text-slate-500">{text('แผนที่หลักอยู่ก่อน · กดเพื่อสลับ', 'Main maps first · tap to switch')}</span></div>
          <div className="grid grid-cols-3 gap-2 sm:grid-cols-4">{mainMaps.map((map) => { const active = map.uuid === selectedMap?.uuid; return <button key={map.uuid} onClick={() => setSelectedMapId(map.uuid)} aria-pressed={active} className={`group overflow-hidden rounded-xl border bg-[#1a1b1e] text-left transition ${active ? 'border-[#ff4655] shadow-[0_0_18px_rgba(255,70,85,.3)]' : 'border-white/10 hover:border-[#ff4655]/50'}`}><img src={map.listViewIcon ?? map.splash ?? ''} alt="" className={`h-16 w-full object-cover transition ${active ? 'opacity-100' : 'opacity-60 group-hover:opacity-100'}`} /><div className={`px-2 py-1.5 text-[11px] font-semibold ${active ? 'text-white' : 'text-slate-300'}`}>{map.displayName}</div></button>; })}</div>
          {otherMaps.length > 0 && <details className="rounded-xl border border-white/10 bg-[#17181b] p-3"><summary className="cursor-pointer text-xs font-semibold text-slate-400">{text(`แผนที่โหมด Custom (${otherMaps.length})`, `Custom mode maps (${otherMaps.length})`)}</summary><div className="mt-3 grid grid-cols-3 gap-2 sm:grid-cols-4">{otherMaps.map((map) => { const active = map.uuid === selectedMap?.uuid; return <button key={map.uuid} onClick={() => setSelectedMapId(map.uuid)} aria-pressed={active} className={`group overflow-hidden rounded-xl border bg-[#1a1b1e] text-left transition ${active ? 'border-[#ff4655] shadow-[0_0_18px_rgba(255,70,85,.3)]' : 'border-white/10 hover:border-[#ff4655]/50'}`}><img src={map.listViewIcon ?? map.splash ?? ''} alt="" className={`h-16 w-full object-cover transition ${active ? 'opacity-100' : 'opacity-60 group-hover:opacity-100'}`} /><div className={`px-2 py-1.5 text-[11px] font-semibold ${active ? 'text-white' : 'text-slate-300'}`}>{map.displayName}</div></button>; })}</div></details>}
          {selectedMap && <article className="neon-panel overflow-hidden rounded-2xl">
            <div className="relative h-64 sm:h-80"><img src={selectedMap.splash ?? selectedMap.listViewIcon ?? ''} alt={selectedMap.displayName} className="h-full w-full object-cover" /><div className="absolute inset-0 bg-gradient-to-t from-[#0e0e10] via-[#0e0e10]/15 to-transparent" /><div className="absolute bottom-4 left-5"><div className="text-xs font-bold uppercase tracking-widest text-cyan-200">Battlefield // {text('พื้นที่ปฏิบัติการ', 'Combat zone')}</div><h3 className="font-display text-3xl font-bold text-white">{selectedMap.displayName}</h3>{selectedMap.coordinates && <div className="mt-1 text-xs text-slate-300">{selectedMap.coordinates}</div>}</div></div>
            <div className="p-5"><p className="text-sm leading-7 text-slate-300">{selectedMap.narrativeDescription || selectedMap.tacticalDescription || text('เลือกแผนที่เพื่อดูรายละเอียดและเตรียมแผนก่อนเริ่มเกม', 'Select a map to review the layout before the match.')}</p><MapTacticalPanel key={selectedMap.uuid} map={selectedMap} /></div>
          </article>}
        </div>

        <div className="space-y-4">
          <div className="flex items-center justify-between gap-3"><div><h2 className="font-display text-xl font-bold text-white">Team Composition</h2><p className="mt-1 text-xs text-slate-500">{text('เลือกตัวหลัก 4 ตำแหน่ง + Flex', 'Pick four core roles + Flex')}</p></div><span className="rounded-full border border-cyan-200/25 bg-cyan-200/10 px-3 py-1 text-xs font-bold text-cyan-100">{filled}/5</span></div>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">{roleSlots.map(({ key }) => <TeamAgentCard key={key} slot={key} agents={agents} selectedId={teamSlots[key]} onSelect={(agentId) => setTeamSlot(key, agentId)} />)}</div>
          <div className="rounded-xl border border-cyan-200/15 bg-[#1a1b1e] p-4">
            <div className="mb-2 flex items-center justify-between"><span className="text-sm font-bold text-white">{text('ความพร้อมของทีม', 'Team readiness')}</span><Users size={16} className="text-cyan-200" /></div>
            <div className="h-2 overflow-hidden rounded-full bg-[#0e0e10]"><div className="h-full rounded-full bg-gradient-to-r from-cyan-400 to-blue-500 transition-all" style={{ width: `${filled * 20}%`, boxShadow: '0 0 12px rgba(255,70,85,.55)' }} /></div>
            <div className="mt-2 flex items-center justify-between text-xs text-slate-500"><span>{text(`เลือกเอเจนท์แล้ว ${filled} ตำแหน่ง`, `${filled} roles selected`)}</span><span>{Math.round(filled * 20)}%</span></div>
            {duplicateCount > 0 && <p className="mt-2 text-xs text-amber-300">{text(`มีเอเจนท์ซ้ำกัน ${duplicateCount} ตำแหน่ง ลองเปลี่ยนตัวละครให้ครบทีม`, `${duplicateCount} duplicate agent picks. Choose unique agents for the squad.`)}</p>}
            {filled === 5 && duplicateCount === 0 && <p className="mt-3 flex items-center gap-2 text-xs text-emerald-300"><CheckCircle2 size={14} /> {text('ทีมครบ 5 ตำแหน่งแล้ว พร้อมนำไปใช้วางแผน', 'Full five-agent squad ready for planning.')}</p>}
            <button onClick={clearTeam} className="mt-4 w-full rounded-lg border border-white/10 px-3 py-2 text-xs font-semibold text-slate-400 transition hover:border-rose-400/50 hover:text-rose-300">{text('ล้างทีมทั้งหมด', 'Clear squad')}</button>
          </div>
        </div>
      </section>
    </div>
  );
}
