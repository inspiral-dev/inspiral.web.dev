// The slideshow pauses its composition timeline on each slide. Mount the
// muted demo when the knowledge slide becomes visible so it plays from frame 1.
function setupKnowledgeDemo(sceneId, suffix = '') {
const demoScene = document.getElementById(sceneId);
const demoMount = document.getElementById('knowledge-video-mount' + suffix);
const replayButton = document.getElementById('knowledge-demo-replay' + suffix);
const questionHold = document.getElementById('knowledge-question-hold' + suffix);
const evidenceHold = document.getElementById('knowledge-evidence-hold' + suffix);
const sourceLink = document.getElementById('knowledge-source-link' + suffix);
const holds = [
  { element: questionHold, start: 1.4, end: 2.5, durationMs: 3000, shown: false },
  { element: evidenceHold, start: 4.5, end: 5.4, durationMs: 3000, shown: false },
  { element: null, start: 7.85, end: 8.2, durationMs: 2000, shown: false },
];
const demoChannel = typeof BroadcastChannel === 'undefined'
  ? null
  : new BroadcastChannel(`inspiral-board-demo-replay-${sceneId}`);
let demoVideo = null;
let holdTimer = null;
let activeHold = null;
let lastVideoTime = 0;
let completedPasses = 0;

function clearActiveHold() {
  if (holdTimer) clearTimeout(holdTimer);
  holdTimer = null;
  if (activeHold?.element) activeHold.element.classList.remove('visible');
  sourceLink.classList.remove('visible');
  activeHold = null;
}

function resetHolds() {
  clearActiveHold();
  holds.forEach(hold => { hold.shown = false; });
  lastVideoTime = 0;
}

function startDemo() {
  if (demoVideo) return;
  completedPasses = 0;
  const video = document.createElement('video');
  video.id = `knowledge-demo-video${suffix}`;
  video.className = 'knowledge-demo';
  video.src = 'assets/inspiral-knowledge-chatgpt-demo-10s.mp4';
  video.poster = 'assets/inspiral-knowledge-chatgpt-demo-poster.jpg';
  video.autoplay = true;
  video.loop = false;
  video.muted = true;
  video.playsInline = true;
  video.preload = 'auto';
  video.setAttribute('aria-label', 'ChatGPT using Inspiral Knowledge to answer with qualified paths and source references');
  video.addEventListener('timeupdate', () => {
    // Show each timed pause once per pass.
    if (video.currentTime + 0.5 < lastVideoTime) {
      holds.forEach(hold => { hold.shown = false; });
    }
    lastVideoTime = video.currentTime;
    if (activeHold) return;
    const hold = holds.find(item => !item.shown && video.currentTime >= item.start && video.currentTime <= item.end);
    if (!hold) return;
    hold.shown = true;
    activeHold = hold;
    video.pause();
    if (hold.element) {
      hold.element.classList.add('visible');
      sourceLink.classList.add('visible');
    }
    holdTimer = setTimeout(() => {
      holdTimer = null;
      if (hold.element) hold.element.classList.remove('visible');
      sourceLink.classList.remove('visible');
      activeHold = null;
      if (video.isConnected && Number.parseFloat(getComputedStyle(demoScene).opacity) > 0.5) {
        video.play().catch(() => {});
      }
    }, hold.durationMs);
  });
  video.addEventListener('pause', () => {
    // The slideshow's audience handoff can pause iframe media after mounting.
    // Resume this silent demo only while its slide is still visible.
    if (video.ended || activeHold) return;
    setTimeout(() => {
      const visible = Number.parseFloat(getComputedStyle(demoScene).opacity) > 0.5;
      if (video.isConnected && visible && video.paused && !video.ended && video.currentTime < video.duration - 0.2) {
        video.play().catch(() => {});
      }
    }, 150);
  });
  video.addEventListener('ended', () => {
    completedPasses += 1;
    if (completedPasses >= 2) return;
    resetHolds();
    if (video.isConnected && Number.parseFloat(getComputedStyle(demoScene).opacity) > 0.5) {
      video.currentTime = 0;
      video.play().catch(() => {});
    }
  });
  demoMount.append(video);
  demoVideo = video;
  video.play().catch(() => {
    // Muted autoplay is normally allowed; replay stays available if blocked.
  });
}

function stopDemo() {
  if (!demoVideo) return;
  resetHolds();
  demoVideo.remove();
  demoVideo = null;
}

function syncDemoVisibility() {
  const visible = Number.parseFloat(getComputedStyle(demoScene).opacity) > 0.5;
  if (visible) startDemo();
  else stopDemo();
}

new MutationObserver(syncDemoVisibility).observe(demoScene, {
  attributes: true,
  attributeFilter: ['style'],
});
function replayDemo(broadcast = true) {
  if (Number.parseFloat(getComputedStyle(demoScene).opacity) <= 0.5) return;
  if (!demoVideo) startDemo();
  if (demoVideo) {
    resetHolds();
    completedPasses = 0;
    demoVideo.currentTime = 0;
    demoVideo.play().catch(() => {});
  }
  if (broadcast && demoChannel) demoChannel.postMessage({ action: 'replay' });
}

replayButton.addEventListener('click', event => {
  event.stopPropagation();
  replayDemo();
});
if (demoChannel) demoChannel.onmessage = event => {
  if (event.data?.action === 'replay') replayDemo(false);
};
syncDemoVisibility();
}

