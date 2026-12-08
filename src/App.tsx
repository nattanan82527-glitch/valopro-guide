import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import MainLayout from './layouts/MainLayout';
import AgentListPage from './pages/AgentListPage';
import AgentDetailPage from './pages/AgentDetailPage';
import MyPoolPage from './pages/MyPoolPage';
import MapAdvisorPage from './pages/MapAdvisorPage';
import AboutPage from './pages/AboutPage';
import WeaponsPage from './pages/WeaponsPage';
import EconomyPage from './pages/EconomyPage';
import { useLanguage } from './i18n';

function NotFoundPage() {
  const { text } = useLanguage();
  return <div className="mx-auto max-w-xl py-24 text-center"><div className="font-display text-6xl font-bold text-cyan-200 [text-shadow:0_0_26px_rgba(255,70,85,.35)]">404</div><h1 className="mt-3 text-xl font-bold text-white">{text('ไม่พบหน้าที่ต้องการ', 'Page not found')}</h1><p className="mt-2 text-sm text-slate-500">{text('ลิงก์นี้อาจไม่ถูกต้องหรือหน้านี้ไม่มีอยู่แล้ว', 'This link may be invalid or the page no longer exists.')}</p><a href="/" className="mt-6 inline-flex rounded-lg bg-cyan-300/15 px-5 py-2.5 text-sm font-bold text-cyan-100 ring-1 ring-cyan-200/30">{text('กลับหน้าแรก', 'Back home')}</a></div>;
}

const router = createBrowserRouter([
  {
    path: '/',
    element: <MainLayout />,
    children: [
      { index: true, element: <AgentListPage /> },
      { path: 'agent/:id', element: <AgentDetailPage /> },
      { path: 'pool', element: <MyPoolPage /> },
      { path: 'weapons', element: <WeaponsPage /> },
      { path: 'maps', element: <MapAdvisorPage /> },
      { path: 'economy', element: <EconomyPage /> },
      { path: 'about', element: <AboutPage /> },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
]);

export default function App() {
  return <RouterProvider router={router} />;
}
