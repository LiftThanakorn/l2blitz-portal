import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { fetchApi } from '../lib/api';
import { PUBLIC_CHARACTER_DATA_ENABLED, PUBLIC_LAUNCH_CONFIRMED } from '../publicLaunch';

interface ServerStatus { status: 'online' | 'offline' | 'unknown' }
interface ServerStats { playersOnline: number | null; totalCharacters: number | null }
interface RatesData { rates: { key: string; value: string; verified: boolean }[] }

const DESTINATIONS = [
  { image: 'farm-zone.webp', index: '01', to: '/#farmzones', th: 'พื้นที่ฟาร์ม', en: 'Farm Zones', descTh: 'FARMZONE 1 / FARMZONE 2 · Chimera', descEn: 'FARMZONE 1 / FARMZONE 2 · Chimera' },
  { image: 'raid-bosses.webp', index: '02', to: '/#raidboss', th: 'Daily Epic Boss', en: 'Daily Epic Boss', descTh: 'Queen Ant · Baium · Zaken · 20:00', descEn: 'Queen Ant · Baium · Zaken · 20:00' },
  { image: 'events-tvt.webp', index: '03', to: '/#events', th: 'กิจกรรม PvP', en: 'PvP Events', descTh: 'TvT ทุก 2 ชั่วโมง · เริ่มได้ตั้งแต่ 2v2', descEn: 'TvT every two hours · from 2v2' },
  { image: 'olympiad-duel.webp', index: '04', to: '/olympiad', th: 'แกรนด์โอลิมเพียด', en: 'Grand Olympiad', descTh: 'แข่งทุกสุดสัปดาห์ · อันดับ 1–3', descEn: 'Weekly competition · Top 3 by class' },
];

// The opening time is fixed to Thailand (UTC+7) for visitors in every time zone.
const SERVER_LAUNCH_AT = Date.parse('2026-11-14T18:19:00+07:00');

function getTimeUntilLaunch() {
  const secondsLeft = Math.max(0, Math.ceil((SERVER_LAUNCH_AT - Date.now()) / 1000));
  return {
    days: Math.floor(secondsLeft / 86_400),
    hours: Math.floor((secondsLeft % 86_400) / 3_600),
    minutes: Math.floor((secondsLeft % 3_600) / 60),
    seconds: secondsLeft % 60,
    reached: secondsLeft === 0,
  };
}

