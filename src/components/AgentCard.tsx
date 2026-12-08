import { Heart, ArrowUpRight, Sparkles } from 'lucide-react';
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
  
  return (
    <article className="agent-card group relative overflow-hidden rounded-2xl border border-cyan-300/15 bg-[#101a2c] transition duration-300">
      <Link to={`/agent/${agent.uuid}`} className="block outline-none focus-visible:ring-2 focus-visible:ring-cyan-300">
        <div className="relative flex h-48 items-end justify-center overflow-hidden bg-[radial-gradient(ellipse_at_50%_90%,rgba(0,229,255,.22),transparent_56%),linear-gradient(135deg,#1a2a43,#0b1222)] sm:h-56">
          {agent.background && <img src={agent.background} alt="" className="absolute inset-0 h-full w-full object-cover opacity-25 transition duration-500 group-hover:scale-110 group-hover:opacity-40" loading="lazy" />}
          <div className="absolute inset-0 bg-[linear-gradient(120deg,transparent_35%,rgba(0,235,255,.07),transparent_70%)]" />
          <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#101a2c] via-[#101a2c]/65 to-transparent" />
          <img src={agent.fullPortrait || agent.displayIcon} alt={agent.displayName} className="agent-portrait relative z-10 h-[92%] max-w-[90%] object-contain object-bottom" loading="lazy" />
          <span className="absolute left-3 top-3 rounded-full border border-cyan-200/20 bg-[#07111e]/80 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-cyan-100 backdrop-blur">{role}</span>
          <span className="absolute bottom-3 left-3 inline-flex items-center gap-1 text-[9px] font-bold uppercase tracking-[.2em] text-cyan-100/65 opacity-0 transition duration-300 group-hover:opacity-100"><Sparkles size={11} /> {text('แตะเพื่อดูข้อมูล', 'Click to inspect')}</span>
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
        aria-label={isSaved ? text(`นำ ${agent.displayName} ออกจากรายการโปรด`, `Remove ${agent.displayName} from favorites`) : text(`บันทึก ${agent.displayName}`, `Save ${agent.displayName}`)}
        className={`absolute right-3 top-3 z-20 flex h-9 w-9 items-center justify-center rounded-full border backdrop-blur transition hover:scale-110 ${isSaved ? 'border-[#ff4655]/60 bg-[#ff4655] text-white shadow-[0_0_18px_rgba(255,70,85,.45)]' : 'border-cyan-100/25 bg-[#07111e]/80 text-slate-300 hover:border-cyan-200 hover:text-cyan-100'}`}
      >
        <Heart size={16} fill={isSaved ? 'currentColor' : 'none'} />
      </button>
    </article>
  );
}
