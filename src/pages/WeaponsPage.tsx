import { useMemo, useState } from 'react';
import { createPortal } from 'react-dom';
import { Crosshair, Play, RotateCcw, Search, Sparkles, X } from 'lucide-react';
import { ErrorState, LoadingState } from '../components/ApiState';
import { useWeapons } from '../hooks/useValorant';
import type { Weapon, WeaponChroma, WeaponSkin } from '../types/valorant';
import { useLanguage } from '../i18n';

const categories = [
  { key: 'all', th: 'ทั้งหมด', en: 'All' },
  { key: 'Sidearm', th: 'ปืนพก (Sidearms)', en: 'Sidearms' },
  { key: 'SMG', th: 'ปืนกลเบา (SMGs)', en: 'SMGs' },
  { key: 'Shotgun', th: 'ลูกซอง (Shotguns)', en: 'Shotguns' },
  { key: 'Rifle', th: 'ไรเฟิล (Rifles)', en: 'Rifles' },
  { key: 'Sniper', th: 'สไนเปอร์ (Snipers)', en: 'Snipers' },
  { key: 'Heavy', th: 'ปืนกลหนัก (Heavy)', en: 'Heavy' },
  { key: 'Melee', th: 'มีด (Melee)', en: 'Melee' },
];

const categoryOf = (weapon: Weapon) => weapon.category.replace('EEquippableCategory::', '');
const skinImage = (skin: WeaponSkin) => skin.displayIcon || skin.chromas[0]?.fullRender || skin.chromas[0]?.displayIcon || '';
const playableSkins = (weapon: Weapon) => weapon.skins.filter((skin) => skinImage(skin) && !/^standard|^random favorite/i.test(skin.displayName));
const skinVideo = (skin: WeaponSkin, chroma?: WeaponChroma) => chroma?.streamedVideo || [...skin.levels].reverse().find((level) => level.streamedVideo)?.streamedVideo || skin.chromas.find((item) => item.streamedVideo)?.streamedVideo || '';