function LaunchCountdown() {
  const { t } = useLanguage();
  const [remaining, setRemaining] = useState(getTimeUntilLaunch);

  useEffect(() => {
    const update = () => setRemaining(getTimeUntilLaunch());
    update();
    const interval = window.setInterval(update, 1_000);
    document.addEventListener('visibilitychange', update);
    window.addEventListener('focus', update);
    return () => {
      window.clearInterval(interval);
      document.removeEventListener('visibilitychange', update);
      window.removeEventListener('focus', update);
    };
  }, []);

  const units = [
    { key: 'days', value: remaining.days, th: 'วัน', en: 'Days' },
    { key: 'hours', value: remaining.hours, th: 'ชั่วโมง', en: 'Hours' },
    { key: 'minutes', value: remaining.minutes, th: 'นาที', en: 'Minutes' },
    { key: 'seconds', value: remaining.seconds, th: 'วินาที', en: 'Seconds' },
  ];

  return (
    <section className="editorial-frame mt-5" aria-labelledby="server-launch-heading">
      <div className="surface-ink px-6 py-8 sm:px-10 sm:py-10 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-5">
            <p className="small-note font-semibold text-[#E97540] mb-3">OFFICIAL LAUNCH · THAILAND UTC+7</p>
            <h2 id="server-launch-heading" className="section-heading text-[#F7F5F0]">
              {t('นับถอยหลังเปิดเซิร์ฟเวอร์', 'Countdown to Server Launch')}
            </h2>
            <p className="body-copy text-[#E8E3DB] mt-4">
              {t('วันเสาร์ที่ 14 พฤศจิกายน 2569 เวลา 18:19 น.', 'Saturday, 14 November 2026 at 18:19')}
            </p>
            <p className="small-note text-[#BAB3AA] mt-2 mb-0">
              {t('เวลาประเทศไทย (GMT+7)', 'Thailand time (GMT+7)')}
            </p>
          </div>
          <div className="lg:col-span-7">
            {remaining.reached ? (
              <div className="surface-stone p-6 sm:p-8">
                <p className="small-note font-semibold text-[#C4531E] mb-2">LAUNCH TIME REACHED</p>
                <p className="lead-statement text-[#1A1917]">
                  {PUBLIC_LAUNCH_CONFIRMED
                    ? t('ถึงเวลาเปิดตามกำหนดแล้ว ตรวจสอบสถานะเซิร์ฟเวอร์ก่อนเข้าเล่น', 'Scheduled launch time reached. Please check the server status before playing.')
                    : t('ถึงกำหนดเปิดตามประกาศแล้ว โปรดรอทีมงานยืนยันเปิดเซิร์ฟเวอร์', 'Scheduled opening time reached. Please await official launch confirmation.')}
                </p>
                <Link to="/#downloads" className="btn-primary mt-5">
                  {t('ดาวน์โหลดเพื่อเข้าเกม', 'Download to Play')}
                </Link>
              </div>
            ) : (
              <div role="timer" aria-live="off" aria-label={t('เวลาคงเหลือก่อนเปิดเซิร์ฟเวอร์', 'Time until server launch')} className="grid grid-cols-4 gap-2 sm:gap-3">
                {units.map((unit) => (
                  <div key={unit.key} className="surface-stone min-w-0 px-1 py-4 sm:p-5 text-center">
                    <span className="section-heading text-[#1A1917] tabular-nums block">
                      {String(unit.value).padStart(2, '0')}
                    </span>
                    <span className="small-note text-[#524E48] block mt-2">
                      {t(unit.th, unit.en)}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

export function HomePage() {
  const { t } = useLanguage();
  const [status, setStatus] = useState<ServerStatus | null>(null);
  const [stats, setStats] = useState<ServerStats | null>(null);
  const [rates, setRates] = useState<RatesData['rates']>([]);

  useEffect(() => {
    let active = true;
    const refresh = () => {
      void Promise.all([
        fetchApi<ServerStatus>('/api/server/status'),
        PUBLIC_CHARACTER_DATA_ENABLED ? fetchApi<ServerStats>('/api/server/stats') : Promise.resolve({ data: null }),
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
        <img src="/assets/images/legacy-character.webp" className="legacy-character portal-hero-art" alt={t('คาแร็กเตอร์ปีกขาวของ L2Blitz','L2Blitz winged heroine')} width={1000} height={1111} fetchPriority="high"/>
        <div className="legacy-fade" aria-hidden="true"/>
        <div className="legacy-hero-copy">
          <p className="legacy-hero-tag">LINEAGE II · HIGH FIVE PVP</p>
          <h2>{t('ตำนานบทใหม่ เริ่มต้นที่คุณ','A NEW LEGEND BEGINS')}</h2>
          <div className="legacy-actions"><Link to="/#info" className="legacy-secondary">{t('ข้อมูลเซิร์ฟเวอร์','Server Features')}</Link><Link to="/#downloads" className="legacy-primary">{t('เริ่มเล่นเกม','Play Now')} <span>↗</span></Link></div>
          <p className="legacy-status" data-state={PUBLIC_LAUNCH_CONFIRMED ? status?.status : 'unknown'}><i/>{statusLabel}</p>
        </div>
      </section>
      <section className="legacy-content">
        <div className="legacy-banner">
          <div className="legacy-banner-copy"><p className="legacy-kicker">THE HIGH FIVE EXPERIENCE</p><h2>Lineage II High Five <span>Instant PvP</span></h2><p>{t('สัมผัสโลก High Five ในแบบ L2Blitz ฟาร์ม สะสมอุปกรณ์ และพิสูจน์ฝีมือในการต่อสู้','Experience High Five the L2Blitz way. Farm, gear up and prove your skill in battle.')}</p><Link to="/#downloads" className="legacy-primary">{t('เริ่มเล่นเกม','Start Playing')} ↗</Link></div>
          <img src="/assets/images/hero-pvp.webp" alt="" loading="lazy"/>
        </div>
        <div className="legacy-stats" aria-label={t('ข้อมูลเซิร์ฟเวอร์','Server information')}>
          <div><small>EXP / SP</small><strong>{exp}</strong></div><div><small>{t('ออนไลน์','Online')}</small><strong>{count(stats?.playersOnline)}</strong></div><div><small>{t('ตัวละครทั้งหมด','Characters')}</small><strong>{count(stats?.totalCharacters)}</strong></div><div><small>RAID DROP</small><strong>{raid}</strong></div>
        </div>
        <div className="legacy-section-head"><h2>{t('เล่นในแบบที่คุณชอบ','Play your way.')}</h2><p>{t('ค้นหาความท้าทายที่ใช่ และก้าวสู่การต่อสู้ใน High Five','Discover your next challenge in the world of High Five.')}</p></div>
        <div className="legacy-card-grid">
          {DESTINATIONS.filter(d=>d.to !== '/olympiad').map(item=><Link className="legacy-feature-card" to={item.to} key={item.to}><img src={'/assets/images/'+item.image} alt="" loading="lazy"/><div><small>{item.en}</small><h3>{t(item.th,item.en)}</h3><p>{t(item.descTh,item.descEn)}</p><span>{t('ดูรายละเอียด','Read more')} ↗</span></div></Link>)}
          <Link className="legacy-feature-card" to="/rankings"><img src="/assets/images/hero-pvp.webp" alt="" loading="lazy"/><div><small>Hall of Fame</small><h3>{t('อันดับผู้เล่น','Rankings')}</h3><p>PvP / PK / Clans</p><span>{t('ดูอันดับ','View rankings')} ↗</span></div></Link>
          <Link className="legacy-feature-card" to="/olympiad"><img src="/assets/images/olympiad-duel.webp" alt="" loading="lazy"/><div><small>Grand Olympiad</small><h3>{t('โอลิมเพียด','Olympiad')}</h3><p>{t('การแข่งขันและทำเนียบฮีโร่','Competition and Heroes')}</p><span>{t('ดูรายละเอียด','Read more')} ↗</span></div></Link>
          <a className="legacy-feature-card legacy-community" href="https://discord.gg/F67Dq4Xqx" target="_blank" rel="noopener noreferrer"><div><small>Community</small><h3>{t('ร่วมเป็นส่วนหนึ่งของ L2Blitz','Join our community')}</h3><p>{t('พบเพื่อนผู้เล่นและติดตามข่าวสาร','Meet players and follow our news')}</p><span>Discord ↗</span></div></a>
        </div>
        <div className="legacy-gift"><img src="/assets/images/server-features.webp" alt="" loading="lazy"/><div><p className="legacy-kicker">STARTER PACK</p><h2>{t('ของขวัญสำหรับผู้เล่นใหม่','Your journey starts here')}</h2><p>{t('เลือกอุปกรณ์ +6 รับ 10 ล้าน Adena พร้อมยาฟื้นฟู ก่อนออกฟาร์มผ่าน Alt+B','Claim +6 starter gear, 10M Adena and potions, then enter a farm zone through Alt+B.')}</p><Link to="/#downloads" className="legacy-primary">{t('ดาวน์โหลดเกม','Download game')} ↗</Link></div></div>
      </section>
      <LaunchCountdown/>
    </div>
  );
}
