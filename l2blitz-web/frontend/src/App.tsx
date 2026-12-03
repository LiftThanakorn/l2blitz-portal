import React from 'react';
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { LanguageProvider, useLanguage } from './context/LanguageContext';
import { Layout } from './components/Layout';
import { HomePage } from './pages/HomePage';
import { ServerInfoPage } from './pages/ServerInfoPage';
import { RankingsPage } from './pages/RankingsPage';
import { OlympiadPage } from './pages/OlympiadPage';
import { RaidBossPage } from './pages/RaidBossPage';
import { FarmZonesPage } from './pages/FarmZonesPage';
import { EventsPage } from './pages/EventsPage';
import { DownloadsPage } from './pages/DownloadsPage';
import { TopUpPage } from './pages/TopUpPage';
import { PUBLIC_TOPUP_ENABLED } from './publicLaunch';
import './portal-shell.css';
import './legacy.css';

function TopUpPrelaunchNotice() {
  const { t } = useLanguage();
  return <div className="editorial-frame py-20" role="status">
    <h2 className="section-heading">{t('ระบบเติมเงินยังไม่เปิดให้บริการ', 'Top-ups are not yet available')}</h2>
    <p className="body-copy mt-6">{t('โปรดติดตามประกาศอย่างเป็นทางการ', 'Please follow official announcements.')}</p>
  </div>;
}

const detailPages = [
  ['info', ServerInfoPage],
  ['farmzones', FarmZonesPage],
  ['raidboss', RaidBossPage],
  ['events', EventsPage],
  ['rankings', RankingsPage],
  ['olympiad', OlympiadPage],
] as const;

function Portal() {
  const { t } = useLanguage();
  return <>
    <div id="home"><HomePage /></div>
    <section id="downloads" className="portal-section" aria-label={t('ดาวน์โหลด', 'Downloads')}>
      <DownloadsPage />
    </section>
  </>;
}

function PortalEntry() {
  const location = useLocation();
  const id = location.hash.slice(1);
  if (detailPages.some(([pageId]) => pageId === id) || id === 'topup')
    return <Navigate replace to={{pathname: '/'+id, search:location.search}} />;
  return <Portal />;
}

function LegacyRoute({ id }: { id: string }) {
  const location = useLocation();
  return <Navigate replace to={{pathname:'/', search:location.search, hash:'#'+id}} />;
}

export function AppRoutes() {
  return <Layout><Routes>
    <Route path="/" element={<PortalEntry />} />
    {detailPages.map(([id, Component]) => <Route key={id} path={'/'+id} element={<section className="portal-section arena-page" id={id}><Component /></section>} />)}
    <Route path="/downloads" element={<LegacyRoute id="downloads" />} />
    <Route path="/topup" element={PUBLIC_TOPUP_ENABLED ? <section id="topup" className="portal-section portal-payment arena-page"><TopUpPage /></section> : <TopUpPrelaunchNotice />} />
  </Routes></Layout>;
}

export default function App() {
  return <LanguageProvider><BrowserRouter><AppRoutes /></BrowserRouter></LanguageProvider>;
}
