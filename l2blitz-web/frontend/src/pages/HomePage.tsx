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

  const [feature, setFeature] = useState(0);
  const current = DESTINATIONS[feature];
  const [heroSrc,setHeroSrc] = useState('/assets/images/ascension-hero.webp');
  return (
    <div className="ascension-home">
      <section className="ascension-stage" aria-labelledby="ascension-title">
        <img className="portal-hero-art ascension-art" src={heroSrc} onError={()=>setHeroSrc('/assets/images/hero-pvp.webp')} alt="" fetchPriority="high"/>
        <div className="ascension-stage-shade" aria-hidden="true"/>
        <div className="ascension-sparks" aria-hidden="true">{Array.from({length:8},(_,i)=><i key={i} style={{'--n':i} as React.CSSProperties}/>)}</div>
        <div className="ascension-stage-top"><span>LINEAGE II</span><span>HIGH FIVE / INSTANT PVP</span></div>
        <h1 id="ascension-title" className="ascension-wordmark">L2BLITZ</h1>
        <div className="ascension-stage-bottom">
          <p className="ascension-slogan">{t('ทุกชัยชนะ เริ่มต้นที่นี่','YOUR LEGEND BEGINS HERE')}</p>
          <div className="ascension-actions"><Link to="/#downloads" className="btn-primary">{t('เริ่มเล่นเกม','Play now')} <span>↗</span></Link><Link to="/#info" className="ascension-secondary">{t('สำรวจโลกของเกม','Discover the world')} ↓</Link></div>
          <div className="ascension-status" data-state={PUBLIC_LAUNCH_CONFIRMED ? status?.status : 'unknown'}><i/>{statusLabel}</div>
        </div>
      </section>
      <div className="ascension-ticker">
        <span><small>CHRONICLE</small><b>High Five</b></span>
        <span><small>EXP / SP</small><b>{exp}</b></span>
        <span><small>{t('ออนไลน์','ONLINE')}</small><b>{count(stats?.playersOnline)}</b></span>
        <span><small>{t('ตัวละครทั้งหมด','CHARACTERS')}</small><b>{count(stats?.totalCharacters)}</b></span>
        <span><small>RAID DROP</small><b>{raid}</b></span>
      </div>
      <section className="ascension-intro">
        <p className="ascension-eyebrow">01 / THE WORLD</p>
        <h2>{t('กลับสู่โลกที่คุณหลงรัก','The world you remember.')}<br/><em>{t('เริ่มตำนานบทใหม่','A new legend to write.')}</em></h2>
        <p>{t('เซิร์ฟเวอร์ Instant PvP สำหรับการฟาร์ม สะสมอุปกรณ์ และพิสูจน์ฝีมือใน High Five','A High Five Instant PvP realm built for farming, gearing up and proving your skill.')}</p>
        <Link to="/#info" className="ascension-text-link">{t('ข้อมูลเซิร์ฟเวอร์','Explore server features')} ↗</Link>
      </section>
      <section className="ascension-explore" aria-label={t('สำรวจโลก','Explore the world')}>
        <div className="ascension-explore-heading"><p className="ascension-eyebrow">02 / GAMEPLAY</p><h2>{t('เลือกเส้นทางของคุณ','Choose your path.')}</h2></div>
        <div className="ascension-feature">
          <div className="ascension-feature-image" key={current.image}><img src={'/assets/images/'+current.image} alt="" loading="lazy"/><div className="ascension-feature-copy"><small>{current.index} / {current.en}</small><h3>{t(current.th,current.en)}</h3><p>{t(current.descTh,current.descEn)}</p><Link to={current.to}>{t('ดูรายละเอียด','Explore')} ↗</Link></div></div>
          <div className="ascension-feature-tabs" aria-label={t('เลือกประเภทกิจกรรม','Choose activity')}>{DESTINATIONS.map((item,i)=><button type="button" key={item.to} aria-pressed={i===feature} onClick={()=>setFeature(i)}><span>{item.index}</span><strong>{t(item.th,item.en)}</strong><span>{i===feature?'−':'+'}</span></button>)}</div>
        </div>
      </section>
      <section className="ascension-competition">
        <div><p className="ascension-eyebrow">03 / COMPETITION</p><h2>{t('ให้ชื่อของคุณเป็นตำนาน','Make your name legendary.')}</h2><p>{t('ติดตามอันดับและการแข่งขันของเซิร์ฟเวอร์','Discover the realm’s rankings and competitions.')}</p></div>
        <div className="battle-gateway ascension-competition-links">
          <Link to="/rankings"><span>01</span><strong>{t('อันดับผู้เล่น','Rankings')}</strong><small>PvP / PK / Clans</small><b>↗</b></Link>
          <Link to="/olympiad"><span>02</span><strong>{t('โอลิมเพียด','Olympiad')}</strong><small>Grand Olympiad / Heroes</small><b>↗</b></Link>
        </div>
      </section>
      <section className="ascension-start">
        <img src="/assets/images/farm-zone.webp" alt="" loading="lazy"/>
        <div><p className="ascension-eyebrow">04 / START PLAYING</p><h2>{t('พร้อมสำหรับการผจญภัย','Ready for your adventure?')}</h2><p>{t('เลือกอุปกรณ์ +6 รับ 10 ล้าน Adena และยาฟื้นฟู ก่อนออกฟาร์มผ่าน Alt+B','Claim +6 starter gear, 10M Adena and potions, then enter a farm zone through Alt+B.')}</p><Link to="/#downloads" className="btn-primary">{t('ดาวน์โหลดเกม','Download game')} ↗</Link></div>
      </section>
      <LaunchCountdown/>
    </div>
  );
}
