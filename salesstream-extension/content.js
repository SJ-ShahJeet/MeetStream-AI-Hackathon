// SalesStream Overlook - Content Script
// Injects a glassmorphism overlay into Google Meet

(function() {
  'use strict';

  // Only run on Google Meet pages
  if (!window.location.hostname.includes('meet.google.com')) {
    return;
  }

  // Wait for the page to fully load
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initOverlay);
  } else {
    initOverlay();
  }

  function initOverlay() {
    // Check if overlay already exists
    if (document.getElementById('salesstream-overlay-container')) {
      return;
    }

    // Create container for Shadow DOM
    const container = document.createElement('div');
    container.id = 'salesstream-overlay-container';
    container.style.cssText = `
      position: fixed;
      top: 20px;
      right: 20px;
      z-index: 9999999;
      pointer-events: none;
    `;

    // Attach Shadow DOM for style isolation
    const shadow = container.attachShadow({ mode: 'open' });

    // Create the overlay
    const overlay = createOverlayElement();
    shadow.appendChild(overlay);

    // Add styles to Shadow DOM
    const style = document.createElement('style');
    style.textContent = getOverlayStyles();
    shadow.appendChild(style);

    // Append to body
    document.body.appendChild(container);

    // Setup drag functionality
    setupDragging(overlay, container);

    // Setup minimize/expand
    setupControls(overlay);

    console.log('✅ SalesStream Overlook initialized');
  }

  function createOverlayElement() {
    const overlay = document.createElement('div');
    overlay.className = 'salesstream-overlay';
    overlay.innerHTML = `
      <div class="overlay-header">
        <div class="header-left">
          <div class="logo">📊</div>
          <h3>SalesStream Overlook</h3>
        </div>
        <div class="header-controls">
          <button class="control-btn minimize-btn" title="Minimize">−</button>
          <button class="control-btn close-btn" title="Close">×</button>
        </div>
      </div>

      <div class="overlay-content">
        <div class="insight-section">
          <div class="section-header">
            <span class="section-icon">💡</span>
            <span class="section-title">Real-time Insights</span>
          </div>
          <div class="section-content">
            <p class="placeholder-text">Listening for conversation context...</p>
          </div>
        </div>

        <div class="insight-section">
          <div class="section-header">
            <span class="section-icon">💬</span>
            <span class="section-title">Suggested Responses</span>
          </div>
          <div class="section-content suggestions-list">
            <div class="suggestion-item">
              <span class="bullet">•</span>
              <span>"Tell me more about your current solution..."</span>
            </div>
            <div class="suggestion-item">
              <span class="bullet">•</span>
              <span>"Have you considered the ROI impact?"</span>
            </div>
            <div class="suggestion-item">
              <span class="bullet">•</span>
              <span>"Let me show you a relevant case study..."</span>
            </div>
          </div>
        </div>

        <div class="insight-section">
          <div class="section-header">
            <span class="section-icon">🎯</span>
            <span class="section-title">Next Steps</span>
          </div>
          <div class="section-content">
            <p class="placeholder-text">AI will suggest action items here...</p>
          </div>
        </div>

        <div class="status-bar">
          <span class="status-indicator">🟢</span>
          <span class="status-text">Connected</span>
        </div>
      </div>
    `;

    return overlay;
  }

  function getOverlayStyles() {
    return `
      * {
        margin: 0;
        padding: 0;
        box-sizing: border-box;
      }

      .salesstream-overlay {
        width: 380px;
        max-height: 85vh;
        background: rgba(255, 255, 255, 0.12);
        backdrop-filter: blur(20px) saturate(180%);
        -webkit-backdrop-filter: blur(20px) saturate(180%);
        border-radius: 16px;
        border: 1px solid rgba(255, 255, 255, 0.25);
        box-shadow: 0 8px 32px rgba(0, 0, 0, 0.25);
        overflow: hidden;
        pointer-events: all;
        font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
        transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
      }

      .salesstream-overlay.minimized {
        max-height: 60px;
      }

      .salesstream-overlay.minimized .overlay-content {
        display: none;
      }

      .overlay-header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: 12px 16px;
        background: rgba(255, 255, 255, 0.08);
        border-bottom: 1px solid rgba(255, 255, 255, 0.15);
        cursor: move;
        user-select: none;
      }

      .header-left {
        display: flex;
        align-items: center;
        gap: 10px;
      }

      .logo {
        font-size: 20px;
      }

      h3 {
        font-size: 15px;
        font-weight: 600;
        color: #ffffff;
        margin: 0;
        text-shadow: 0 2px 4px rgba(0, 0, 0, 0.3);
      }

      .header-controls {
        display: flex;
        gap: 6px;
      }

      .control-btn {
        width: 28px;
        height: 28px;
        border-radius: 6px;
        border: 1px solid rgba(255, 255, 255, 0.2);
        background: rgba(255, 255, 255, 0.1);
        color: #ffffff;
        font-size: 18px;
        cursor: pointer;
        display: flex;
        align-items: center;
        justify-content: center;
        transition: all 0.2s;
        padding: 0;
      }

      .control-btn:hover {
        background: rgba(255, 255, 255, 0.2);
        transform: scale(1.05);
      }

      .overlay-content {
        padding: 16px;
        overflow-y: auto;
        max-height: calc(85vh - 60px);
      }

      .overlay-content::-webkit-scrollbar {
        width: 6px;
      }

      .overlay-content::-webkit-scrollbar-track {
        background: rgba(255, 255, 255, 0.05);
        border-radius: 3px;
      }

      .overlay-content::-webkit-scrollbar-thumb {
        background: rgba(255, 255, 255, 0.2);
        border-radius: 3px;
      }

      .insight-section {
        margin-bottom: 16px;
        padding: 12px;
        background: rgba(255, 255, 255, 0.08);
        border-radius: 12px;
        border: 1px solid rgba(255, 255, 255, 0.1);
      }

      .section-header {
        display: flex;
        align-items: center;
        gap: 8px;
        margin-bottom: 10px;
      }

      .section-icon {
        font-size: 18px;
      }

      .section-title {
        font-size: 13px;
        font-weight: 600;
        color: #ffffff;
        text-shadow: 0 1px 2px rgba(0, 0, 0, 0.3);
      }

      .section-content {
        color: rgba(255, 255, 255, 0.9);
        font-size: 13px;
        line-height: 1.6;
      }

      .placeholder-text {
        color: rgba(255, 255, 255, 0.6);
        font-style: italic;
        font-size: 12px;
      }

      .suggestions-list {
        display: flex;
        flex-direction: column;
        gap: 8px;
      }

      .suggestion-item {
        display: flex;
        gap: 8px;
        padding: 8px;
        background: rgba(255, 255, 255, 0.05);
        border-radius: 8px;
        cursor: pointer;
        transition: all 0.2s;
      }

      .suggestion-item:hover {
        background: rgba(255, 255, 255, 0.12);
        transform: translateX(2px);
      }

      .bullet {
        color: rgba(255, 255, 255, 0.5);
        font-weight: bold;
      }

      .status-bar {
        display: flex;
        align-items: center;
        gap: 6px;
        margin-top: 12px;
        padding: 8px 12px;
        background: rgba(255, 255, 255, 0.05);
        border-radius: 8px;
        font-size: 12px;
      }

      .status-indicator {
        font-size: 10px;
        animation: pulse 2s infinite;
      }

      .status-text {
        color: rgba(255, 255, 255, 0.8);
        font-weight: 500;
      }

      @keyframes pulse {
        0%, 100% { opacity: 1; }
        50% { opacity: 0.5; }
      }
    `;
  }

  function setupDragging(overlay, container) {
    const header = overlay.querySelector('.overlay-header');
    let isDragging = false;
    let currentX;
    let currentY;
    let initialX;
    let initialY;

    header.addEventListener('mousedown', dragStart);
    document.addEventListener('mousemove', drag);
    document.addEventListener('mouseup', dragEnd);

    function dragStart(e) {
      if (e.target.classList.contains('control-btn')) {
        return; // Don't drag when clicking controls
      }

      initialX = e.clientX - container.offsetLeft;
      initialY = e.clientY - container.offsetTop;
      isDragging = true;
      overlay.style.cursor = 'grabbing';
    }

    function drag(e) {
      if (!isDragging) return;

      e.preventDefault();
      currentX = e.clientX - initialX;
      currentY = e.clientY - initialY;

      // Keep within viewport bounds
      const maxX = window.innerWidth - overlay.offsetWidth;
      const maxY = window.innerHeight - overlay.offsetHeight;

      currentX = Math.max(0, Math.min(currentX, maxX));
      currentY = Math.max(0, Math.min(currentY, maxY));

      container.style.left = currentX + 'px';
      container.style.top = currentY + 'px';
      container.style.right = 'auto';
    }

    function dragEnd() {
      isDragging = false;
      header.style.cursor = 'move';
    }
  }

  function setupControls(overlay) {
    const minimizeBtn = overlay.querySelector('.minimize-btn');
    const closeBtn = overlay.querySelector('.close-btn');

    minimizeBtn.addEventListener('click', () => {
      overlay.classList.toggle('minimized');
      minimizeBtn.textContent = overlay.classList.contains('minimized') ? '+' : '−';
    });

    closeBtn.addEventListener('click', () => {
      const container = document.getElementById('salesstream-overlay-container');
      if (container) {
        container.style.opacity = '0';
        setTimeout(() => container.remove(), 300);
      }
    });
  }
})();
