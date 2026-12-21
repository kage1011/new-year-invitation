/**
 * toast.ts — Component thông báo ngắn (Toast) dùng chung cho cả index và admin
 */
let containerEl = null;
function ensureContainer() {
    if (containerEl && document.body.contains(containerEl)) {
        return containerEl;
    }
    containerEl = document.createElement('div');
    containerEl.className = 'toast-container';
    containerEl.setAttribute('aria-live', 'polite');
    containerEl.setAttribute('aria-atomic', 'false');
    document.body.appendChild(containerEl);
    return containerEl;
}
/** Hiển thị thông báo toast ngắn */
export function showToast(message, type = 'info', duration = 3000) {
    const host = ensureContainer();
    const item = document.createElement('div');
    item.className = `toast-item toast-${type}`;
    item.setAttribute('role', 'status');
    const dot = document.createElement('span');
    dot.className = 'toast-dot';
    dot.setAttribute('aria-hidden', 'true');
    const text = document.createElement('span');
    text.className = 'toast-text';
    text.textContent = message;
    item.append(dot, text);
    host.appendChild(item);
    requestAnimationFrame(() => {
        item.classList.add('is-visible');
    });
    window.setTimeout(() => {
        item.classList.remove('is-visible');
        window.setTimeout(() => item.remove(), 280);
    }, duration);
}
