import { ExternalLink, Info, Users } from 'lucide-react';
import { useLanguage } from '../i18n';

export default function AboutPage() {
  const { language, text } = useLanguage();
  const apiLanguage = language === 'th' ? 'th-TH' : 'en-US';
  const sources = [
    { label: 'Valorant API — Agents', url: `https://valorant-api.com/v1/agents?isPlayableCharacter=true&language=${apiLanguage}` },
    { label: 'Valorant API — Weapons', url: `https://valorant-api.com/v1/weapons?language=${apiLanguage}` },
    { label: 'Valorant API — Maps', url: `https://valorant-api.com/v1/maps?language=${apiLanguage}` },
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
          {[
            { name: 'นายณัฏฐ์ธนัน วิเชียรกันทา', id: '1680701016' },
            { name: 'สมหญิง รักเรียน', id: '66000002' },
            { name: 'สมศักดิ์ ตั้งใจ', id: '66000003' },
          ].map((member, index) => (
            <div key={index} className="rounded-xl border border-cyan-200/10 bg-[#080f1d] p-4">
              <div className="text-xs text-slate-500">
                {text(`สมาชิก ${index + 1}`, `Member ${index + 1}`)}
              </div>
              <div className="mt-2 font-semibold text-slate-200">
                {member.name}
              </div>
              <div className="mt-1 text-xs text-slate-500">
                {text(`รหัสนักศึกษา: ${member.id}`, `Student ID: ${member.id}`)}
              </div>
            </div>
          ))}
</div>
      </section>
      <section className="neon-panel rounded-2xl p-6">
        <div className="mb-4 flex items-center gap-2"><Info size={18} className="text-cyan-200" /><h2 className="font-display text-xl font-bold text-white">{text('แหล่งข้อมูล API', 'API data sources')}</h2></div>
        <div className="space-y-2">{sources.map((source) => <a key={source.label} href={source.url} target="_blank" rel="noreferrer" className="flex items-center justify-between gap-3 rounded-lg border border-cyan-200/10 bg-[#080f1d] 
        px-4 py-3 text-sm text-slate-300 transition hover:border-cyan-200/40 hover:text-cyan-100"><span>{source.label}</span><ExternalLink size={14} className="shrink-0 text-slate-500" /></a>)}</div>
      </section>
    </div>
  );
}
