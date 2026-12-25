/**
 * index-app.ts — Khởi tạo Trang 1 (Thiệp mời Chuyến tàu Tất Niên 2026 → 2027)
 */
import { loadEventData } from './data.js';
import { initCanvasEffects } from './components/canvas-effects.js';
import { createAudioPlayer } from './components/audio-player.js';
import { ICONS } from './components/svg-assets.js';
import { showToast } from './components/toast.js';
import { TRAIN_STATIONS, renderTrainTopbar, updateTrainNavState } from './components/train-nav.js';
import { renderHeroCar, startCountdown } from './components/hero-car.js';
import { renderSummaryCar } from './components/summary-car.js';
import { renderInfoCar, bindInfoCarEvents } from './components/info-car.js';
import { renderDressCodeCar, bindDressCodeCarEvents } from './components/dresscode-car.js';
import { renderTimelineCar } from './components/timeline-car.js';
import { renderMessageCar, bindMessageCarEvents } from './components/message-car.js';
let cleanupCountdown = null;
let currentCarIndex = 0;
async function initInvitationApp() {
    const appRoot = document.getElementById('app');
    const loadingEl = document.getElementById('loading-screen');
    const canvasEl = document.getElementById('ambient-canvas');
    if (!appRoot)
        return;
    initCanvasEffects(canvasEl);
    const { data } = await loadEventData();
    document.title = `${data.event?.name || 'Chuyến Tàu Tất Niên 2026 → 2027'} — Thiệp Mời`;
    const audioPlayer = createAudioPlayer(data.playlist || [], {
        onTrackChange(track) {
            const btn = document.getElementById('btn-music-toggle');
            if (btn && track) {
                btn.title = `Đang phát: ${track.title}${track.artist ? ` — ${track.artist}` : ''}`;
            }
        },
        onError(msg) {
            showToast(msg, 'warning');
        },
        onStateChange(isPlaying) {
            const btn = document.getElementById('btn-music-toggle');
            if (!btn)
                return;
            btn.classList.toggle('is-active', isPlaying);
            btn.innerHTML = isPlaying ? ICONS.music : ICONS.musicOff;
            btn.setAttribute('aria-label', isPlaying ? 'Tắt nhạc nền' : 'Bật nhạc nền');
            if (!isPlaying)
                btn.title = 'Bật/tắt nhạc nền';
        }
    });
    appRoot.innerHTML = `
    ${renderTrainTopbar(data.event?.shortName || data.event?.name)}

    <button type="button" class="edge-nav-btn edge-nav-prev" id="edge-nav-prev" aria-label="Toa trước">
      ${ICONS.chevronLeft}
    </button>
    <button type="button" class="edge-nav-btn edge-nav-next" id="edge-nav-next" aria-label="Toa tiếp theo">
      ${ICONS.chevronRight}
    </button>

    <main class="train-viewport" id="train-viewport" aria-label="Đoàn tàu nội dung thiệp mời">
      ${renderHeroCar(data.event)}
      ${renderSummaryCar(data.event)}
      ${renderInfoCar(data.event)}
      ${renderDressCodeCar(data.dressCode)}
      ${renderTimelineCar(data.schedule)}
      ${renderMessageCar(data)}
    </main>
  `;
    const viewport = document.getElementById('train-viewport');
    if (!viewport)
        return;
    function goToCar(index, triggerConfetti = false) {
        const safeIdx = Math.max(0, Math.min(TRAIN_STATIONS.length - 1, index));
        currentCarIndex = safeIdx;
        viewport.scrollTo({ left: safeIdx * viewport.clientWidth, behavior: 'smooth' });
        updateTrainNavState(safeIdx);
        if (triggerConfetti) {
            window.dispatchEvent(new CustomEvent('tatnien:celebrate', {
                detail: { x: window.innerWidth * 0.5, y: window.innerHeight * 0.5, count: 24 }
            }));
        }
    }
    document.querySelectorAll('[data-car-target]').forEach((btn) => {
        btn.addEventListener('click', () => {
            const idx = Number(btn.getAttribute('data-car-target'));
            goToCar(idx, btn.id === 'btn-board-now');
        });
    });
    document.getElementById('edge-nav-prev')?.addEventListener('click', () => goToCar(currentCarIndex - 1));
    document.getElementById('edge-nav-next')?.addEventListener('click', () => goToCar(currentCarIndex + 1));
    let scrollTicking = false;
    viewport.addEventListener('scroll', () => {
        if (scrollTicking)
            return;
        scrollTicking = true;
        requestAnimationFrame(() => {
            const width = viewport.clientWidth || 1;
            const idx = Math.round(viewport.scrollLeft / width);
            if (idx !== currentCarIndex) {
                currentCarIndex = idx;
                updateTrainNavState(idx);
            }
            scrollTicking = false;
        });
    }, { passive: true });
    window.addEventListener('keydown', (e) => {
        const tag = document.activeElement?.tagName;
        if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT')
            return;
        if (e.key === 'ArrowRight') {
            e.preventDefault();
            goToCar(currentCarIndex + 1);
        }
        else if (e.key === 'ArrowLeft') {
            e.preventDefault();
            goToCar(currentCarIndex - 1);
        }
    });
    viewport.addEventListener('wheel', (e) => {
        if (window.innerWidth <= 1024)
            return;
        if (Math.abs(e.deltaX) > Math.abs(e.deltaY))
            return;
        const activeCar = viewport.children[currentCarIndex];
        if (!activeCar)
            return;
        const canScrollDown = activeCar.scrollTop + activeCar.clientHeight < activeCar.scrollHeight - 4;
        const canScrollUp = activeCar.scrollTop > 4;
        if ((e.deltaY > 0 && canScrollDown) || (e.deltaY < 0 && canScrollUp))
            return;
        if (Math.abs(e.deltaY) >= 24) {
            e.preventDefault();
            goToCar(currentCarIndex + (e.deltaY > 0 ? 1 : -1));
        }
    }, { passive: false });
    window.addEventListener('resize', () => {
        viewport.scrollLeft = currentCarIndex * viewport.clientWidth;
    });
    const musicBtn = document.getElementById('btn-music-toggle');
    musicBtn?.addEventListener('click', async () => {
        const wasPlaying = audioPlayer.isPlaying();
        const isPlaying = await audioPlayer.toggle();
        if (isPlaying) {
            const current = audioPlayer.getCurrentTrack();
            const label = current ? `Đang phát: ${current.title}` : 'Đã bật nhạc nền';
            showToast(label, 'success');
        }
        else if (wasPlaying) {
            showToast('Đã tắt nhạc nền', 'info');
        }
    });
    document.getElementById('btn-copy-link')?.addEventListener('click', async () => {
        const url = window.location.href.split('#')[0];
        try {
            await navigator.clipboard.writeText(url);
            showToast('Đã sao chép đường link thiệp mời!', 'success');
        }
        catch {
            showToast('Hãy sao chép trực tiếp từ thanh địa chỉ trình duyệt.', 'info');
        }
    });
    if (cleanupCountdown)
        cleanupCountdown();
    cleanupCountdown = startCountdown(data.event?.startTime);
    bindInfoCarEvents(data.event);
    bindDressCodeCarEvents(data.dressCode);
    bindMessageCarEvents(data);
    updateTrainNavState(0);
    const hashMatch = window.location.hash.match(/^#car-(\d)$/);
    if (hashMatch) {
        setTimeout(() => goToCar(Number(hashMatch[1])), 120);
    }
    if (loadingEl) {
        loadingEl.classList.add('is-hidden');
        window.setTimeout(() => loadingEl.remove(), 350);
    }
}
initInvitationApp();