setupKnowledgeDemo('knowledge-discovery-only');

const contentStudioScene = document.getElementById('knowledge-discovery-copy');
const contentStudioMount = document.getElementById('content-studio-demo-mount');
const contentStudioCreateHold = document.getElementById('content-studio-create-hold');
const contentStudioClusterHold = document.getElementById('content-studio-cluster-hold');
const contentStudioReplay = document.getElementById('content-studio-replay');
const contentStudioChannel = typeof BroadcastChannel === 'undefined'
  ? null
  : new BroadcastChannel('inspiral-board-contentstudio-replay');
let contentStudioVideo = null;
let contentStudioClusterTimer = null;
let contentStudioCreateTimer = null;

function resetContentStudioHolds() {
  if (contentStudioClusterTimer) clearTimeout(contentStudioClusterTimer);
  if (contentStudioCreateTimer) clearTimeout(contentStudioCreateTimer);
  contentStudioClusterTimer = null;
  contentStudioCreateTimer = null;
  contentStudioCreateHold.classList.remove('visible');
  contentStudioClusterHold.classList.remove('visible');
}

function startContentStudioDemo() {
  if (contentStudioVideo) return;
  const video = document.createElement('video');
  video.id = 'content-studio-demo';
  video.className = 'content-studio-demo';
  video.src = 'assets/content-studio-demo-v2.mp4';
  video.poster = 'assets/content-studio-demo-poster.jpg';
  video.muted = true;
  video.playsInline = true;
  video.preload = 'auto';
  video.setAttribute('aria-label', 'Content Studio workflow, grounded article, and public publication');
  contentStudioMount.append(video);
  contentStudioVideo = video;
  contentStudioCreateHold.classList.add('visible');
  contentStudioCreateTimer = setTimeout(() => {
    contentStudioCreateTimer = null;
    if (!video.isConnected) return;
    contentStudioCreateHold.classList.remove('visible');
    contentStudioClusterHold.classList.add('visible');
    contentStudioClusterTimer = setTimeout(() => {
      contentStudioClusterTimer = null;
      if (!video.isConnected) return;
      const resume = () => {
        video.addEventListener('seeked', () => {
          if (!video.isConnected) return;
          contentStudioClusterHold.classList.remove('visible');
          video.play().catch(() => {});
        }, { once: true });
        video.currentTime = 0.93;
      };
      if (video.readyState >= 1) resume();
      else video.addEventListener('loadedmetadata', resume, { once: true });
    }, 3000);
  }, 2000);
}

function stopContentStudioDemo() {
  if (!contentStudioVideo) return;
  resetContentStudioHolds();
  contentStudioVideo.remove();
  contentStudioVideo = null;
}

function syncContentStudioDemo() {
  const visible = Number.parseFloat(getComputedStyle(contentStudioScene).opacity) > 0.5;
  if (visible) startContentStudioDemo();
  else stopContentStudioDemo();
}

function replayContentStudioDemo(broadcast = true) {
  if (Number.parseFloat(getComputedStyle(contentStudioScene).opacity) <= 0.5) return;
  stopContentStudioDemo();
  startContentStudioDemo();
  if (broadcast && contentStudioChannel) contentStudioChannel.postMessage({ action: 'replay' });
}

contentStudioReplay.addEventListener('click', event => {
  event.stopPropagation();
  replayContentStudioDemo();
});
if (contentStudioChannel) contentStudioChannel.onmessage = event => {
  if (event.data?.action === 'replay') replayContentStudioDemo(false);
};
new MutationObserver(syncContentStudioDemo).observe(contentStudioScene, {
  attributes: true,
  attributeFilter: ['style'],
});
syncContentStudioDemo();
