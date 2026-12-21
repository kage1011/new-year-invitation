/**
 * audio-player.ts — Trình phát nhạc nền lễ hội an toàn bằng Web Audio API
 */
export function createAudioPlayer() {
    let ctx = null;
    let masterGain = null;
    let timerId = null;
    let playing = false;
    let stepIndex = 0;
    const melody = [
        523.25, 587.33, 659.25, 783.99,
        659.25, 587.33, 523.25, 392.0,
        440.0, 523.25, 587.33, 659.25,
        587.33, 523.25, 440.0, 392.0
    ];
    const bass = [261.63, 261.63, 293.66, 329.63, 220.0, 220.0, 196.0, 196.0];
    function playNote(freq, startTime, duration, volume, type = 'triangle') {
        if (!ctx || !masterGain)
            return;
        const osc = ctx.createOscillator();
        const env = ctx.createGain();
        osc.type = type;
        osc.frequency.setValueAtTime(freq, startTime);
        env.gain.setValueAtTime(0.0001, startTime);
        env.gain.exponentialRampToValueAtTime(volume, startTime + 0.04);
        env.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);
        osc.connect(env);
        env.connect(masterGain);
        osc.start(startTime);
        osc.stop(startTime + duration + 0.05);
    }
    function scheduleStep() {
        if (!playing || !ctx)
            return;
        const now = ctx.currentTime;
        const leadFreq = melody[stepIndex % melody.length];
        playNote(leadFreq, now, 0.42, 0.14, 'sine');
        if (stepIndex % 2 === 0)
            playNote(leadFreq * 2, now, 0.25, 0.035, 'triangle');
        if (stepIndex % 4 === 0)
            playNote(bass[Math.floor(stepIndex / 4) % bass.length], now, 1.4, 0.08, 'triangle');
        stepIndex += 1;
    }
    function ensureContext() {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (!AudioCtx)
            return false;
        if (!ctx) {
            ctx = new AudioCtx();
            masterGain = ctx.createGain();
            masterGain.gain.setValueAtTime(0.28, ctx.currentTime);
            masterGain.connect(ctx.destination);
        }
        if (ctx.state === 'suspended') {
            ctx.resume().catch(() => { });
        }
        return true;
    }
    return {
        isPlaying: () => playing,
        toggle() {
            if (playing) {
                playing = false;
                if (timerId !== null) {
                    clearInterval(timerId);
                    timerId = null;
                }
                return false;
            }
            if (!ensureContext())
                return false;
            playing = true;
            scheduleStep();
            timerId = window.setInterval(scheduleStep, 520);
            return true;
        },
        stop() {
            playing = false;
            if (timerId !== null) {
                clearInterval(timerId);
                timerId = null;
            }
        }
    };
}
