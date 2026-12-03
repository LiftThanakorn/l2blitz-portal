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
import { LEGACY_TOPUP_URL } from './config/legacyTopup';

import './portal-shell.css';
import './legacy.css';

function LegacyTopUp() {
  const { t } = useLanguage();
  React.useEffect(() => {
    window.location.replace(LEGACY_TOPUP_URL + window.location.search + window.location.hash);
  }, []);
  return <div className="editorial-frame py-20"><h2 className="section-heading">{t('เติมเงิน Blitz Coin', 'Top Up Blitz Coin')}</h2><p className="body-copy mt-6">{t('ใช้ระบบเติมเงินเดิม', 'Continue to the existing payment service.')}</p>{<a className="btn-primary" href={LEGACY_TOPUP_URL}>{t('เปิดหน้าเติมเงินเดิม','Open existing top-up page')}</a>}</div>;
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
    <Route path="/topup" element={<LegacyTopUp />} />
  </Routes></Layout>;
}

export default function App() {
  return <LanguageProvider><BrowserRouter><AppRoutes /></BrowserRouter></LanguageProvider>;
}
