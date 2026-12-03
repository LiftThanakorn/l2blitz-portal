import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { fetchApi } from '../lib/api';
import { PUBLIC_LAUNCH_CONFIRMED } from '../publicLaunch';

interface ServerStatus { status: 'online' | 'offline' | 'unknown' }
interface ServerStats { playersOnline: number | null; totalCharacters: number | null }
interface RatesData { rates: { key: string; value: string; verified: boolean }[] }

const DESTINATIONS = [
  { image: 'farm-zone.webp', index: '01', to: '/farmzones', th: 'พื้นที่ฟาร์ม', en: 'Farm Zones', descTh: 'FARMZONE 1 / FARMZONE 2 · Chimera', descEn: 'FARMZONE 1 / FARMZONE 2 · Chimera' },
  { image: 'raid-bosses.webp', index: '02', to: '/raidboss', th: 'Daily Epic Boss', en: 'Daily Epic Boss', descTh: 'Queen Ant · Baium · Zaken · 20:00', descEn: 'Queen Ant · Baium · Zaken · 20:00' },
  { image: 'events-tvt.webp', index: '03', to: '/events', th: 'กิจกรรม PvP', en: 'PvP Events', descTh: 'TvT ทุก 2 ชั่วโมง · เริ่มได้ตั้งแต่ 2v2', descEn: 'TvT every two hours · from 2v2' },
  { image: 'olympiad-duel.webp', index: '04', to: '/olympiad', th: 'แกรนด์โอลิมเพียด', en: 'Grand Olympiad', descTh: 'แข่งทุกสุดสัปดาห์ · อันดับ 1–3', descEn: 'Weekly competition · Top 3 by class' },
];

