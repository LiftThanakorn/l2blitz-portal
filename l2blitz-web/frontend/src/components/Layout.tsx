import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { LEGACY_TOPUP_URL } from '../config/legacyTopup';

export const portalSections = [
  { id: 'home', th: 'หน้าแรก', en: 'Home' },
  { id: 'info', th: 'ข้อมูลเซิร์ฟเวอร์', en: 'Server' },
  { id: 'farmzones', th: 'พื้นที่ฟาร์ม', en: 'Farming' },
  { id: 'raidboss', th: 'เรดบอส', en: 'Raid Bosses' },
  { id: 'events', th: 'กิจกรรม', en: 'Events' },
  { id: 'rankings', th: 'อันดับผู้เล่น', en: 'Rankings' },
  { id: 'olympiad', th: 'โอลิมเพียด', en: 'Olympiad' },
  { id: 'topup', th: 'เติมเงิน', en: 'Top Up' },
];

export function Layout({ children }: { children: React.ReactNode }) {
  const { locale, setLocale, t } = useLanguage();
  const location = useLocation();
  const [open, setOpen] = useState(false);
  useEffect(() => {
    setOpen(false);
    if (location.pathname !== '/') { window.scrollTo({top:0,behavior:'instant'}); return; }
    const id = location.hash.slice(1);
    if (!id || id === 'home') { window.scrollTo({top:0,behavior:'instant'}); return; }
    const frame = requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView?.({block: 'start'}));
    return () => cancelAnimationFrame(frame);
  }, [location.pathname, location.hash]);
  const anchor = (id: string) => {
    if (id === 'home') return { pathname: '/', search: '', hash: '' };
    if (id !== 'downloads') return { pathname: '/'+id, search: '', hash: '' };
    const current = new URLSearchParams(location.search);
    const safe = new URLSearchParams();
    for (const key of ['tab', 'view']) if (current.has(key)) safe.set(key, current.get(key)!);
    return { pathname: '/', search: safe.toString(), hash: '#' + id };
  };
  return (
    <div className="fantasy-portal min-h-svh">
      <a href="#portal-main" className="portal-skip">{t('ข้ามไปเนื้อหา', 'Skip to content')}</a>
      <header className="portal-header">
        <div className="portal-nav-inner">
          <Link to={anchor('home')} className="portal-brand" aria-label="L2BLITZ Home" onClick={() => window.scrollTo({top:0,behavior:'instant'})}>
            <img className="legacy-brand-logo" src="/assets/images/l2blitz-brand.webp" width={53} height={53} alt="" />
            <span>L2BLITZ<small>LINEAGE II · HIGH FIVE</small></span>
          </Link>
          <button className="portal-menu-toggle" type="button" aria-expanded={open} aria-controls="portal-navigation" onClick={() => setOpen(!open)}>{open ? t('ปิด', 'Close') : t('เมนู', 'Menu')}</button>
          <nav id="portal-navigation" className={open ? 'portal-navigation open' : 'portal-navigation'} aria-label={t('เมนูหลัก', 'Main navigation')}>
            {portalSections.map(s => s.id === 'topup' ? <a key={s.id} href={LEGACY_TOPUP_URL} onClick={() => setOpen(false)}>{t(s.th,s.en)}</a> : <Link key={s.id} to={anchor(s.id)} aria-current={(s.id === 'home' ? location.pathname === '/' && location.hash !== '#downloads' : location.pathname === '/'+s.id) ? 'page' : undefined} onClick={() => { setOpen(false); if (s.id === 'home') window.scrollTo({top:0,behavior:'instant'}); }}>{t(s.th,s.en)}</Link>)}
            <Link to={anchor('downloads')} className="portal-mobile-download">{t('ดาวน์โหลด', 'Download')}</Link>
          </nav>
          <div className="portal-actions">
            <button type="button" className="portal-language" onClick={() => setLocale(locale === 'th' ? 'en' : 'th')}>{locale === 'th' ? 'EN' : 'ไทย'}</button>
            <Link to={anchor('downloads')} className="portal-download">{t('ดาวน์โหลด', 'Download')}</Link>
          </div>
        </div>
      </header>
      <main id="portal-main">{children}</main>
      <footer className="portal-footer">
        <div><strong>L2BLITZ PVP</strong><p>LINEAGE II · HIGH FIVE · GMT+7</p></div>
        <div className="portal-footer-links">
          <a href="https://web.facebook.com/L2BlitzPVP/" target="_blank" rel="noopener noreferrer">Facebook</a>
          <a href="https://discord.gg/F67Dq4Xqx" target="_blank" rel="noopener noreferrer">Discord</a>
          <Link to={anchor('home')} onClick={() => window.scrollTo({top:0,behavior:'instant'})}>{t('กลับด้านบน ↑','Back to top ↑')}</Link>
        </div>
      </footer>
    </div>
  );
}
