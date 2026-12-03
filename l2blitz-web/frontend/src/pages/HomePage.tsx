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
    <div className="portal-home pb-12">
      <section className="portal-hero"><div className="dawn-scene" aria-hidden="true"/><div className="hero-orbit" aria-hidden="true"/>
        <img src="/assets/images/hero-pvp.webp" width={1920} height={1080} fetchPriority="high" alt="" className="portal-hero-art" />
        <div className="portal-hero-content">
          <p className="hero-kicker">LINEAGE II · HIGH FIVE</p>
          <h1 className="portal-hero-title">L2BLITZ<span>HIGH FIVE PVP</span></h1>
          <p className="hero-copy">{t('เซิร์ฟเวอร์ Instant PvP สำหรับการฟาร์ม ต่อสู้ และชิงความเป็นหนึ่งใน High Five', 'High Five Instant PvP built around farming, combat and competition.')}</p>
          <div className="portal-hero-buttons">
            <Link to="/#downloads" className="btn-primary">{t('ดาวน์โหลด / ติดตั้ง', 'Download / Install')}</Link>
            <Link to="/#info" className="btn-ink">{t('ข้อมูลเซิร์ฟเวอร์', 'Server Information')}</Link>
          </div>
          <p className="portal-status" data-state={PUBLIC_LAUNCH_CONFIRMED ? status?.status : "unknown"}>{t('สถานะเซิร์ฟเวอร์', 'Server status')}: <strong>{statusLabel}</strong></p>
        </div>
      </section>

      <div className="realm-strip">
        <div><span>CHRONICLE</span><strong>HIGH FIVE</strong></div>
        <div><span>EXP / SP</span><strong>{exp}</strong></div>
        <div><span>{t('ออนไลน์','ONLINE')}</span><strong>{count(stats?.playersOnline)}</strong></div>
        <div><span>RAID DROP</span><strong>{raid}</strong></div>
        <a href="https://discord.gg/F67Dq4Xqx" target="_blank" rel="noopener noreferrer">DISCORD <span aria-hidden="true">↗</span></a>
      </div>
      <section className="dawn-intro editorial-frame">
        <div className="dawn-intro-inner">
          <div className="dawn-intro-copy">
            <p className="hero-kicker">THE HIGH FIVE EXPERIENCE</p>
            <h2>{t('ตำนานบทใหม่ เริ่มที่คุณ', 'Your next legend starts here.')}</h2>
            <p>{t('ฟาร์ม สะสมอุปกรณ์ และพิสูจน์ฝีมือในโลก High Five', 'Farm, gear up and prove your skill in the world of High Five.')}</p>
            <Link to="/#info" className="btn-primary">{t('สำรวจเซิร์ฟเวอร์','Explore the server')}</Link>
          </div>
        </div>
      </section>
      <div className="battle-gateway editorial-frame">
        <Link to="/rankings" className="battle-link battle-rank"><span>01 / HALL OF FAME</span><h2>{t('อันดับผู้เล่น','Rankings')}</h2><p>{t('PvP · PK · แคลน','PvP · PK · Clans')}</p><b>{t('ดูอันดับทั้งหมด','View rankings')} →</b></Link>
        <Link to="/olympiad" className="battle-link battle-oly"><span>02 / GRAND OLYMPIAD</span><h2>{t('โอลิมเพียด','Olympiad')}</h2><p>{t('การแข่งขัน · ฮีโร่','Competition · Heroes')}</p><b>{t('เข้าสู่โอลิมเพียด','Enter Olympiad')} →</b></Link>
      </div>
      <LaunchCountdown />

      <section className="editorial-frame mt-20">
        <div className="editorial-axis-grid mb-7">
          <div className="col-span-12 lg:col-start-6 lg:col-span-7">
            <h2 className="section-heading">{t('ภาพรวมเซิร์ฟเวอร์', 'At a Glance')}</h2>
            <p className="body-copy text-[#77736C] mt-2">{PUBLIC_CHARACTER_DATA_ENABLED ? t('จำนวนผู้เล่นและข้อมูลสำคัญของเซิร์ฟเวอร์', 'Player activity and essential server details.') : t('จำนวนผู้เล่นจะแสดงหลังเปิดจริง โดยยังคงแสดงส่วนอื่นของเว็บไซต์ตามปกติ', 'Player counts will appear at official launch; the rest of the website remains available.')}</p>
          </div>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-2">
          {[
            { key: 'online', th: 'ตัวละครออนไลน์', en: 'Characters Online', value: count(stats?.playersOnline) },
            { key: 'characters', th: 'ตัวละครทั้งหมด', en: 'Total Characters', value: count(stats?.totalCharacters) },
            { key: 'exp', th: 'EXP / SP', en: 'EXP / SP', value: exp },
            { key: 'raid', th: 'ไอเทมดรอปจากบอส', en: 'Boss Item Drops', value: raid },
          ].map((card) => (
            <div key={card.key} className="surface-white p-5 sm:p-7 min-w-0">
              <p className="small-note text-[#77736C] m-0">{t(card.th, card.en)}</p>
              <p className="text-[25px] sm:text-[32px] font-semibold text-[#1A1917] tabular-nums mt-4 mb-0 break-words">{card.value}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="editorial-frame mt-20">
        <div className="editorial-axis-grid mb-7">
          <div className="col-span-12 lg:col-start-6 lg:col-span-7">
            <h2 className="section-heading">{t('สำรวจ L2Blitz', 'Explore L2Blitz')}</h2>
            <p className="body-copy text-[#77736C] mt-2">{t('ข้อมูลพื้นที่ฟาร์ม บอส กิจกรรม และอันดับผู้เล่นของเซิร์ฟเวอร์', 'Farm zones, bosses, events and player rankings.')}</p>
          </div>
        </div>
        <div className="realm-destinations">
          {DESTINATIONS.map((item) => (
            <Link to={item.to} key={item.to} className="realm-destination no-underline group"><img src={"/assets/images/"+item.image} loading="lazy" alt="" /><div className="realm-destination-copy"><span className="realm-index">{item.index} / {item.en.toUpperCase()}</span>
              <h3 className="text-[22px] font-semibold text-[#1A1917] m-0 group-hover:text-[#E97540]">{t(item.th, item.en)}</h3>
              <p className="body-copy text-[#77736C] mt-3 mb-0">{t(item.descTh, item.descEn)}</p><span className="realm-more">{t("สำรวจ","Explore")} →</span></div>
            </Link>
          ))}
        </div>
      </section>

      <section className="editorial-frame mt-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
          <figure className="lg:col-span-6 surface-stone m-0 overflow-hidden">
            <img src="/assets/images/farm-zone.webp" width={1600} height={1200} loading="lazy" alt={t('ภาพประกอบพื้นที่ฟาร์ม High Five', 'High Five farm-zone artwork')} className="w-full h-full object-cover block" />
          </figure>
          <div className="lg:col-span-6 surface-ink p-8 sm:p-12 flex flex-col justify-between">
            <div>
              <p className="small-note font-semibold text-[#E97540] mb-5">START HERE</p>
              <h2 className="section-heading text-[#F7F5F0]">{t('เริ่มต้นด้วย Starter Pack', 'Start with the Starter Pack')}</h2>
              <p className="lead-statement text-[#E8E3DB] mt-5">{t('เลือกอุปกรณ์ +6 และรับ 10 ล้าน Adena พร้อมยาฟื้นฟู จากนั้นเข้าสู่ FARMZONE ผ่าน Alt+B', 'Claim +6 starter equipment, 10M Adena and potions, then travel to a FARMZONE through Alt+B.')}</p>
            </div>
            <Link to="/#info" className="btn-primary self-start mt-8">{t('ดูรายละเอียด', 'View Details')}</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
