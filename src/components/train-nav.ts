/**
 * train-nav.ts — Thanh điều hướng đoàn tàu cố định phía trên
 */

import type { TrainStation } from '../types.js';
import { escapeHtml } from '../data.js';
import { ICONS, renderMiniTrainSvg } from './svg-assets.js';

export const TRAIN_STATIONS: TrainStation[] = [
  { id: 'car-0', code: 'Đầu', shortLabel: 'Khởi hành', title: 'Đầu tàu • Khởi hành' },
  { id: 'car-1', code: '01', shortLabel: 'Tóm tắt', title: 'Toa 1 • Tóm tắt' },
  { id: 'car-2', code: '02', shortLabel: 'Thông tin', title: 'Toa 2 • Thời gian & Địa điểm' },
  { id: 'car-3', code: '03', shortLabel: 'Dress code', title: 'Toa 3 • Dress code' },
  { id: 'car-4', code: '04', shortLabel: 'Lịch trình', title: 'Toa 4 • Lịch trình tiệc' },
  { id: 'car-5', code: '05', shortLabel: 'Lời nhắn', title: 'Toa 5 • Lời nhắn riêng' }
];

export function renderTrainTopbar(eventName: string): string {
  const navButtons = TRAIN_STATIONS.map(
    (st, index) => `
      <button
        type="button"
        class="car-nav-btn${index === 0 ? ' is-active' : ''}"
        data-car-target="${index}"
        aria-label="Đi tới ${escapeHtml(st.title)}"
      >
        <span class="car-nav-num">${escapeHtml(st.code)}</span>
        <span>${escapeHtml(st.shortLabel)}</span>
      </button>
    `
  ).join('');

  return `
    <header class="train-topbar" role="banner">
      <div class="topbar-inner">
        <button type="button" class="brand-mark" data-car-target="0" aria-label="Về đầu tàu" style="background:none;border:0;padding:0;text-align:left;">
          <span class="brand-icon">${ICONS.train}</span>
          <span class="brand-copy">
            <span class="brand-title">${escapeHtml(eventName || 'Chuyến Tàu Tất Niên')}</span>
            <span class="brand-status" id="current-station-label">Đầu tàu • Sẵn sàng khởi hành</span>
          </span>
        </button>

        <nav class="car-nav" aria-label="Điều hướng các toa tàu">
          ${navButtons}
        </nav>

        <div class="topbar-actions">
          <button type="button" class="icon-btn" id="btn-music-toggle" aria-label="Bật nhạc nền" title="Bật/tắt nhạc nền">
            ${ICONS.musicOff}
          </button>
          <button type="button" class="icon-btn" id="btn-copy-link" aria-label="Sao chép link thiệp mời" title="Sao chép link thiệp mời">
            ${ICONS.link}
          </button>
          <a href="admin.html" class="icon-btn" aria-label="Mở trang quản trị" title="Trang quản trị (Ban tổ chức)">
            ${ICONS.settings}
          </a>
        </div>
      </div>

      <div class="progress-rail-wrap" aria-hidden="true">
        <div class="progress-track">
          <div class="progress-fill" id="progress-fill"></div>
          <div class="progress-train-marker" id="progress-train-marker">${renderMiniTrainSvg()}</div>
        </div>
        <span class="progress-label" id="progress-step-label">0 / 5</span>
      </div>
    </header>
  `;
}

export function updateTrainNavState(activeIndex: number): void {
  const safeIndex = Math.max(0, Math.min(TRAIN_STATIONS.length - 1, activeIndex));
  const station = TRAIN_STATIONS[safeIndex];
  const progressPct = (safeIndex / (TRAIN_STATIONS.length - 1)) * 100;

  const statusEl = document.getElementById('current-station-label');
  if (statusEl) statusEl.textContent = station.title;

  const fillEl = document.getElementById('progress-fill');
  if (fillEl) fillEl.style.width = `${progressPct}%`;

  const markerEl = document.getElementById('progress-train-marker');
  if (markerEl) markerEl.style.left = `${progressPct}%`;

  const stepEl = document.getElementById('progress-step-label');
  if (stepEl) stepEl.textContent = `${safeIndex} / ${TRAIN_STATIONS.length - 1}`;

  document.querySelectorAll<HTMLButtonElement>('.car-nav-btn').forEach((btn) => {
    const idx = Number(btn.getAttribute('data-car-target'));
    const isActive = idx === safeIndex;
    btn.classList.toggle('is-active', isActive);
    btn.setAttribute('aria-current', isActive ? 'step' : 'false');
    if (isActive && window.innerWidth <= 768) {
      btn.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
    }
  });

  const prevBtn = document.getElementById('edge-nav-prev') as HTMLButtonElement | null;
  const nextBtn = document.getElementById('edge-nav-next') as HTMLButtonElement | null;
  if (prevBtn) prevBtn.disabled = safeIndex === 0;
  if (nextBtn) nextBtn.disabled = safeIndex === TRAIN_STATIONS.length - 1;
}
