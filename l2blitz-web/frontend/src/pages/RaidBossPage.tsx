import React, { useEffect, useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { fetchApi } from '../lib/api';

interface Boss {
  bossId: number;
  nameEn: string;
  nameTh: string;
  locationEn: string;
  locationTh: string;
  teleportEn: string;
  teleportTh: string;
  status: 'alive' | 'dead' | 'unknown';
  keyDrops: string[];
}

export function RaidBossPage() {
  const { t } = useLanguage();
  const [bosses, setBosses] = useState<Boss[]>([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    let active = true;
    fetchApi<Boss[]>('/api/raidbosses').then((result) => {
      if (!active) return;
      setBosses(result.data ?? []);
      setLoading(false);
    });
    return () => { active = false; };
  }, []);

  return (
    <div className="editorial-frame pt-10 pb-20">
      <div className="editorial-axis-grid items-end pb-12">
        <div className="col-span-12 lg:col-span-5">
          <p className="small-note text-[color:var(--accent-text)] font-semibold m-0">L2BLITZ · DAILY EPIC</p>
          <p className="body-copy text-[color:var(--text-secondary)] mt-3">
            {t('สุ่มบอสหนึ่งตัวจาก Queen Ant, Baium หรือ Zaken ทุกวัน เวลา 20:00 น.', 'One of three Epic Bosses appears daily at 20:00 (Thailand time).')}
          </p>
        </div>
        <div className="col-span-12 lg:col-span-7">
          <h1 className="display-title">{t('Daily Epic Boss', 'Daily Epic Boss')}</h1>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-14">
        <figure className="lg:col-span-7 surface-stone m-0 overflow-hidden">
          <img src="/assets/images/raid-bosses.webp" width={1600} height={1200} alt={t('ภาพประกอบบอสใหญ่ High Five', 'High Five boss illustration')} className="w-full h-full object-cover block" />
        </figure>
        <div className="lg:col-span-5 surface-ink p-8 sm:p-10 flex flex-col justify-between">
          <div>
            <p className="small-note font-semibold text-[color:var(--accent-text)] mb-4">ASIA/BANGKOK · GMT+7</p>
            <p className="text-[54px] sm:text-[68px] leading-none font-semibold text-[color:var(--foreground)] tabular-nums m-0">20:00</p>
            <h2 className="section-heading text-[color:var(--foreground)] mt-5">{t('สุ่มบอสวันละหนึ่งตัว', 'One Random Boss Daily')}</h2>
          </div>
          <p className="body-copy text-[color:var(--text-secondary)] mt-8 mb-0">{t('แจ้งเตือน 19:30 และ 19:50 น. · บอสอยู่ได้ถึง 21:30 น. · วาร์ปได้ 2 จุดผ่าน Alt+B', 'Alerts at 19:30 and 19:50 · Event ends by 21:30 · Two Alt+B warps per boss.')}</p>
        </div>
      </div>

      <section>
        <h2 className="section-heading mb-7">{t('บอสที่เข้าร่วมกิจกรรม', 'Daily Epic Boss Pool')}</h2>
        {loading && <p role="status" className="body-copy text-[color:var(--text-secondary)]">{t('กำลังโหลดข้อมูล...', 'Loading boss data...')}</p>}
        {!loading && bosses.length === 0 && <p className="body-copy text-[color:var(--text-secondary)]">{t('ไม่สามารถโหลดข้อมูลบอสได้', 'Boss data is unavailable')}</p>}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {bosses.map((boss) => (
            <article key={boss.bossId} className="surface-white p-6 sm:p-8">
              <h3 className="text-[26px] font-semibold text-[color:var(--foreground)] mt-3 mb-5">{t(boss.nameTh, boss.nameEn)}</h3>
              <p className="body-copy text-[color:var(--text-secondary)] m-0">{t(boss.locationTh, boss.locationEn)}</p>
              <p className="body-copy text-[color:var(--foreground)] mt-3 mb-0">{t(boss.teleportTh, boss.teleportEn)}</p>
              <div className="border-t border-[color:var(--border)] mt-6 pt-5">
                <p className="small-note text-[color:var(--text-secondary)] mb-2">{t('ไอเทมหลัก', 'Key Item')}</p>
                <p className="body-copy text-[color:var(--foreground)] m-0">{boss.keyDrops.join(', ')}</p>
                <p className="small-note text-[color:var(--text-secondary)] mt-4 mb-0">
                  {boss.status === 'unknown' ? t('ตรวจสอบการเกิดบอสในเกม', 'Check boss availability in-game') : boss.status === 'alive' ? t('บอสปรากฏแล้ว', 'Boss available') : t('บอสถูกกำจัดแล้ว', 'Boss defeated')}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
