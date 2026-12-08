import { NavLink, Outlet, useLocation } from 'react-router-dom';
import { Crosshair, Heart, Languages, Map, Menu, Users, Wallet, X, Radio } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useLanguage } from '../i18n';

export default function MainLayout() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { language, setLanguage, text } = useLanguage();
  const location = useLocation();
  useEffect(() => { window.scrollTo({ top: 0 }); }, [location.pathname]);
  const links = [
    { to: '/', label: text('เอเจนท์', 'Agents'), icon: Crosshair, end: true },
    { to: '/pool', label: 'My Pool', icon: Heart },
    { to: '/maps', label: text('จัดทีม / แผนที่', 'Team / Maps'), icon: Map },
    { to: '/economy', label: text('เครดิต 12 รอบ', '12-Round Economy'), icon: Wallet },
    { to: '/about', label: text('เกี่ยวกับ', 'About'), icon: Users },
  ];

  const toggleLanguage = () => setLanguage(language === 'th' ? 'en' : 'th');

  return (
    <div className="cyber-shell min-h-screen text-[#f3f3f3]">
      <div className="ambient-orb ambient-orb-cyan" />
      <div className="ambient-orb ambient-orb-red" />
      <header className="sticky top-0 z-50 border-b border-cyan-300/15 bg-[#0c0c0e]/85 backdrop-blur-2xl">
        <div className="header-scanline" />
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">
          <NavLink to="/" className="group flex min-w-0 items-center gap-3" onClick={() => { setMenuOpen(false); window.scrollTo({ top: 0, behavior: 'smooth' }); }}>
            <div className="brand-emblem flex h-10 w-10 shrink-0 items-center justify-center rounded-xl font-display text-xl font-bold text-white">V</div>
            <div className="min-w-0"><div className="truncate font-display text-lg font-bold tracking-wide text-white">VALO<span className="text-cyan-300">PRO</span><span className="text-[#ff5368]"> GUIDE</span></div><div className="flex items-center gap-1.5 text-[9px] uppercase tracking-[0.2em] text-cyan-100/45"><Radio size={9} className="text-cyan-300" /> Beginner tactical database</div></div>
          </NavLink>
          <nav className="hidden items-center gap-1 xl:flex">
            {links.map(({ to, label, icon: Icon, end }) => (
              <NavLink key={to} to={to} end={end} className={({ isActive }) => `nav-link flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-semibold transition ${isActive ? 'nav-link-active' : 'text-slate-400 hover:bg-cyan-300/[0.07] hover:text-cyan-100'}`}>
                <Icon size={15} /> {label}
              </NavLink>
            ))}
          </nav>
          <div className="flex shrink-0 items-center gap-2">
            <button onClick={toggleLanguage} className="language-toggle inline-flex h-10 items-center gap-2 rounded-lg border border-cyan-300/25 bg-cyan-300/[0.07] px-3 text-xs font-bold text-cyan-100 transition hover:border-cyan-200/60 hover:bg-cyan-300/15" aria-label={text('เปลี่ยนเป็นภาษาอังกฤษ', 'Switch to Thai')}>
              <Languages size={15} /> {language === 'th' ? 'TH' : 'EN'} <span className="text-cyan-100/40">⌄</span>
            </button>
            <button onClick={() => setMenuOpen((open) => !open)} className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 text-slate-300 hover:border-cyan-300/40 hover:text-cyan-100 xl:hidden" aria-label={text('เปิดเมนู', 'Open menu')}>
              {menuOpen ? <X size={19} /> : <Menu size={19} />}
            </button>
          </div>
        </div>
        {menuOpen && <nav className="border-t border-cyan-300/15 bg-[#111113] px-4 py-3 xl:hidden">
          <div className="mx-auto grid max-w-7xl grid-cols-2 gap-2 sm:grid-cols-3">
            {links.map(({ to, label, icon: Icon, end }) => (
              <NavLink key={to} to={to} end={end} onClick={() => setMenuOpen(false)} className={({ isActive }) => `flex items-center gap-2 rounded-lg px-3 py-3 text-sm font-semibold ${isActive ? 'bg-cyan-300/10 text-cyan-100' : 'text-slate-400 hover:bg-white/5 hover:text-white'}`}>
                <Icon size={15} /> {label}
              </NavLink>
            ))}
          </div>
        </nav>}
      </header>

      <main className="relative z-10 mx-auto min-h-[calc(100vh-150px)] max-w-7xl px-4 py-7 sm:px-6 sm:py-10 lg:px-8">
        <div key={location.pathname} className="page-transition"><Outlet /></div>
      </main>

      <footer className="relative z-10 border-t border-cyan-300/10 bg-[#0a0a0b]/90">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 py-5 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <span><b className="font-display tracking-wider text-cyan-100">VALOPRO-GUIDE</b> · {text('คู่มือ VALORANT สำหรับผู้เล่นใหม่', 'A VALORANT starter tactical guide')}</span>
          <span>{text('ข้อมูลเอเจนท์และแผนที่จาก Valorant API · โปรเจกต์เพื่อการศึกษา', 'Agents and maps powered by Valorant API · Educational project')} · Not affiliated with Riot Games</span>
        </div>
      </footer>
    </div>
  );
}
