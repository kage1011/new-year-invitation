/**
 * timeline-car.ts — Toa 4: Lịch trình trong tiệc
 */

import type { ScheduleItem } from '../types.js';
import { escapeHtml, normalizeVietnamese } from '../data.js';
import { ICONS, renderBlossomSvg } from './svg-assets.js';

function isHighlightMilestone(item: ScheduleItem): boolean {
  const combined = normalizeVietnamese(`${item.title} ${item.tag}`);
  return combined.includes('li xi') || combined.includes('rut tham') || combined.includes('diem nhan');
}

export function renderTimelineCar(schedule: ScheduleItem[]): string {
  const items = Array.isArray(schedule) ? schedule : [];
  const itemsHtml = items
    .map((item, idx) => {
      const featured = isHighlightMilestone(item);
      return `
        <article class="timeline-item${featured ? ' is-featured' : ''}">
          <div class="timeline-step" aria-hidden="true">${String(idx + 1).padStart(2, '0')}</div>
          <div class="timeline-content">
            <div class="timeline-meta">
              <span class="timeline-time">${escapeHtml(item.time)}</span>
              ${item.tag ? `<span class="timeline-tag">${escapeHtml(item.tag)}</span>` : ''}
            </div>
            <h3 class="timeline-title">${escapeHtml(item.title)}</h3>
            ${item.note ? `<p class="timeline-note">${escapeHtml(item.note)}</p>` : ''}
          </div>
        </article>
      `;
    })
    .join('');

  return `
    <section class="train-car" id="car-4" data-car-index="4" aria-label="Toa 4 - Lịch trình trong tiệc">
      <div class="car-inner">
        <div class="carriage-shell">
          <span class="car-connector left" aria-hidden="true"></span>
          <div class="car-blossom-deco">${renderBlossomSvg('coral', 50)}</div>

          <header class="car-header">
            <div>
              <div class="car-eyebrow">${ICONS.clock} Toa 04 • Lịch trình trong tiệc</div>
              <h2 class="car-title">Các ga dừng trong đêm tất niên</h2>
              <p class="car-subtitle">Từ giây phút check-in đến màn rút thăm lì xì bùng nổ, mọi khoảnh khắc đều được sắp xếp trọn vẹn.</p>
            </div>
            <button type="button" class="btn btn-ghost btn-sm" data-car-target="5">
              Tới Toa cuối • Lời nhắn ${ICONS.arrowRight}
            </button>
          </header>

          <div class="timeline-list">
            ${itemsHtml || '<div class="empty-hint">Lịch trình đang được Ban tổ chức cập nhật.</div>'}
          </div>

          <span class="car-connector right" aria-hidden="true"></span>
        </div>
      </div>
    </section>
  `;
}
