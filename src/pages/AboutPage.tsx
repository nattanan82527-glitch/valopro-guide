import { ExternalLink, Info, Users } from 'lucide-react';
import { useLanguage } from '../i18n';
import { members } from '../data/members';

export default function AboutPage() {
  const { language, text } = useLanguage();
  const apiLanguage = language === 'th' ? 'th-TH' : 'en-US';
  const sources = [
    { label: 'Valorant API — Agents', url: `https://valorant-api.com/v1/agents?isPlayableCharacter=true&language=${apiLanguage}` },
    { label: 'Valorant API — Weapons', url: `https://valorant-api.com/v1/weapons?language=${apiLanguage}` },
    { label: 'Valorant API — Maps', url: `https://valorant-api.com/v1/maps?language=${apiLanguage}` },
    { label: 'Valorant API — Documentation', url: 'https://dash.valorant-api.com/' },
  ];

  return (
    <div className="mx-auto max-w-4xl space-y-7">
      <section className="neon-panel rounded-3xl p-7 sm:p-10">
        <div className="text-xs font-bold uppercase tracking-[0.2em] text-cyan-300">About this project</div>
        <h1 className="mt-2 font-display text-4xl font-bold text-white">{text('เกี่ยวกับ VALOPRO-GUIDE', 'About VALOPRO-GUIDE')}</h1>
        <p className="mt-4 text-sm leading-7 text-slate-300">{text('VALOPRO-GUIDE เป็นเว็บไซต์รวบรวมข้อมูลเอเจนท์ สกิล อาวุธ แผนที่ และแนวทางบริหารเครดิตในเกม VALORANT สำหรับผู้เล่นใหม่ เน้นอธิบายด้วยภาษาที่เข้าใจง่ายและช่วยให้เตรียมตัวก่อนเข้าเล่นจริง',
           'VALOPRO-GUIDE is a beginner-friendly VALORANT reference for agents, abilities, weapons, maps, and round-by-round credit management. It presents game information in a clear format to help players prepare before entering a match.')}</p>
      </section>
      <section className="neon-panel rounded-2xl p-6">
        <div className="grid gap-3 sm:grid-cols-3">
          {members.map((member, index) => (
            <div key={index} className="rounded-xl border border-white/10 bg-[#121214] p-4 text-center">
              {member.photo ? <img src={member.photo} alt={member.name} className="mx-auto h-24 w-24 rounded-full border-2 border-[#ff4655]/60 object-cover" /> : <div className="mx-auto grid h-24 w-24 place-items-center rounded-full border-2 border-dashed border-white/20 bg-white/5 font-display text-2xl font-bold text-slate-400">{(member.nickname || member.name || '?').charAt(0)}</div>}
              <div className="mt-3 text-xs text-slate-500">{text(`สมาชิก ${index + 1}`, `Member ${index + 1}`)}</div>
              <div className="mt-1 font-semibold text-slate-100">{member.name || text('(ยังไม่ระบุชื่อ)', '(name not set)')}</div>
              <div className="mt-1 text-xs text-slate-400">{text('ชื่อเล่น', 'Nickname')}: {member.nickname || '—'}</div>
              <div className="mt-1 text-xs text-slate-400">{text('รหัสนักศึกษา', 'Student ID')}: {member.studentId || '—'}</div>
              <div className="mt-3 rounded-lg bg-[#ff4655]/10 px-3 py-2 text-left text-xs leading-5 text-slate-300"><b className="text-[#ff6f7b]">{text('หน้าที่ความรับผิดชอบ', 'Responsibilities')}:</b> {member.role || '—'}</div>
            </div>
          ))}
</div>
      </section>
      <section className="neon-panel rounded-2xl p-6">
        <div className="mb-4 flex items-center gap-2"><Info size={18} className="text-cyan-200" /><h2 className="font-display text-xl font-bold text-white">{text('แหล่งข้อมูล API', 'API data sources')}</h2></div>
        <div className="space-y-2">{sources.map((source) => <a key={source.label} href={source.url} target="_blank" rel="noreferrer" className="flex items-center justify-between gap-3 rounded-lg border border-cyan-200/10 bg-[#121214] 
        px-4 py-3 text-sm text-slate-300 transition hover:border-cyan-200/40 hover:text-cyan-100"><span>{source.label}</span><ExternalLink size={14} className="shrink-0 text-slate-500" /></a>)}</div>
        <p className="mt-4 text-[11px] leading-5 text-slate-500">{text('ข้อมูลและรูปภาพทั้งหมดมาจาก valorant-api.com (Public REST API) VALORANT เป็นเครื่องหมายการค้าของ Riot Games โปรเจกต์นี้เพื่อการศึกษา ไม่เกี่ยวข้องกับ Riot Games', 'All data and images come from valorant-api.com (public REST API). VALORANT is a trademark of Riot Games. Educational project, not affiliated with Riot Games.')}</p>
      </section>
    </div>
  );
}
