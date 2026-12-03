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
import './fantasy.css';
import './ascension.css';

function TopUpPrelaunchNotice() {
  const { t } = useLanguage();
  return <div className="editorial-frame py-20" role="status">
    <h2 className="section-heading">{t('ระบบเติมเงินยังไม่เปิดให้บริการ', 'Top-ups are not yet available')}</h2>
    <p className="body-copy mt-6">{t('โปรดติดตามประกาศอย่างเป็นทางการ', 'Please follow official announcements.')}</p>
  </div>;
}

function Portal() {
  const { t } = useLanguage();
  const sections = [
    ['info', '01 / SERVER', ServerInfoPage],
    ['farmzones', '02 / EXPLORE', FarmZonesPage],
    ['raidboss', '03 / EPIC BOSSES', RaidBossPage],
    ['events', '04 / BATTLE ARENA', EventsPage],
    ['downloads', '05 / PLAY NOW', DownloadsPage],
  ] as const;
  return <>
    <div id="home"><HomePage /></div>
    {sections.map(([id, number, Component]) => <section id={id} key={id} className="portal-section" aria-label={number}>
      <div className="portal-section-marker"><span>{number}</span><i aria-hidden="true" /></div>
      <Component />
    </section>)}
    {PUBLIC_TOPUP_ENABLED && <section id="topup" className="portal-section portal-payment" aria-label={t('เติมเงิน', 'Top up')}>
      <div className="portal-section-marker"><span>06 / BLITZ COIN</span><i aria-hidden="true" /></div>
      <TopUpPage />
    </section>}
  </>;
}

function PortalEntry() {
  const location = useLocation();
  if (location.hash === '#rankings' || location.hash === '#olympiad')
    return <Navigate replace to={{pathname: '/'+location.hash.slice(1), search:location.search}} />;
  return <Portal />;
}

function LegacyRoute({ id }: { id: string }) {
  const location = useLocation();
  return <Navigate replace to={{pathname:'/', search:location.search, hash:'#'+id}} />;
}

export function AppRoutes() {
  return <Layout><Routes>
    <Route path="/" element={<PortalEntry />} />
    <Route path="/rankings" element={<section className="portal-section arena-page" id="rankings"><RankingsPage /></section>} />
    <Route path="/olympiad" element={<section className="portal-section arena-page" id="olympiad"><OlympiadPage /></section>} />
    {['info','raidboss','farmzones','events','downloads'].map(id => <Route key={id} path={'/'+id} element={<LegacyRoute id={id} />} />)}
    <Route path="/topup" element={PUBLIC_TOPUP_ENABLED ? <LegacyRoute id="topup" /> : <TopUpPrelaunchNotice />} />
  </Routes></Layout>;
}

export default function App() {
  return <LanguageProvider><BrowserRouter><AppRoutes /></BrowserRouter></LanguageProvider>;
}
