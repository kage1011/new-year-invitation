/**
 * info-car.ts — Toa 2: Thông tin tiệc (Thời gian, địa điểm, gửi xe, .ics, bản đồ)
 */

import type { EventInfo } from '../types.js';
import { downloadIcsFile, escapeHtml, formatVietnameseDateTime, sanitizeUrl } from '../data.js';
import { ICONS, renderBlossomSvg } from './svg-assets.js';
import { showToast } from './toast.js';

export function renderInfoCar(event: EventInfo): string {
  const startDt = formatVietnameseDateTime(event.startTime);
  const endDt = event.endTime ? formatVietnameseDateTime(event.endTime) : null;
  const timeRange = endDt ? `${startDt.timeText} – ${endDt.timeText}` : startDt.timeText;
  const mapHref = sanitizeUrl(event.mapUrl);

  return `
    <section class="train-car" id="car-2" data-car-index="2" aria-label="Toa 2 - Thông tin tiệc">
      <div class="car-inner">
        <div class="carriage-shell">
          <span class="car-connector left" aria-hidden="true"></span>
          <div class="car-blossom-deco">${renderBlossomSvg('coral', 52)}</div>

          <header class="car-header">
            <div>
              <div class="car-eyebrow">${ICONS.compass} Toa 02 • Thời gian & Địa điểm</div>
              <h2 class="car-title">Thông tin ga đón khách</h2>
              <p class="car-subtitle">Lưu sẵn lịch vào điện thoại và xem đường đi trước để lên tàu đúng giờ bạn nhé.</p>
            </div>
          </header>

          <div class="info-grid">
            <div class="info-panel">
              <div class="info-row-card">
                <div class="info-row-icon">${ICONS.calendar}</div>
                <div>
                  <div class="info-row-label">Ngày & Giờ tổ chức</div>
                  <div class="info-row-value">${escapeHtml(timeRange)} • ${escapeHtml(startDt.dateText)}</div>
                  <div class="info-row-note">${escapeHtml(event.checkinNote)}</div>
                </div>
              </div>

              <div class="info-row-card">
                <div class="info-row-icon">${ICONS.mapPin}</div>
                <div>
                  <div class="info-row-label">Địa điểm</div>
                  <div class="info-row-value">${escapeHtml(event.venueName)}</div>
                  <div class="info-row-note">${escapeHtml(event.venueAddress)}</div>
                </div>
              </div>

              <div class="info-row-card">
                <div class="info-row-icon">${ICONS.car}</div>
                <div>
                  <div class="info-row-label">Gửi xe & Check-in</div>
                  <div class="info-row-note">${escapeHtml(event.parkingNote)}</div>
                </div>
              </div>
            </div>

            <aside class="boarding-pass-side" aria-label="Thẻ vé điện tử và thao tác nhanh">
              <div>
                <div class="pass-header">
                  <span class="badge">${ICONS.ticket} Vé Lên Tàu</span>
                  <span style="font-size:0.78rem;font-weight:700;color:var(--accent-gold);">TOA 02</span>
                </div>

                <div class="pass-route">
                  <div class="pass-station">
                    <strong>2026</strong>
                    <span>Ga Ký Ức</span>
                  </div>
                  <div class="pass-dashed-line" aria-hidden="true"></div>
                  <div class="pass-station" style="text-align:right;">
                    <strong>2027</strong>
                    <span>Ga Tân Niên</span>
                  </div>
                </div>

                <p style="font-size:0.86rem;color:var(--text-secondary);margin-top:10px;">
                  Hành khách: <strong style="color:var(--text-cream);">Toàn thể thành viên</strong><br />
                  Đơn vị: <strong style="color:var(--accent-gold);">${escapeHtml(event.organizer)}</strong>
                </p>
              </div>

              <div class="pass-actions">
                <button type="button" class="btn btn-primary" id="btn-download-ics">
                  ${ICONS.calendar} Thêm vào lịch (.ics)
                </button>
                <a class="btn btn-gold" href="${escapeHtml(mapHref)}" target="_blank" rel="noopener noreferrer">
                  ${ICONS.externalLink} Mở bản đồ
                </a>
                <button type="button" class="btn btn-ghost btn-sm" data-car-target="3">
                  Xem Dress code tại Toa 03 ${ICONS.arrowRight}
                </button>
              </div>
            </aside>
          </div>
          <span class="car-connector right" aria-hidden="true"></span>
        </div>
      </div>
    </section>
  `;
}

export function bindInfoCarEvents(event: EventInfo): void {
  const btn = document.getElementById('btn-download-ics');
  if (!btn) return;
  btn.addEventListener('click', () => {
    const ok = downloadIcsFile(event);
    if (ok) {
      showToast('Đã tải file lịch (.ics). Mở file để thêm vào lịch nhé!', 'success');
    } else {
      showToast('Thời gian sự kiện chưa hợp lệ, vui lòng kiểm tra lại.', 'error');
    }
  });
}
