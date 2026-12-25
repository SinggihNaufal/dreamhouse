import { ArrayBufferTarget, Muxer } from 'mp4-muxer';
import { sampleTourFrame, TOUR_DURATION, type SampledTourFrame } from '../data/tourScript';

export interface ExportTourOptions {
  webglCanvas: HTMLCanvasElement;
  speed: number;
  signal: AbortSignal;
  applyFrame: (frame: SampledTourFrame) => void;
  onProgress: (percent: number, label: string) => void;
}

export interface ExportTourResult {
  filename: string;
  codecLabel: string;
}

const WIDTH = 1280;
const HEIGHT = 720;
const FPS = 30;

function formatTimeWib(hour: number): string {
  const h = Math.floor(hour);
  const m = Math.round((hour - h) * 60);
  const clampedH = m === 60 ? h + 1 : h;
  const clampedM = m === 60 ? 0 : m;
  return `${String(clampedH % 24).padStart(2, '0')}:${String(clampedM).padStart(2, '0')} WIB`;
}

function getLightPhase(hour: number, blueprintOpacity: number, solidReveal: number): string {
  if (solidReveal > 0.01 && solidReveal < 0.99) return 'Transformasi Blueprint';
  if (blueprintOpacity > 0.5) return 'Blueprint CAD 3D';
  if (hour >= 18.25 || hour <= 5.75) return 'Malam • Lampu Interior';
  if (hour >= 16.5) return 'Senja • Golden Hour';
  if (hour < 8.5) return 'Cahaya Pagi Hangat';
  return 'Cahaya Siang Optimal';
}

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function drawCompositeFrame(
  ctx: CanvasRenderingContext2D,
  source: HTMLCanvasElement,
  frame: SampledTourFrame
) {
  ctx.fillStyle = '#07101f';
  ctx.fillRect(0, 0, WIDTH, HEIGHT);

  // Aspect-correct cover draw of the WebGL canvas
  const sw = source.width || WIDTH;
  const sh = source.height || HEIGHT;
  const srcRatio = sw / sh;
  const dstRatio = WIDTH / HEIGHT;
  let dw = WIDTH;
  let dh = HEIGHT;
  let dx = 0;
  let dy = 0;
  if (srcRatio > dstRatio) {
    dw = HEIGHT * srcRatio;
    dx = (WIDTH - dw) / 2;
  } else {
    dh = WIDTH / srcRatio;
    dy = (HEIGHT - dh) / 2;
  }
  ctx.drawImage(source, dx, dy, dw, dh);

  // Smooth dip-to-black transition overlay for indoor -> outdoor jump
  if (frame.fadeBlack > 0.005) {
    ctx.fillStyle = `rgba(0, 0, 0, ${Math.min(1, Math.max(0, frame.fadeBlack))})`;
    ctx.fillRect(0, 0, WIDTH, HEIGHT);
  }

  // Top-left studio badge
  ctx.save();
  drawRoundedRect(ctx, 28, 24, 308, 42, 12);
  ctx.fillStyle = 'rgba(15, 23, 42, 0.78)';
  ctx.fill();
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.16)';
  ctx.lineWidth = 1;
  ctx.stroke();

  ctx.fillStyle = '#f59e0b';
  ctx.beginPath();
  ctx.arc(50, 45, 5, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#f8fafc';
  ctx.font = '600 13px Inter, system-ui, sans-serif';
  ctx.fillText('STUDIO 3D • RUMAH TROPIS 8×16m', 66, 50);

  // Top-right time pill
  const timeStr = formatTimeWib(frame.hour);
  const phaseStr = getLightPhase(frame.hour, frame.blueprintOpacity, frame.solidReveal);
  drawRoundedRect(ctx, WIDTH - 232, 24, 204, 52, 12);
  ctx.fillStyle = 'rgba(15, 23, 42, 0.78)';
  ctx.fill();
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.16)';
  ctx.stroke();

  ctx.fillStyle = '#ffffff';
  ctx.font = '700 15px Inter, system-ui, sans-serif';
  ctx.textAlign = 'right';
  ctx.fillText(timeStr, WIDTH - 44, 47);
  ctx.fillStyle = '#cbd5e1';
  ctx.font = '400 11px Inter, system-ui, sans-serif';
  ctx.fillText(phaseStr, WIDTH - 44, 65);
  ctx.textAlign = 'left';

  // Bottom-left cinematic lower-third (room name + area + subtitle)
  const cardX = 28;
  const cardY = HEIGHT - 128;
  const cardW = 580;
  const cardH = 92;
  drawRoundedRect(ctx, cardX, cardY, cardW, cardH, 14);
  ctx.fillStyle = 'rgba(15, 23, 42, 0.82)';
  ctx.fill();
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.15)';
  ctx.stroke();

  // Amber left accent bar
  ctx.fillStyle = '#f59e0b';
  drawRoundedRect(ctx, cardX, cardY, 6, cardH, 3);
  ctx.fill();

  // Badge text
  const badgeText = frame.chapter.area
    ? `${frame.chapter.badge.toUpperCase()}  •  ${frame.chapter.area}`
    : frame.chapter.badge.toUpperCase();
  ctx.fillStyle = '#fbbf24';
  ctx.font = '700 11px Inter, system-ui, sans-serif';
  ctx.fillText(badgeText, cardX + 22, cardY + 26);

  // Room title
  ctx.fillStyle = '#ffffff';
  ctx.font = '700 22px Inter, system-ui, sans-serif';
  ctx.fillText(frame.chapter.title, cardX + 22, cardY + 55);

  // Subtitle (clipped cleanly if too long)
  ctx.fillStyle = '#cbd5e1';
  ctx.font = '400 12.5px Inter, system-ui, sans-serif';
  ctx.fillText(frame.chapter.subtitle, cardX + 22, cardY + 76, cardW - 38);

  // Thin progress bar along bottom edge
  const progress = Math.max(0, Math.min(1, frame.time / TOUR_DURATION));
  ctx.fillStyle = 'rgba(255, 255, 255, 0.16)';
  ctx.fillRect(0, HEIGHT - 6, WIDTH, 6);
  ctx.fillStyle = '#f59e0b';
  ctx.fillRect(0, HEIGHT - 6, WIDTH * progress, 6);

  ctx.restore();
}

