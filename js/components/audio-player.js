/**
 * audio-player.ts — Trình phát danh sách nhạc nền từ link YouTube & link Audio trực tiếp
 * - Hỗ trợ link YouTube (youtu.be, youtube.com/watch, music.youtube.com, shorts) qua YouTube IFrame API
 * - Hỗ trợ link file âm thanh trực tiếp (.mp3, .m4a, .ogg, .wav) qua HTML5 <audio>
 * - Tự động chuyển bài khi hết nhạc và lặp vòng liên tục không dừng
 */
import { extractYouTubeVideoId, sanitizeUrl } from '../data.js';
let ytApiPromise = null;
/** Tải YouTube IFrame Player API một lần duy nhất */
function loadYouTubeIframeApi() {
    if (window.YT?.Player) {
        return Promise.resolve(window.YT);
    }
    if (ytApiPromise)
        return ytApiPromise;
    ytApiPromise = new Promise((resolve, reject) => {
        const prevCallback = window.onYouTubeIframeAPIReady;
        const timeout = window.setTimeout(() => {
            ytApiPromise = null;
            reject(new Error('YOUTUBE_API_TIMEOUT'));
        }, 10000);
        window.onYouTubeIframeAPIReady = () => {
            window.clearTimeout(timeout);
            if (typeof prevCallback === 'function')
                prevCallback();
            if (window.YT?.Player)
                resolve(window.YT);
            else
                reject(new Error('YOUTUBE_API_UNAVAILABLE'));
        };
        const existing = document.querySelector('script[src="https://www.youtube.com/iframe_api"]');
        if (!existing) {
            const script = document.createElement('script');
            script.src = 'https://www.youtube.com/iframe_api';
            script.async = true;
            script.onerror = () => {
                window.clearTimeout(timeout);
                ytApiPromise = null;
                reject(new Error('YOUTUBE_SCRIPT_LOAD_FAILED'));
            };
            document.head.appendChild(script);
        }
    });
    return ytApiPromise;
}
export function createAudioPlayer(initialTracks = [], callbacks = {}) {
    const audio = new Audio();
    audio.preload = 'auto';
    let tracks = filterValidTracks(initialTracks);
    let currentIndex = 0;
    let playing = false;
    let activeEngine = 'none';
    let consecutiveErrors = 0;
    let ytPlayer = null;
    let ytReady = false;
    let pendingVideoId = null;
    function filterValidTracks(list) {
        return (list || []).filter((t) => sanitizeUrl(t.url) !== '#');
    }
    // Tải trước YouTube IFrame API ngầm nếu danh sách có link YouTube để lần bấm đầu tiên phát ngay
    if (tracks.some((t) => extractYouTubeVideoId(t.url) !== null)) {
        loadYouTubeIframeApi().catch(() => { });
    }
    function notifyTrack() {
        callbacks.onTrackChange?.(tracks[currentIndex] || null, currentIndex, tracks.length);
    }
    function notifyState() {
        callbacks.onStateChange?.(playing);
    }
    function stopCurrentEngine() {
        audio.pause();
        if (ytPlayer && ytReady && activeEngine === 'youtube') {
            try {
                ytPlayer.pauseVideo();
            }
            catch {
                // Bỏ qua nếu iframe chưa sẵn sàng
            }
        }
    }
    async function ensureYouTubePlayer(initialVideoId) {
        const YT = await loadYouTubeIframeApi();
        if (ytPlayer && ytReady) {
            return ytPlayer;
        }
        return new Promise((resolve) => {
            const hostId = `yt-bgm-host-${Math.random().toString(36).slice(2, 8)}`;
            const hostEl = document.createElement('div');
            hostEl.id = hostId;
            hostEl.setAttribute('aria-hidden', 'true');
            hostEl.style.cssText =
                'position:fixed;left:-9999px;bottom:0;width:1px;height:1px;opacity:0.01;pointer-events:none;overflow:hidden;';
            document.body.appendChild(hostEl);
            ytPlayer = new YT.Player(hostId, {
                width: 1,
                height: 1,
                videoId: initialVideoId,
                playerVars: {
                    autoplay: 1,
                    controls: 0,
                    disablekb: 1,
                    fs: 0,
                    modestbranding: 1,
                    playsinline: 1,
                    rel: 0
                },
                events: {
                    onReady(event) {
                        ytReady = true;
                        event.target.setVolume(65);
                        if (pendingVideoId && playing) {
                            event.target.loadVideoById(pendingVideoId);
                            event.target.playVideo();
                        }
                        else if (playing) {
                            event.target.playVideo();
                        }
                        resolve(event.target);
                    },
                    onStateChange(event) {
                        const endedCode = window.YT?.PlayerState?.ENDED ?? 0;
                        if (event.data === endedCode && playing && activeEngine === 'youtube' && tracks.length > 0) {
                            void playAt(currentIndex + 1);
                        }
                    },
                    onError() {
                        if (playing && activeEngine === 'youtube' && tracks.length > 0) {
                            void handleTrackFailure();
                        }
                    }
                }
            });
        });
    }
    async function playAt(index) {
        if (tracks.length === 0) {
            playing = false;
            activeEngine = 'none';
            notifyState();
            callbacks.onError?.('Chưa có bài nhạc nào. Hãy thêm link nhạc trong trang Admin!');
            return false;
        }
        currentIndex = ((index % tracks.length) + tracks.length) % tracks.length;
        const track = tracks[currentIndex];
        const safeSrc = sanitizeUrl(track.url);
        if (safeSrc === '#') {
            return handleTrackFailure();
        }
        const ytId = extractYouTubeVideoId(safeSrc);
        stopCurrentEngine();
        if (ytId) {
            activeEngine = 'youtube';
            playing = true;
            pendingVideoId = ytId;
            notifyState();
            notifyTrack();
            try {
                const player = await ensureYouTubePlayer(ytId);
                if (!playing || activeEngine !== 'youtube')
                    return false;
                pendingVideoId = null;
                player.setVolume(65);
                player.loadVideoById(ytId);
                player.playVideo();
                consecutiveErrors = 0;
                return true;
            }
            catch {
                return handleTrackFailure();
            }
        }
        // Link âm thanh trực tiếp (.mp3, .m4a, .ogg, .wav)
        activeEngine = 'audio';
        if (audio.src !== safeSrc) {
            audio.src = safeSrc;
        }
        audio.volume = 0.65;
        try {
            await audio.play();
            playing = true;
            consecutiveErrors = 0;
            notifyState();
            notifyTrack();
            return true;
        }
        catch {
            return handleTrackFailure();
        }
    }
    async function handleTrackFailure() {
        consecutiveErrors += 1;
        if (consecutiveErrors >= tracks.length) {
            playing = false;
            activeEngine = 'none';
            stopCurrentEngine();
            notifyState();
            callbacks.onError?.('Không thể phát các link nhạc hiện tại. Hãy kiểm tra lại link YouTube (cho phép nhúng) hoặc link .mp3/.m4a.');
            return false;
        }
        return playAt(currentIndex + 1);
    }
    audio.addEventListener('ended', () => {
        if (!playing || activeEngine !== 'audio' || tracks.length === 0)
            return;
        void playAt(currentIndex + 1);
    });
    audio.addEventListener('error', () => {
        if (!playing || activeEngine !== 'audio' || tracks.length === 0)
            return;
        void handleTrackFailure();
    });
    return {
        isPlaying: () => playing,
        getCurrentTrack: () => tracks[currentIndex] || null,
        setPlaylist(nextTracks) {
            tracks = filterValidTracks(nextTracks);
            if (currentIndex >= tracks.length)
                currentIndex = 0;
            if (tracks.some((t) => extractYouTubeVideoId(t.url) !== null)) {
                loadYouTubeIframeApi().catch(() => { });
            }
        },
        async toggle() {
            if (playing) {
                playing = false;
                stopCurrentEngine();
                notifyState();
                return false;
            }
            return playAt(currentIndex);
        },
        async next() {
            if (tracks.length === 0)
                return;
            await playAt(currentIndex + 1);
        },
        stop() {
            playing = false;
            activeEngine = 'none';
            stopCurrentEngine();
            audio.currentTime = 0;
            notifyState();
        }
    };
}
