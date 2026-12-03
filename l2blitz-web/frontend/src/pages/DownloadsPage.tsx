import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowDownToLine, ArrowRight, HardDrive, FolderOpen } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { DOWNLOAD_RELEASE, googleDriveUrl } from '../config/downloads';

const installSteps = [
  ['เปิดโฟลเดอร์ Google Drive', 'Open the Google Drive folder', 'กดปุ่มดาวน์โหลดด้านบน แล้วเลือกไฟล์เกมในโฟลเดอร์', 'Use the download button above and choose the game files in the folder.'],
  ['ดาวน์โหลดไฟล์ที่จำเป็น', 'Download all required files', 'ดาวน์โหลดไฟล์ที่จำเป็นให้ครบก่อนติดตั้ง', 'Make sure the required game files finish downloading before installation.'],
  ['แตกไฟล์หรือติดตั้งเกม', 'Extract or install the game', 'ติดตั้งตามประเภทไฟล์ที่ดาวน์โหลด หากเป็น .7z ให้ใช้ 7-Zip', 'Follow the downloaded file format; use 7-Zip if it is a .7z archive.'],
  ['เปิด Launcher และอัปเดต', 'Launch and update', 'เปิด Launcher ที่มาพร้อมตัวเกม ตรวจสอบไฟล์และอัปเดตก่อนเข้าเล่น', 'Run the included launcher, verify the game files, and apply updates before playing.'],
] as const;

export function DownloadsPage() {
  const { t } = useLanguage();
  const href = googleDriveUrl(DOWNLOAD_RELEASE.folderUrl);
  return (
    <div className="editorial-frame pt-10 pb-20">
      <header className="editorial-axis-grid items-end pb-12 lg:pb-16">
        <div className="col-span-12 lg:col-span-5">
          <p className="small-note text-[color:var(--accent-text)] font-semibold m-0">L2BLITZ / HIGH FIVE / DOWNLOAD</p>
          <p className="body-copy text-[color:var(--text-secondary)] mt-4">{t('ดาวน์โหลด L2BLITZ ผ่าน Google Drive พร้อมวิธีติดตั้งในหน้าเดียว', 'Download L2BLITZ from one Google Drive folder, with installation instructions below.')}</p>
        </div>
        <div className="col-span-12 lg:col-span-7"><h1 className="display-title">{t('ดาวน์โหลด', 'Download')}<br />L2BLITZ</h1></div>
      </header>
      <section className="surface-white p-7 sm:p-12 mb-8" aria-labelledby="download-client">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <p className="small-note text-[color:var(--accent-text)] font-semibold m-0">01 / OFFICIAL DOWNLOAD</p>
          <span className="small-note bg-[var(--surface-muted)] px-3 py-1.5">{t('ลิงก์ดาวน์โหลดเดียว', 'Single download link')}</span>
        </div>
        <div className="mt-9 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-7">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <img src="/assets/icons/google-drive.webp" alt="Google Drive" width={42} height={40} loading="lazy" className="w-[42px] h-10 object-contain"/>
              <span className="small-note text-[color:var(--text-secondary)]">GOOGLE DRIVE</span>
            </div>
            <h2 id="download-client" className="section-heading">{t('ดาวน์โหลดไฟล์เกม', 'Download game files')}</h2>
            <p className="body-copy text-[color:var(--text-secondary)] mt-4 mb-0 max-w-[620px]">{t('เปิดโฟลเดอร์ Google Drive เพื่อดาวน์โหลดตัวเกมและไฟล์ที่เกี่ยวข้องในที่เดียว', 'Open the Google Drive folder for game files and related downloads in one place.')}</p>
          </div>
          {href ? <a href={href} target="_blank" rel="noopener noreferrer" className="btn-primary min-w-[240px] justify-between shrink-0" aria-label={t('เปิดโฟลเดอร์ดาวน์โหลด L2BLITZ บน Google Drive', 'Open L2BLITZ Google Drive download folder')}>{t('ดาวน์โหลด L2BLITZ','Download L2BLITZ')}<ArrowDownToLine size={19} aria-hidden="true"/></a> : <div role="status">{t('ลิงก์ยังไม่พร้อมใช้งาน','Download link unavailable')}</div>}
        </div>
      </section>
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <section className="lg:col-span-8 surface-stone p-7 sm:p-10" aria-labelledby="install-guide">
          <p className="small-note text-[color:var(--accent-text)] font-semibold mb-3">02 / INSTALLATION GUIDE</p>
          <h2 id="install-guide" className="section-heading">{t('วิธีดาวน์โหลดและติดตั้ง', 'Download and installation guide')}</h2>
          <ol className="list-none m-0 mt-7 p-0 divide-y divide-[color:var(--border)]">
            {installSteps.map(([th,en,detailTh,detailEn],index) => <li key={en} className="flex gap-5 py-5 first:pt-0"><span className="text-[23px] font-semibold text-[color:var(--accent-text)] tabular-nums shrink-0 w-9">{String(index+1).padStart(2,'0')}</span><div><h3 className="text-[18px] font-semibold mb-1">{t(th,en)}</h3><p className="small-note text-[color:var(--text-secondary)] m-0">{t(detailTh,detailEn)}</p></div></li>)}
          </ol>
        </section>
        <aside className="lg:col-span-4 surface-white p-7 sm:p-9" aria-labelledby="prerequisites">
          <p className="small-note text-[color:var(--accent-text)] font-semibold mb-3">BEFORE YOU PLAY</p>
          <h2 id="prerequisites" className="text-[24px] font-semibold">{t('ก่อนเริ่มเล่น', 'Before you begin')}</h2>
          <div className="mt-7 space-y-7">
            <div className="flex items-start gap-3"><HardDrive size={22} className="text-[color:var(--accent-text)] shrink-0"/><div><p className="font-semibold">{t('พื้นที่ว่างในเครื่อง','Free disk space')}</p><p className="small-note text-[color:var(--text-secondary)]">{t('เผื่อพื้นที่สำหรับแตกไฟล์และอัปเดตเกม','Allow extra space for extraction and updates.')}</p></div></div>
            <div className="flex items-start gap-3"><FolderOpen size={22} className="text-[color:var(--accent-text)] shrink-0"/><div><p className="font-semibold">{t('โปรแกรมแตกไฟล์','Archive extractor')}</p><p className="small-note text-[color:var(--text-secondary)]">{t('ใช้ 7-Zip หากไฟล์เป็น .7z','Use 7-Zip for .7z archives.')}</p></div></div>
          </div>
          <Link to="/info" className="inline-flex items-center gap-2 mt-9 text-[color:var(--accent-text)] font-semibold">{t('ข้อมูลเซิร์ฟเวอร์','Server information')}<ArrowRight size={17}/></Link>
        </aside>
      </div>
    </div>
  );
}
