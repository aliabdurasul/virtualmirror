/**
 * Virtual Mirror — starter project
 *
 * A browser-based webcam mirror with real-time CSS filter effects
 * and a snapshot gallery. Runs entirely client-side.
 */

const video = document.getElementById('mirror-video');
const canvas = document.getElementById('mirror-canvas');
const ctx = canvas.getContext('2d');
const overlay = document.getElementById('stage-overlay');
const statusText = document.getElementById('status-text');

const effectBtns = document.querySelectorAll('.effect-btn');
const btnSnapshot = document.getElementById('btn-snapshot');
const btnFullscreen = document.getElementById('btn-fullscreen');
const gallery = document.getElementById('gallery');
const galleryImages = document.getElementById('gallery-images');
const btnClearGallery = document.getElementById('btn-clear-gallery');

let currentEffect = 'none';
let stream = null;
let animationId = null;
let snapshots = []; // array of data URLs

// Map effect names to CSS filter strings
const FILTERS = {
  none: 'none',
  grayscale: 'grayscale(100%)',
  sepia: 'sepia(100%)',
  invert: 'invert(100%)',
  blur: 'blur(6px)',
  brightness: 'brightness(1.5)',
  contrast: 'contrast(1.5)',
  saturate: 'saturate(2)',
};

/**
 * Request camera access and start the mirror feed.
 */
async function startCamera() {
  try {
    stream = await navigator.mediaDevices.getUserMedia({
      video: { facingMode: 'user', width: 1280, height: 720 },
      audio: false,
    });
    video.srcObject = stream;

    video.onloadedmetadata = () => {
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;
      overlay.classList.add('hidden');
      statusText.textContent = 'Camera ready';
      draw();
    };
  } catch (err) {
    console.error('Camera error:', err);
    statusText.textContent =
      'Unable to access camera. Please allow camera permission and refresh.';
    overlay.classList.remove('hidden');
  }
}

/**
 * Draw each video frame to the canvas with the selected filter applied.
 */
function draw() {
  if (video.readyState === video.HAVE_ENOUGH_DATA) {
    ctx.save();
    // Mirror the canvas horizontally so it looks like a real mirror
    ctx.translate(canvas.width, 0);
    ctx.scale(-1, 1);

    ctx.filter = FILTERS[currentEffect] || 'none';
    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
    ctx.restore();
  }
  animationId = requestAnimationFrame(draw);
}

/**
 * Stop the camera and clean up.
 */
function stopCamera() {
  if (animationId) {
    cancelAnimationFrame(animationId);
    animationId = null;
  }
  if (stream) {
    stream.getTracks().forEach((track) => track.stop());
    stream = null;
  }
  video.srcObject = null;
}

/**
 * Handle effect button clicks.
 */
function setupEffects() {
  effectBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      effectBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      currentEffect = btn.dataset.effect;
    });
  });
}

/**
 * Take a snapshot of the current canvas frame and add it to the gallery.
 */
function takeSnapshot() {
  if (!stream) return;

  const dataUrl = canvas.toDataURL('image/png');
  snapshots.unshift(dataUrl);
  if (snapshots.length > 50) snapshots.pop();

  renderGallery();
  gallery.style.display = 'block';

  // Flash effect on the mirror stage
  const flash = document.createElement('div');
  flash.style.position = 'absolute';
  flash.style.inset = '0';
  flash.style.background = 'rgba(255,255,255,0.35)';
  flash.style.pointerEvents = 'none';
  flash.style.zIndex = '20';
  flash.style.transition = 'opacity 0.2s';
  document.querySelector('.mirror-stage').appendChild(flash);

  setTimeout(() => {
    flash.style.opacity = '0';
    setTimeout(() => flash.remove(), 200);
  }, 200);
}

/**
 * Render the snapshot gallery thumbnails.
 */
function renderGallery() {
  galleryImages.innerHTML = '';
  snapshots.forEach((dataUrl, index) => {
    const img = document.createElement('img');
    img.src = dataUrl;
    img.alt = `Snapshot ${index + 1}`;
    img.title = `Snapshot ${index + 1}`;
    img.style.cursor = 'pointer';
    img.addEventListener('click', () => {
      // Open full-res image in a new tab
      window.open(dataUrl, '_blank');
    });
    galleryImages.appendChild(img);
  });
}

function clearGallery() {
  snapshots = [];
  renderGallery();
}

/**
 * Toggle fullscreen on the mirror stage.
 */
function toggleFullscreen() {
  const stage = document.querySelector('.mirror-stage');
  if (!document.fullscreenElement) {
    stage.requestFullscreen().catch((err) => {
      console.log('Fullscreen error:', err);
    });
  } else {
    document.exitFullscreen();
  }
}

/**
 * Wire up all event listeners.
 */
function setupControls() {
  btnSnapshot.addEventListener('click', takeSnapshot);
  btnFullscreen.addEventListener('click', toggleFullscreen);
  btnClearGallery.addEventListener('click', clearGallery);

  // Handle fullscreen change (exit via Esc)
  document.addEventListener('fullscreenchange', () => {
    if (!document.fullscreenElement) {
      // just exited
    }
  });
}

/**
 * Initialize the app.
 */
function init() {
  setupEffects();
  setupControls();
  startCamera();

  // Clean up on page unload
  window.addEventListener('beforeunload', stopCamera);
}

init();
