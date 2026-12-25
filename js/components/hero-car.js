/**
 * hero-car.ts — Đầu tàu (Mở đầu):
 * Hiển thị tên sự kiện, bộ phận tổ chức, tagline, đồng hồ Countdown,
 * nút "Lên tàu ngay" và hình ảnh tùy chỉnh upload từ Admin (kết hợp hoặc thay thế tàu SVG)
 */
import { escapeHtml, formatVietnameseDateTime, sanitizeImageSrc } from '../data.js';
import { ICONS, renderLanternSvg, renderLocomotiveSvg } from './svg-assets.js';
/** Tạo phần khung hình ảnh bên phải Đầu tàu */
function renderHeroVisualContent(event) {
    const safeImg = sanitizeImageSrc(event.heroImageUrl);
    const altText = escapeHtml(event.heroImageAlt || event.name || 'Ảnh sự kiện tất niên');
    const mode = event.heroImageMode === 'replace' ? 'replace' : 'combined';
    if (!safeImg) {
        return renderLocomotiveSvg();
    }
    if (mode === 'replace') {
        return `
      <figure class="hero-photo-frame is-replace">
        <img src="${escapeHtml(safeImg)}" alt="${altText}" class="hero-photo-img" loading="eager" decoding="async" />
        <figcaption class="hero-photo-badge">${ICONS.sparkles} ${escapeHtml(event.shortName || '2026 → 2027')}</figcaption>
      </figure>
    `;
    }
    // Chế độ kết hợp: khung ảnh nổi đẹp phía trên + đầu tàu SVG thu gọn chạy bên dưới
    return `
    <div class="hero-combined-visual">
      <figure class="hero-photo-frame is-combined">
        <img src="${escapeHtml(safeImg)}" alt="${altText}" class="hero-photo-img" loading="eager" decoding="async" />
      </figure>
      <div class="hero-loco-mini-wrap">
        ${renderLocomotiveSvg()}
      </div>
    </div>
  `;
}
export function renderHeroCar(event) {
    const dt = formatVietnameseDateTime(event.startTime);
    const teamPhotos = (event.teamPhotos || []).slice(0, 3).map((url, i) => {
        const safe = sanitizeImageSrc(url);
        return safe ? `<figure class="team-hanging-photo team-hanging-photo-${i + 1}" style="--photo-delay:${i * -0.7}s"><span class="team-photo-string"></span><img src="${escapeHtml(safe)}" alt="Ảnh kỷ niệm tập thể ${i + 1}" loading="lazy" /></figure>` : '';
    }).join('');
    return `
    <section class="train-car" id="car-0" data-car-index="0" aria-label="Đầu tàu - Mở đầu">
      <div class="car-inner">
        <div class="carriage-shell">
          <div class="car-blossom-deco" style="top:0;right:26px;opacity:0.65;">${renderLanternSvg(36)}</div>
          <div class="hero-layout">
            <div>
              <div class="hero-eyebrow-row">
                <span class="badge">${ICONS.sparkles} ${escapeHtml(event.organizer || 'Ban Tổ Chức')}</span>
                <span class="badge badge-coral">Year-End Party 2026 • Đón Tết 2027</span>
              </div>

              <h1 class="hero-title">${escapeHtml(event.name)}</h1>
              <p class="hero-tagline">${escapeHtml(event.tagline)}</p>

              <div class="countdown-wrap" aria-live="polite">
                <div class="countdown-label" id="countdown-status-label">
                  ${ICONS.clock} Đếm ngược tới giờ khởi hành
                </div>
                <div class="countdown-grid" id="countdown-grid">
                  <div class="countdown-unit">
                    <span class="countdown-value" id="cd-days">--</span>
                    <span class="countdown-caption">Ngày</span>
                  </div>
                  <div class="countdown-unit">
                    <span class="countdown-value" id="cd-hours">--</span>
                    <span class="countdown-caption">Giờ</span>
                  </div>
                  <div class="countdown-unit">
                    <span class="countdown-value" id="cd-minutes">--</span>
                    <span class="countdown-caption">Phút</span>
                  </div>
                  <div class="countdown-unit">
                    <span class="countdown-value" id="cd-seconds">--</span>
                    <span class="countdown-caption">Giây</span>
                  </div>
                </div>
              </div>

              <div class="hero-cta-row">
                <button type="button" class="btn btn-primary" id="btn-board-now" data-car-target="1">
                  Lên tàu ngay ${ICONS.arrowRight}
                </button>
                <button type="button" class="btn btn-ghost" data-car-target="5">
                  ${ICONS.mail} Tìm lời nhắn của bạn
                </button>
              </div>
            </div>

            <div class="hero-right-col">
              ${teamPhotos ? `<div class="team-hanging-photos" aria-label="Ảnh kỷ niệm của đội ngũ">${teamPhotos}</div>` : ''}
              <div class="hero-visual">
                ${renderHeroVisualContent(event)}
                <div class="hero-meta-strip">
                  <span class="hero-meta-item">${ICONS.calendar} ${escapeHtml(dt.fullText)}</span>
                  <span class="hero-meta-item">${ICONS.mapPin} ${escapeHtml(event.venueName)}</span>
                </div>
              </div>
            </div>
          </div>
          <span class="car-connector right" aria-hidden="true"></span>
        </div>
      </div>
    </section>
  `;
}
export function startCountdown(isoStartTime) {
    const daysEl = document.getElementById('cd-days');
    const hoursEl = document.getElementById('cd-hours');
    const minsEl = document.getElementById('cd-minutes');
    const secsEl = document.getElementById('cd-seconds');
    const labelEl = document.getElementById('countdown-status-label');
    if (!daysEl || !hoursEl || !minsEl || !secsEl)
        return () => { };
    const targetMs = new Date(isoStartTime).getTime();
    const pad = (n) => String(Math.max(0, n)).padStart(2, '0');
    function tick() {
        if (Number.isNaN(targetMs)) {
            daysEl.textContent = '--';
            hoursEl.textContent = '--';
            minsEl.textContent = '--';
            secsEl.textContent = '--';
            return;
        }
        const diff = targetMs - Date.now();
        if (diff <= 0) {
            daysEl.textContent = '00';
            hoursEl.textContent = '00';
            minsEl.textContent = '00';
            secsEl.textContent = '00';
            if (labelEl) {
                labelEl.innerHTML = `${ICONS.sparkles} Chuyến tàu đã khởi hành! Chúc mừng năm mới 2027`;
            }
            return;
        }
        const totalSec = Math.floor(diff / 1000);
        daysEl.textContent = pad(Math.floor(totalSec / 86400));
        hoursEl.textContent = pad(Math.floor((totalSec % 86400) / 3600));
        minsEl.textContent = pad(Math.floor((totalSec % 3600) / 60));
        secsEl.textContent = pad(totalSec % 60);
    }
    tick();
    const timerId = window.setInterval(tick, 1000);
    return () => clearInterval(timerId);
}
