import { Heart, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { Agent } from '../types/valorant';
import { getAgentRole } from '../utils/valoHelper';
import { useValoStore } from '../stores/useValoStore';
import { useLanguage } from '../i18n';

interface AgentCardProps { agent: Agent; }

export default function AgentCard({ agent }: AgentCardProps) {
  const isSaved = useValoStore((state) => state.savedIds.includes(agent.uuid));
  const toggleSaved = useValoStore((state) => state.toggleSaved);
  const { language, text } = useLanguage();
  const role = getAgentRole(agent, language);
  const abilities = agent.abilities.filter((ability) => ability.displayName && ability.displayIcon && ability.slot !== 'Passive').slice(0, 4);
  
  return (
    <article className="agent-card group relative overflow-hidden rounded-2xl border border-cyan-300/15 bg-[#1a1b1e] transition duration-300">
      <Link to={`/agent/${agent.uuid}`} className="block outline-none focus-visible:ring-2 focus-visible:ring-cyan-300">
        <div className="relative flex h-48 items-end justify-center overflow-hidden bg-[radial-gradient(ellipse_at_50%_90%,rgba(255,70,85,.22),transparent_56%),linear-gradient(135deg,#26272b,#111113)] sm:h-56">
          {agent.background && <img src={agent.background} alt="" className="absolute inset-0 h-full w-full object-cover opacity-25 transition duration-500 group-hover:scale-110 group-hover:opacity-40" loading="lazy" />}
          <div className="absolute inset-0 bg-[linear-gradient(120deg,transparent_35%,rgba(255,70,85,.07),transparent_70%)]" />
          <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#1a1b1e] via-[#1a1b1e]/65 to-transparent" />
          <img src={agent.fullPortrait || agent.displayIcon} alt={agent.displayName} className="agent-portrait relative z-10 h-[92%] max-w-[90%] object-contain object-bottom" loading="lazy" />
          <span className="absolute left-3 top-3 rounded-full border border-cyan-200/20 bg-[#0e0e10]/80 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-cyan-100 backdrop-blur">{role}</span>
          <div className="agent-popup pointer-events-none absolute inset-x-2 bottom-2 z-20 rounded-xl border border-[#ff4655]/40 bg-[#0e0e10]/95 p-3 opacity-0 shadow-[0_8px_30px_rgba(0,0,0,.6)] backdrop-blur transition duration-300 group-hover:translate-y-0 group-hover:opacity-100">
            <div className="mb-2 text-[9px] font-bold uppercase tracking-[.2em] text-[#ff4655]">{text('สกิลของเอเจนท์', 'Abilities')}</div>
            <ul className="grid grid-cols-2 gap-x-3 gap-y-1.5">
              {abilities.map((ability) => <li key={ability.slot} className="flex items-center gap-2 text-[11px] font-semibold text-white"><img src={ability.displayIcon} alt="" className="h-6 w-6 shrink-0 rounded bg-white/10 p-0.5" /><span className="truncate">{ability.displayName}</span></li>)}
            </ul>
          </div>
        </div>
        <div className="p-4">
          <div className="flex items-center justify-between gap-2">
            <h3 className="font-display text-xl font-bold text-white transition group-hover:text-cyan-100">{agent.displayName}</h3>
            <ArrowUpRight size={17} className="text-slate-500 transition group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-cyan-200" />
          </div>
          <p className="mt-2 line-clamp-2 min-h-10 text-xs leading-5 text-slate-400">{agent.description || text('ดูรายละเอียดความสามารถของเอเจนท์คนนี้', 'Explore this agent’s abilities and role.')}</p>
        </div>
      </Link>
      <button
        onClick={() => toggleSaved(agent.uuid)}
        aria-label={isSaved ? text(`นำ ${agent.displayName} ออกจากรายการโปรด`, `Remove ${agent.displayName} from favorites`) : text(`กดถูกใจ ${agent.displayName}`, `Like ${agent.displayName}`)}
        className={`absolute right-3 top-3 z-20 flex h-9 w-9 items-center justify-center rounded-full border backdrop-blur transition hover:scale-110 ${isSaved ? 'border-[#ff4655]/60 bg-[#ff4655] text-white shadow-[0_0_18px_rgba(255,70,85,.45)]' : 'border-cyan-100/25 bg-[#0e0e10]/80 text-slate-300 hover:border-cyan-200 hover:text-cyan-100'}`}
      >
        <Heart size={16} fill={isSaved ? 'currentColor' : 'none'} />
      </button>
    </article>
  );
}
