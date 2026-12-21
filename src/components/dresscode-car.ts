/**
 * dresscode-car.ts — Toa 3: Dress code & Đề xuất đồ mặc
 */

import type { DressCodeInfo, OutfitGender, OutfitStyle, OutfitSuggestion } from '../types.js';
import { escapeHtml, sanitizeHex } from '../data.js';
import { ICONS, renderBlossomSvg } from './svg-assets.js';
import { showToast } from './toast.js';

const STYLE_LABELS: Record<'all' | OutfitStyle, string> = {
  all: 'Tất cả phong cách',
  'nang-dong': 'Năng động',
  'lich-su': 'Lịch sự',
  'noi-bat': 'Nổi bật'
};

const GENDER_LABELS: Record<'all' | OutfitGender, string> = {
  all: 'Tất cả',
  nam: 'Nam',
  nu: 'Nữ',
  unisex: 'Unisex'
};

function buildOutfitCardsHtml(
  outfits: OutfitSuggestion[],
  activeStyle: string,
  activeGender: string
): string {
  const filtered = (outfits || []).filter((item) => {
    const matchStyle = activeStyle === 'all' || item.style === activeStyle;
    const matchGender = activeGender === 'all' || item.gender === activeGender;
    return matchStyle && matchGender;
  });

  if (filtered.length === 0) {
    return `<div class="empty-hint">Chưa có gợi ý nào khớp bộ lọc này. Thử chọn "Tất cả" để xem toàn bộ đề xuất nhé!</div>`;
  }

  return filtered
    .map(
      (item) => `
        <article class="outfit-card">
          <div class="outfit-tags">
            <span class="outfit-tag">${escapeHtml(GENDER_LABELS[item.gender] || item.gender)}</span>
            <span class="outfit-tag style-tag">${escapeHtml(STYLE_LABELS[item.style] || item.style)}</span>
          </div>
          <h3 class="outfit-title">${escapeHtml(item.title)}</h3>
          <p class="outfit-desc">${escapeHtml(item.description)}</p>
          ${item.tip ? `<div class="outfit-tip">Mẹo nhỏ: ${escapeHtml(item.tip)}</div>` : ''}
        </article>
      `
    )
    .join('');
}

export function renderDressCodeCar(dressCode: DressCodeInfo): string {
  const colors = dressCode?.colors || [];
  const swatchesHtml = colors
    .map((color) => {
      const safeHex = sanitizeHex(color.hex, '#FFD166');
      return `
        <button type="button" class="swatch-card" data-copy-hex="${escapeHtml(safeHex)}" aria-label="Sao chép mã màu ${escapeHtml(color.name)} ${escapeHtml(safeHex)}">
          <span class="swatch-circle" style="background:${escapeHtml(safeHex)};"></span>
          <span>
            <span class="swatch-name" style="display:block;">${escapeHtml(color.name)}</span>
            <span class="swatch-hex">${escapeHtml(safeHex.toUpperCase())} ${ICONS.copy}</span>
            ${color.note ? `<span class="swatch-note" style="display:block;">${escapeHtml(color.note)}</span>` : ''}
          </span>
        </button>
      `;
    })
    .join('');

  return `
    <section class="train-car" id="car-3" data-car-index="3" aria-label="Toa 3 - Dress code và đề xuất đồ mặc">
      <div class="car-inner">
        <div class="carriage-shell">
          <span class="car-connector left" aria-hidden="true"></span>
          <div class="car-blossom-deco">${renderBlossomSvg('gold', 50)}</div>

          <header class="car-header">
            <div>
              <div class="car-eyebrow">${ICONS.shirt} Toa 03 • Dress code</div>
              <h2 class="car-title">Bảng màu & Gợi ý phối đồ</h2>
              <p class="car-subtitle">${escapeHtml(dressCode?.summary || '')}</p>
            </div>
          </header>

          <div class="swatches-grid">
            ${swatchesHtml || '<div class="empty-hint">Chưa có bảng màu. Bạn có thể thêm trong trang Admin.</div>'}
          </div>

          <div class="filter-toolbar" aria-label="Bộ lọc gợi ý trang phục">
            <div class="filter-group" id="outfit-style-filters">
              <button type="button" class="filter-pill is-active" data-style-filter="all">Tất cả</button>
              <button type="button" class="filter-pill" data-style-filter="nang-dong">Năng động</button>
              <button type="button" class="filter-pill" data-style-filter="lich-su">Lịch sự</button>
              <button type="button" class="filter-pill" data-style-filter="noi-bat">Nổi bật</button>
            </div>

            <div class="filter-group" id="outfit-gender-filters">
              <button type="button" class="filter-pill is-active" data-gender-filter="all">Nam & Nữ</button>
              <button type="button" class="filter-pill" data-gender-filter="nam">Nam</button>
              <button type="button" class="filter-pill" data-gender-filter="nu">Nữ</button>
            </div>
          </div>

          <div class="outfits-grid" id="outfits-grid">
            ${buildOutfitCardsHtml(dressCode?.outfits || [], 'all', 'all')}
          </div>

          <span class="car-connector right" aria-hidden="true"></span>
        </div>
      </div>
    </section>
  `;
}

export function bindDressCodeCarEvents(dressCode: DressCodeInfo): void {
  let activeStyle = 'all';
  let activeGender = 'all';
  const gridEl = document.getElementById('outfits-grid');

  const rerenderOutfits = (): void => {
    if (!gridEl) return;
    gridEl.innerHTML = buildOutfitCardsHtml(dressCode?.outfits || [], activeStyle, activeGender);
  };

  document.querySelectorAll<HTMLButtonElement>('[data-copy-hex]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const hex = btn.getAttribute('data-copy-hex') || '';
      try {
        await navigator.clipboard.writeText(hex);
        showToast(`Đã sao chép mã màu ${hex.toUpperCase()}`, 'success');
      } catch {
        showToast(`Mã màu: ${hex.toUpperCase()}`, 'info');
      }
    });
  });

  document.querySelectorAll<HTMLButtonElement>('[data-style-filter]').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeStyle = btn.getAttribute('data-style-filter') || 'all';
      document.querySelectorAll('[data-style-filter]').forEach((el) => {
        el.classList.toggle('is-active', el === btn);
      });
      rerenderOutfits();
    });
  });

  document.querySelectorAll<HTMLButtonElement>('[data-gender-filter]').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeGender = btn.getAttribute('data-gender-filter') || 'all';
      document.querySelectorAll('[data-gender-filter]').forEach((el) => {
        el.classList.toggle('is-active', el === btn);
      });
      rerenderOutfits();
    });
  });
}