function waitFrames(count: number): Promise<void> {
  return new Promise((resolve) => {
    let left = count;
    const step = () => {
      left -= 1;
      if (left <= 0) resolve();
      else requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  });
}

function triggerDownload(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 4000);
}

async function pickSupportedH264Codec(): Promise<string | null> {
  if (typeof VideoEncoder === 'undefined' || typeof VideoEncoder.isConfigSupported !== 'function') {
    return null;
  }
  const candidates = ['avc1.640028', 'avc1.4d0028', 'avc1.420028', 'avc1.42E01E'];
  for (const codec of candidates) {
    try {
      const res = await VideoEncoder.isConfigSupported({
        codec,
        width: WIDTH,
        height: HEIGHT,
        bitrate: 5_000_000,
        framerate: FPS,
      });
      if (res.supported) return codec;
    } catch {
      // try next profile
    }
  }
  return null;
}

export async function exportTourToMp4(options: ExportTourOptions): Promise<ExportTourResult> {
  const { webglCanvas, speed, signal, applyFrame, onProgress } = options;
  const effectiveSpeed = Math.max(0.25, Math.min(2, speed || 1));
  const totalOutputSeconds = TOUR_DURATION / effectiveSpeed;
  const totalFrames = Math.max(30, Math.round(totalOutputSeconds * FPS));

  const compCanvas = document.createElement('canvas');
  compCanvas.width = WIDTH;
  compCanvas.height = HEIGHT;
  const ctx = compCanvas.getContext('2d');
  if (!ctx) {
    throw new Error('Tidak dapat membuat canvas komposit untuk ekspor video.');
  }

  const h264Codec = await pickSupportedH264Codec();

  // PRIMARY: WebCodecs VideoEncoder + mp4-muxer (crisp real HD H.264 .mp4!)
  if (h264Codec) {
    const target = new ArrayBufferTarget();
    const muxer = new Muxer({
      target,
      video: {
        codec: 'avc',
        width: WIDTH,
        height: HEIGHT,
      },
      fastStart: 'in-memory',
    });

    const encoder = new VideoEncoder({
      output: (chunk, meta) => muxer.addVideoChunk(chunk, meta),
      error: (err) => {
        console.error('VideoEncoder error:', err);
      },
    });

    encoder.configure({
      codec: h264Codec,
      width: WIDTH,
      height: HEIGHT,
      bitrate: 5_000_000,
      framerate: FPS,
    });

    let lastView = '';
    let lastSweep = false;

    try {
      for (let i = 0; i < totalFrames; i++) {
        if (signal.aborted) {
          throw new DOMException('Ekspor dibatalkan.', 'AbortError');
        }
        const tourTime = (i / (totalFrames - 1)) * TOUR_DURATION;
        const frame = sampleTourFrame(tourTime);
        applyFrame(frame);

        // Give React + R3F 2 frames when switching viewMode or entering/exiting blueprint reveal
        const sweeping = frame.solidReveal > 0.005 && frame.solidReveal < 0.995;
        const switched = frame.viewMode !== lastView || sweeping !== lastSweep;
        lastView = frame.viewMode;
        lastSweep = sweeping;
        await waitFrames(switched ? 2 : 1);

        drawCompositeFrame(ctx, webglCanvas, frame);

        const timestampUs = Math.round((i * 1_000_000) / FPS);
        const videoFrame = new VideoFrame(compCanvas, { timestamp: timestampUs });
        encoder.encode(videoFrame, { keyFrame: i % 60 === 0 });
        videoFrame.close();

        // Keep UI responsive & report progress
        onProgress(((i + 1) / totalFrames) * 96, 'Merender MP4...');
      }

      onProgress(98, 'Menyusun file MP4...');
      await encoder.flush();
      muxer.finalize();
      encoder.close();

      const blob = new Blob([target.buffer], { type: 'video/mp4' });
      const filename = 'rumah-tropis-3d-room-tour.mp4';
      triggerDownload(blob, filename);
      onProgress(100, 'Selesai');
      return { filename, codecLabel: `H.264 MP4 (${h264Codec})` };
    } catch (err) {
      try {
        if (encoder.state !== 'closed') encoder.close();
      } catch {
        // ignore close error
      }
      throw err;
    }
  }

  // FALLBACK: MediaRecorder (if WebCodecs H.264 is unavailable in browser)
  const mimeCandidates = [
    { mime: 'video/mp4;codecs=avc1.42E01E', ext: 'mp4' },
    { mime: 'video/mp4', ext: 'mp4' },
    { mime: 'video/webm;codecs=vp9', ext: 'webm' },
    { mime: 'video/webm', ext: 'webm' },
  ];
  const chosen = mimeCandidates.find((c) => MediaRecorder.isTypeSupported(c.mime));
  if (!chosen) {
    throw new Error('Browser ini belum mendukung perekaman MP4/WebM.');
  }

  const stream = compCanvas.captureStream(FPS);
  const recorder = new MediaRecorder(stream, {
    mimeType: chosen.mime,
    videoBitsPerSecond: 4_500_000,
  });
  const chunks: Blob[] = [];
  recorder.ondataavailable = (ev) => {
    if (ev.data.size > 0) chunks.push(ev.data);
  };

  const stopPromise = new Promise<void>((resolve) => {
    recorder.onstop = () => resolve();
  });

  recorder.start();
  let lastView = '';
  let lastSweep = false;

  for (let i = 0; i < totalFrames; i++) {
    if (signal.aborted) {
      recorder.stop();
      throw new DOMException('Ekspor dibatalkan.', 'AbortError');
    }
    const tourTime = (i / (totalFrames - 1)) * TOUR_DURATION;
    const frame = sampleTourFrame(tourTime);
    applyFrame(frame);

    const sweeping = frame.solidReveal > 0.005 && frame.solidReveal < 0.995;
    const switched = frame.viewMode !== lastView || sweeping !== lastSweep;
    lastView = frame.viewMode;
    lastSweep = sweeping;
    await waitFrames(switched ? 2 : 1);

    drawCompositeFrame(ctx, webglCanvas, frame);
    onProgress(((i + 1) / totalFrames) * 96, `Merekam ${chosen.ext.toUpperCase()}...`);
  }

  recorder.stop();
  await stopPromise;
  stream.getTracks().forEach((t) => t.stop());

  const blob = new Blob(chunks, { type: chosen.mime });
  const filename = `rumah-tropis-3d-room-tour.${chosen.ext}`;
  triggerDownload(blob, filename);
  onProgress(100, 'Selesai');
  return { filename, codecLabel: chosen.mime };
}