export function HomePage() {
  const { t } = useLanguage();
  const [heroFallback, setHeroFallback] = useState(false);
  const [status, setStatus] = useState<ServerStatus | null>(null);
  const [stats, setStats] = useState<ServerStats | null>(null);
  const [rates, setRates] = useState<RatesData['rates']>([]);

  useEffect(() => {
    let active = true;
    const refresh = () => {
      void Promise.all([
        fetchApi<ServerStatus>('/api/server/status'),
        PUBLIC_LAUNCH_CONFIRMED ? fetchApi<ServerStats>('/api/server/stats') : Promise.resolve({ data: null }),
        fetchApi<RatesData>('/api/server/rates'),
      ]).then(([s, p, r]) => {
        if (!active) return;
        setStatus(s.data);
        setStats(p.data);
        setRates(r.data?.rates.filter((item) => item.verified) ?? []);
      });
    };
    refresh();
    const timer = window.setInterval(refresh, 45_000);
    return () => { active = false; window.clearInterval(timer); };
  }, []);

  const exp = rates.find((item) => item.key === 'exp_sp')?.value ?? '—';
  const raid = rates.find((item) => item.key === 'raid_drop')?.value ?? '—';
  const statusLabel = !PUBLIC_LAUNCH_CONFIRMED
    ? t('ปิดเพื่อเตรียมเปิดจริง', 'Closed for launch preparation')
    : status?.status === 'online'
    ? t('ออนไลน์', 'Online')
    : status?.status === 'offline'
      ? t('ออฟไลน์', 'Offline')
      : t('ไม่ทราบสถานะ', 'Unknown');
  const count = (value: number | null | undefined) => value == null ? '—' : value.toLocaleString();

  return (
    <div className="legacy-home">
      <section className="legacy-hero" aria-labelledby="legacy-title">
        <div className="legacy-halo" aria-hidden="true"/>
        <h1 id="legacy-title" className="legacy-wordmark">L2BLITZ</h1>
        <img src={heroFallback ? "/assets/images/legacy-character.webp" : "/assets/images/l2blitz-kamael-hero.webp"} onError={() => setHeroFallback(true)} className={heroFallback ? "legacy-character portal-hero-art" : "legacy-character portal-hero-art kamael-idle"} alt={t('คาแร็กเตอร์ปีกขาวของ L2Blitz','L2Blitz winged heroine')} width={900} height={1200} fetchPriority="high"/>
        <div className="legacy-fade" aria-hidden="true"/>
                <div className="legacy-hero-telemetry" aria-label={t('สถานะเซิร์ฟเวอร์และผู้เล่น','Live server information')}>
          <div className="legacy-hero-metric legacy-hero-server" data-state={PUBLIC_LAUNCH_CONFIRMED ? status?.status ?? 'unknown' : 'unknown'}>
            <span className="legacy-metric-label">{t('สถานะเซิร์ฟเวอร์','Server status')}</span>
            <strong className="legacy-metric-value" role="status"><i className="legacy-live-dot" aria-hidden="true"/>{statusLabel}</strong>
          </div>
          <div className="legacy-hero-metric legacy-hero-players">
            <span className="legacy-metric-label">{t('ผู้เล่นออนไลน์','Players online')}</span>
            <strong className="legacy-metric-value" role="status">{count(stats?.playersOnline)} <small>{t('คน','players')}</small></strong>
          </div>
        </div>
        <div className="legacy-hero-copy">
          <p className="legacy-hero-tag">LINEAGE II · HIGH FIVE PVP</p>
          <h2>{t('ตำนานบทใหม่ เริ่มต้นที่คุณ','A NEW LEGEND BEGINS')}</h2>
          <div className="legacy-actions"><a className="legacy-secondary legacy-social legacy-facebook" href="https://web.facebook.com/L2BlitzPVP/" target="_blank" rel="noopener noreferrer"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false"><path d="M24 12.073C24 5.405 18.627 0 12 0S0 5.405 0 12.073C0 18.1 4.388 23.094 10.125 24v-8.44H7.078v-3.487h3.047V9.416c0-3.025 1.792-4.697 4.533-4.697 1.312 0 2.686.236 2.686.236v2.971H15.83c-1.49 0-1.955.93-1.955 1.886v2.261h3.328l-.532 3.487h-2.796V24C19.612 23.094 24 18.1 24 12.073Z"/></svg>Facebook</a><a className="legacy-secondary legacy-social legacy-discord" href="https://discord.gg/F67Dq4Xqx" target="_blank" rel="noopener noreferrer"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false"><path d="M20.317 4.369a19.791 19.791 0 0 0-4.885-1.515c-.211.38-.458.89-.628 1.297a18.27 18.27 0 0 0-5.422 0c-.17-.407-.422-.917-.635-1.297a19.736 19.736 0 0 0-4.889 1.519C.766 9.045-.08 13.601.343 18.091a19.9 19.9 0 0 0 5.993 3.04c.483-.652.913-1.348 1.284-2.081a12.99 12.99 0 0 1-2.022-.965c.17-.125.336-.255.497-.39 3.898 1.824 8.13 1.824 11.982 0 .163.135.329.265.497.39-.64.38-1.317.704-2.025.967.37.731.799 1.429 1.284 2.081a19.84 19.84 0 0 0 5.997-3.04c.497-5.207-.849-9.72-3.513-13.724ZM8.02 15.331c-1.184 0-2.156-1.083-2.156-2.413s.951-2.415 2.156-2.415c1.214 0 2.175 1.094 2.156 2.415 0 1.33-.951 2.413-2.156 2.413Zm7.96 0c-1.184 0-2.156-1.083-2.156-2.413s.951-2.415 2.156-2.415c1.214 0 2.175 1.094 2.156 2.415 0 1.33-.942 2.413-2.156 2.413Z"/></svg>Discord</a><Link to="/#downloads" className="legacy-primary">{t('เริ่มเล่นเกม','Play Now')} <span>↗</span></Link></div>

        </div>
      </section>
      <section className="legacy-content">
        <div className="legacy-stats" aria-label={t('ข้อมูลเซิร์ฟเวอร์','Server information')}>
          <div><small>EXP / SP</small><strong>{exp}</strong></div><div><small>{t('ตัวละครทั้งหมด','Characters')}</small><strong>{count(stats?.totalCharacters)}</strong></div><div><small>RAID DROP</small><strong>{raid}</strong></div>
        </div>
        <div className="legacy-section-head"><h2>{t('เล่นในแบบที่คุณชอบ','Play your way.')}</h2><p>{t('ค้นหาความท้าทายที่ใช่ และก้าวสู่การต่อสู้ใน High Five','Discover your next challenge in the world of High Five.')}</p></div>
        <div className="legacy-card-grid">
          {DESTINATIONS.filter(d=>d.to !== '/olympiad').map(item=><Link className="legacy-feature-card" to={item.to} key={item.to}><img src={'/assets/images/'+item.image} alt="" loading="lazy"/><div><small>{item.en}</small><h3>{t(item.th,item.en)}</h3><p>{t(item.descTh,item.descEn)}</p><span>{t('ดูรายละเอียด','Read more')} ↗</span></div></Link>)}
          <Link className="legacy-feature-card" to="/rankings"><img src="/assets/images/hero-pvp.webp" alt="" loading="lazy"/><div><small>Hall of Fame</small><h3>{t('อันดับผู้เล่น','Rankings')}</h3><p>PvP / PK / Clans</p><span>{t('ดูอันดับ','View rankings')} ↗</span></div></Link>
          <Link className="legacy-feature-card" to="/olympiad"><img src="/assets/images/olympiad-duel.webp" alt="" loading="lazy"/><div><small>Grand Olympiad</small><h3>{t('โอลิมเพียด','Olympiad')}</h3><p>{t('การแข่งขันและทำเนียบฮีโร่','Competition and Heroes')}</p><span>{t('ดูรายละเอียด','Read more')} ↗</span></div></Link>
          <article className="legacy-feature-card legacy-community"><span className="legacy-facebook-logo" aria-hidden="true"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false"><path d="M24 12.073C24 5.405 18.627 0 12 0S0 5.405 0 12.073C0 18.1 4.388 23.094 10.125 24v-8.44H7.078v-3.487h3.047V9.416c0-3.025 1.792-4.697 4.533-4.697 1.312 0 2.686.236 2.686.236v2.971H15.83c-1.49 0-1.955.93-1.955 1.886v2.261h3.328l-.532 3.487h-2.796V24C19.612 23.094 24 18.1 24 12.073Z"/></svg></span><span className="legacy-discord-logo" aria-hidden="true"><svg viewBox="0 0 24 24" fill="currentColor" focusable="false"><path d="M20.317 4.369a19.791 19.791 0 0 0-4.885-1.515c-.211.38-.458.89-.628 1.297a18.27 18.27 0 0 0-5.422 0c-.17-.407-.422-.917-.635-1.297a19.736 19.736 0 0 0-4.889 1.519C.766 9.045-.08 13.601.343 18.091a19.9 19.9 0 0 0 5.993 3.04c.483-.652.913-1.348 1.284-2.081a12.99 12.99 0 0 1-2.022-.965c.17-.125.336-.255.497-.39 3.898 1.824 8.13 1.824 11.982 0 .163.135.329.265.497.39-.64.38-1.317.704-2.025.967.37.731.799 1.429 1.284 2.081a19.84 19.84 0 0 0 5.997-3.04c.497-5.207-.849-9.72-3.513-13.724ZM8.02 15.331c-1.184 0-2.156-1.083-2.156-2.413s.951-2.415 2.156-2.415c1.214 0 2.175 1.094 2.156 2.415 0 1.33-.951 2.413-2.156 2.413Zm7.96 0c-1.184 0-2.156-1.083-2.156-2.413s.951-2.415 2.156-2.415c1.214 0 2.175 1.094 2.156 2.415 0 1.33-.942 2.413-2.156 2.413Z"/></svg></span><div><small>Community</small><h3>{t('ร่วมเป็นส่วนหนึ่งของ L2Blitz','Join our community')}</h3><p>{t('พบเพื่อนผู้เล่นและติดตามข่าวสาร','Meet players and follow our news')}</p><div className="legacy-community-links"><a href="https://web.facebook.com/L2BlitzPVP/" target="_blank" rel="noopener noreferrer">Facebook ↗</a><a href="https://discord.gg/F67Dq4Xqx" target="_blank" rel="noopener noreferrer">Discord ↗</a></div></div></article>
        </div>
      </section>
    </div>
  );
}