function WeaponModal({ weapon, onClose }: { weapon: Weapon; onClose: () => void }) {
  const { text } = useLanguage();
  const skins = useMemo(() => playableSkins(weapon), [weapon]);
  const [skin, setSkin] = useState<WeaponSkin | null>(null);
  const [chroma, setChroma] = useState<WeaponChroma | null>(null);
  const [video, setVideo] = useState(false);
  const [query, setQuery] = useState('');
  const shown = skins.filter((item) => item.displayName.toLowerCase().includes(query.trim().toLowerCase()));
  const stats = weapon.weaponStats;
  const image = chroma?.fullRender || chroma?.displayIcon || (skin ? skinImage(skin) : weapon.displayIcon);
  const title = chroma && chroma.displayName && skin && chroma.displayName !== skin.displayName ? chroma.displayName : skin?.displayName ?? weapon.displayName;
  const videoUrl = skin ? skinVideo(skin, chroma ?? undefined) : '';
  const reset = () => { setSkin(null); setChroma(null); setVideo(false); };

  return createPortal(
    <div className="fixed inset-0 z-[70] flex items-center justify-center bg-black/80 p-3 backdrop-blur-sm" onClick={onClose}>
      <div className="max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-[#ff4655]/30 bg-[#17181b] p-5 shadow-2xl" onClick={(event) => event.stopPropagation()}>
        <div className="flex items-start justify-between gap-3">
          <div><div className="text-[10px] font-bold uppercase tracking-widest text-[#ff4655]">{weapon.shopData?.categoryText ?? categoryOf(weapon)}</div><h2 className="font-display text-2xl font-bold text-white sm:text-3xl">{title}</h2></div>
          <div className="flex items-center gap-2">
            {skin && <button onClick={reset} className="inline-flex items-center gap-1 rounded-lg border border-[#ff4655]/40 px-3 py-1.5 text-[11px] font-bold text-white hover:bg-[#ff4655]/15"><RotateCcw size={12} /> {text('กลับเป็นปืนต้นฉบับ', 'Back to base weapon')}</button>}
            <button onClick={onClose} aria-label="close" className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-white hover:bg-[#ff4655]"><X size={16} /></button>
          </div>
        </div>

        <div className="relative mt-4 overflow-hidden rounded-xl border border-white/10 bg-[#0e0e10]">
          {video && videoUrl ? <video key={videoUrl} src={videoUrl} controls autoPlay className="mx-auto max-h-[340px] w-full" /> : <div className="grid min-h-[200px] place-items-center p-6 sm:min-h-[260px]"><img src={image || weapon.displayIcon} alt={title} className="max-h-60 w-full object-contain drop-shadow-[0_0_24px_rgba(255,70,85,.25)]" /></div>}
          {skin && !video && <div className="flex flex-wrap items-center justify-center gap-3 pb-4">
            {skin.chromas.length > 1 && <div className="flex items-center gap-2 rounded-full bg-black/50 px-3 py-1.5">{skin.chromas.map((item) => <button key={item.uuid} onClick={() => setChroma(item)} title={item.displayName} className={`h-6 w-6 overflow-hidden rounded-full border-2 ${chroma?.uuid === item.uuid ? 'border-[#ff4655]' : 'border-white/30'}`}>{item.swatch ? <img src={item.swatch} alt="" className="h-full w-full object-cover" /> : <span className="block h-full w-full bg-zinc-500" />}</button>)}</div>}
            {videoUrl && <button onClick={() => setVideo(true)} className="inline-flex items-center gap-1.5 rounded-full bg-[#ff4655] px-3 py-1.5 text-[11px] font-bold text-white"><Play size={12} fill="currentColor" /> {text('ดูวิดีโอตัวอย่างเอฟเฟกต์', 'Watch effects preview')}</button>}
          </div>}
          {video && <div className="pb-3 text-center"><button onClick={() => setVideo(false)} className="rounded-md bg-white/10 px-3 py-1 text-[11px] font-bold text-white hover:bg-white/20">{text('กลับไปดูรูปสกิน', 'Back to skin image')}</button></div>}
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-3"><h3 className="flex items-center gap-2 font-display text-base font-bold text-white"><Sparkles size={15} className="text-[#ff4655]" /> {text(`เลือกสกินของ ${weapon.displayName} (${skins.length})`, `Skins for ${weapon.displayName} (${skins.length})`)}</h3><label className="relative"><Search size={13} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-500" /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder={text('ค้นหาชื่อสกิน...', 'Search skins...')} className="w-44 rounded-lg border border-white/10 bg-[#0e0e10] py-1.5 pl-8 pr-2 text-xs text-white outline-none focus:border-[#ff4655]/60" /></label></div>
        <div className="mt-3 grid max-h-64 grid-cols-2 gap-2 overflow-y-auto pr-1 sm:grid-cols-3 md:grid-cols-4">
          {shown.map((item) => <button key={item.uuid} onClick={() => { setSkin(item); setChroma(null); setVideo(false); }} className={`rounded-lg border bg-[#121214] p-2 text-center transition hover:border-[#ff4655]/60 ${skin?.uuid === item.uuid ? 'border-[#ff4655] bg-[#ff4655]/10' : 'border-white/10'}`}><img src={skinImage(item)} alt="" loading="lazy" className="mx-auto h-12 w-full object-contain" /><div className="mt-1 line-clamp-2 text-[10px] font-semibold leading-4 text-slate-300">{item.displayName}</div></button>)}
          {shown.length === 0 && <p className="col-span-full py-6 text-center text-xs text-slate-500">{text('ไม่พบสกินที่ค้นหา', 'No skins found.')}</p>}
        </div>

        {stats && <div className="mt-5 grid grid-cols-2 gap-2 sm:grid-cols-4">
          {[[text('อัตราการยิง', 'Fire rate'), `${stats.fireRate} ${text('นัด/วิ', 'rps')}`], [text('ความจุกระสุน', 'Magazine'), `${stats.magazineSize} ${text('นัด', 'rounds')}`], [text('เวลารีโหลด', 'Reload'), `${stats.reloadTimeSeconds} ${text('วิ', 's')}`], [text('ราคาซื้อ', 'Cost'), weapon.shopData ? `${weapon.shopData.cost.toLocaleString()} CR` : '—']].map(([label, value]) => <div key={label} className="rounded-lg border border-white/10 bg-[#121214] p-3 text-center"><div className="text-[10px] text-slate-500">{label}</div><div className="mt-1 font-display text-lg font-bold text-white">{value}</div></div>)}
        </div>}
        {stats && stats.damageRanges.length > 0 && <div className="mt-5"><h3 className="mb-2 font-display text-sm font-bold text-white">{text('ตารางความเสียหายตามระยะทาง (Damage Ranges)', 'Damage by range')}</h3><div className="overflow-hidden rounded-lg border border-white/10 text-center text-xs"><div className="grid grid-cols-4 bg-white/5 py-2 font-bold text-slate-300"><span>{text('ระยะทาง (เมตร)', 'Range (m)')}</span><span className="text-[#ff4655]">{text('หัว', 'Head')}</span><span>{text('ลำตัว', 'Body')}</span><span>{text('ขา', 'Leg')}</span></div>{stats.damageRanges.map((range) => <div key={range.rangeStartMeters} className="grid grid-cols-4 border-t border-white/5 py-2 text-slate-200"><span>{range.rangeStartMeters} - {range.rangeEndMeters}m</span><span className="font-bold text-[#ff4655]">{Math.round(range.headDamage)}</span><span>{Math.round(range.bodyDamage)}</span><span>{Math.round(range.legDamage)}</span></div>)}</div></div>}
      </div>
    </div>,
    document.body,
  );
}

export default function WeaponsPage() {
  const { data: weapons = [], isLoading, isError, error, refetch } = useWeapons();
  const { text, language } = useLanguage();
  const [category, setCategory] = useState('all');
  const [search, setSearch] = useState('');
  const [sort, setSort] = useState<'priceAsc' | 'priceDesc' | 'name'>('priceAsc');
  const [selected, setSelected] = useState<Weapon | null>(null);

  const list = useMemo(() => weapons
    .filter((weapon) => (category === 'all' || categoryOf(weapon) === category) && weapon.displayName.toLowerCase().includes(search.trim().toLowerCase()))
    .sort((a, b) => sort === 'name' ? a.displayName.localeCompare(b.displayName) : sort === 'priceAsc' ? (a.shopData?.cost ?? 0) - (b.shopData?.cost ?? 0) : (b.shopData?.cost ?? 0) - (a.shopData?.cost ?? 0)), [weapons, category, search, sort]);

  return (
    <div className="space-y-6">
      <section className="neon-panel flex flex-col justify-between gap-4 rounded-3xl p-6 sm:flex-row sm:items-center sm:p-8">
        <div><div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-cyan-300"><Crosshair size={14} /> Arsenal / 03</div><h1 className="mt-2 font-display text-3xl font-bold text-white sm:text-4xl">{text('คลังอาวุธและสกิน', 'Weapons & skins')} <span className="text-[#ff4655]">Valorant</span></h1><p className="mt-2 max-w-2xl text-sm leading-6 text-slate-400">{text('เช็กราคาซื้อในเกม สเปกปืน ตารางดาเมจ และกดที่ปืนเพื่อลองดูสกินพร้อมเปลี่ยนสี Chroma และดูวิดีโอตัวอย่าง', 'Check in-game prices, weapon stats, damage ranges, and open a weapon to preview skins, chromas, and videos.')}</p></div>
        <div className="rounded-xl border border-white/10 bg-[#121214] px-6 py-3 text-center"><div className="text-[10px] text-slate-500">{text('อาวุธทั้งหมด', 'Weapons')}</div><div className="font-display text-3xl font-bold text-white">{weapons.length || '—'}</div></div>
      </section>

      <section className="neon-panel rounded-2xl p-4">
        <div className="flex flex-wrap gap-2">{categories.map((item) => <button key={item.key} onClick={() => setCategory(item.key)} className={`rounded-full border px-3 py-1.5 text-[11px] font-bold transition ${category === item.key ? 'border-[#ff4655] bg-[#ff4655] text-white' : 'border-white/10 text-slate-300 hover:border-[#ff4655]/50'}`}>{language === 'th' ? item.th : item.en}</button>)}</div>
        <div className="mt-3 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <label className="relative sm:w-72"><Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" /><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder={text('ค้นหาชื่อปืน (เช่น Vandal, Phantom)...', 'Search weapons (e.g. Vandal, Phantom)...')} className="w-full rounded-lg border border-white/10 bg-[#0e0e10] py-2 pl-9 pr-3 text-xs text-white outline-none focus:border-[#ff4655]/60" /></label>
          <label className="flex items-center gap-2 text-xs text-slate-400">{text('เรียงตาม', 'Sort by')}<select value={sort} onChange={(event) => setSort(event.target.value as typeof sort)} className="rounded-lg border border-white/10 bg-[#0e0e10] px-3 py-2 text-xs text-white outline-none"><option value="priceAsc">{text('ราคา: ต่ำไปสูง', 'Price: low to high')}</option><option value="priceDesc">{text('ราคา: สูงไปต่ำ', 'Price: high to low')}</option><option value="name">{text('ชื่อ', 'Name')}</option></select></label>
        </div>
      </section>

      {isLoading && <LoadingState label={text('กำลังโหลดอาวุธจาก Valorant API...', 'Loading weapons from Valorant API...')} />}
      {isError && <ErrorState message={error instanceof Error ? error.message : text('โหลดข้อมูลอาวุธไม่ได้', 'Could not load weapons.')} onRetry={() => void refetch()} />}
      {!isLoading && !isError && <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{list.map((weapon) => (
        <button key={weapon.uuid} onClick={() => setSelected(weapon)} className="agent-card group rounded-2xl border border-white/10 bg-[#1a1b1e] p-4 text-left">
          <div className="flex items-start justify-between gap-2"><div><h3 className="font-display text-xl font-bold text-white">{weapon.displayName}</h3><div className="text-[10px] text-slate-500">{weapon.shopData?.categoryText ?? categoryOf(weapon)}</div></div>{weapon.shopData && <span className="rounded-md border border-[#ff4655]/40 bg-[#ff4655]/10 px-2 py-1 text-[10px] font-bold text-[#ff6f7b]">{weapon.shopData.cost.toLocaleString()} Credits</span>}</div>
          <div className="mt-3 grid h-28 place-items-center rounded-xl bg-[#0e0e10] p-3"><img src={weapon.displayIcon} alt={weapon.displayName} loading="lazy" className="max-h-full max-w-full object-contain transition duration-300 group-hover:scale-110" /></div>
          {weapon.weaponStats && <div className="mt-3 grid grid-cols-3 gap-2 text-center">{[[text('อัตรายิง', 'Fire rate'), `${weapon.weaponStats.fireRate}/s`], [text('กระสุน/แมก', 'Magazine'), weapon.weaponStats.magazineSize], [text('รีโหลด', 'Reload'), `${weapon.weaponStats.reloadTimeSeconds}s`]].map(([label, value]) => <div key={String(label)} className="rounded-lg bg-white/[0.04] py-2"><div className="text-[9px] text-slate-500">{label}</div><div className="text-xs font-bold text-white">{value}</div></div>)}</div>}
          <div className="mt-3 flex items-center justify-between text-[11px]"><span className="inline-flex items-center gap-1 text-slate-400"><Sparkles size={11} className="text-[#ff4655]" /> {text(`${playableSkins(weapon).length} สกิน`, `${playableSkins(weapon).length} skins`)}</span><span className="font-bold text-[#ff4655] transition group-hover:translate-x-1">{text('ดูสกิน & ดาเมจ →', 'Skins & damage →')}</span></div>
        </button>
      ))}</div>}
      {selected && <WeaponModal weapon={selected} onClose={() => setSelected(null)} />}
    </div>
  );
}
