<<<<<<< HEAD
// ============================================================
// RapidAid - Main Application Logic
// ============================================================

(function () {
  'use strict';

  // ── State ──
  let currentLanguage = localStorage.getItem('rapidaid-lang') || 'en';
  let currentEmergency = null;
  let selectedAnswers = {};
  let speechSynth = window.speechSynthesis;
  let isSpeaking = false;
  let recognition = null;

  // ── DOM References ──
  const $ = (sel) => document.querySelector(sel);
  const $$ = (sel) => document.querySelectorAll(sel);

  const homePage = $('#homePage');
  const questionsPage = $('#questionsPage');
  const treatmentPage = $('#treatmentPage');

  const searchInput = $('#searchInput');
  const searchResults = $('#searchResults');
  const voiceBtn = $('#voiceBtn');
  const emergencyGrid = $('#emergencyGrid');

  const callAmbulanceBtn = $('#callAmbulanceBtn');
  const shareLocationBtn = $('#shareLocationBtn');
  const ambulanceModal = $('#ambulanceModal');
  const locationModal = $('#locationModal');

  const languageSelect = $('#languageSelect');
  const onlineStatus = $('#onlineStatus');

  // ── Initialize ──
  function init() {
    renderEmergencyGrid();
    setupSearch();
    setupVoiceInput();
    setupEventListeners();
    setupLanguage();
    setupOnlineStatus();
    registerServiceWorker();
  }

  // ── Render Emergency Grid ──
  function renderEmergencyGrid() {
    emergencyGrid.innerHTML = '';
    const entries = Object.values(firstAidDatabase);
    entries.forEach(entry => {
      const card = document.createElement('div');
      card.className = 'emergency-card';
      card.setAttribute('role', 'button');
      card.setAttribute('tabindex', '0');
      card.setAttribute('aria-label', entry.title);
      card.innerHTML = `
        <span class="card-icon">${entry.icon}</span>
        <div class="card-title">${entry.title}</div>
        <span class="card-category ${entry.category}">${entry.category}</span>
      `;
      card.addEventListener('click', () => openEmergency(entry.id));
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openEmergency(entry.id);
        }
      });
      emergencyGrid.appendChild(card);
    });
  }

  // ── Search Functionality ──
  function setupSearch() {
    let debounceTimer;

    searchInput.addEventListener('input', () => {
      clearTimeout(debounceTimer);
      debounceTimer = setTimeout(() => {
        const query = searchInput.value.trim().toLowerCase();
        if (query.length < 2) {
          searchResults.classList.remove('active');
          searchResults.innerHTML = '';
          return;
        }
        performSearch(query);
      }, 200);
    });

    searchInput.addEventListener('focus', () => {
      if (searchInput.value.trim().length >= 2) {
        searchResults.classList.add('active');
      }
    });

    document.addEventListener('click', (e) => {
      if (!e.target.closest('.search-section')) {
        searchResults.classList.remove('active');
      }
    });
  }

  function performSearch(query) {
    const results = [];
    const entries = Object.values(firstAidDatabase);

    entries.forEach(entry => {
      let score = 0;

      // Check title
      if (entry.title.toLowerCase().includes(query)) score += 10;

      // Check keywords
      entry.keywords.forEach(kw => {
        if (kw.includes(query)) score += 5;
        if (query.includes(kw)) score += 3;
      });

      // Fuzzy match — check if any word from query matches any keyword
      const queryWords = query.split(/\s+/);
      queryWords.forEach(word => {
        if (word.length < 2) return;
        entry.keywords.forEach(kw => {
          if (kw.includes(word) || word.includes(kw)) score += 2;
        });
        if (entry.title.toLowerCase().includes(word)) score += 3;
      });

      if (score > 0) {
        results.push({ entry, score });
      }
    });

    results.sort((a, b) => b.score - a.score);

    if (results.length === 0) {
      searchResults.innerHTML = `
        <div class="search-result-item" style="justify-content: center; color: var(--text-light);">
          No matching conditions found. Try different keywords.
        </div>
      `;
    } else {
      searchResults.innerHTML = results.slice(0, 8).map(r => `
        <div class="search-result-item" data-id="${r.entry.id}">
          <div class="search-result-icon">${r.entry.icon}</div>
          <div class="search-result-info">
            <h4>${r.entry.title}</h4>
            <p>${r.entry.category === 'emergency' ? '🔴 Emergency' : '🔵 Injury'} — Tap for first aid steps</p>
          </div>
        </div>
      `).join('');
    }

    searchResults.classList.add('active');

    // Attach click handlers to results
    searchResults.querySelectorAll('.search-result-item[data-id]').forEach(item => {
      item.addEventListener('click', () => {
        openEmergency(item.dataset.id);
        searchResults.classList.remove('active');
        searchInput.value = '';
      });
    });
  }

  // ── Voice Input (Speech-to-Text) ──
  function setupVoiceInput() {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      voiceBtn.title = 'Voice input not supported in this browser';
      voiceBtn.style.opacity = '0.5';
      return;
    }

    recognition = new SpeechRecognition();
    recognition.continuous = false;
    recognition.interimResults = false;

    recognition.onstart = () => {
      voiceBtn.classList.add('listening');
      $('#voiceIndicator').classList.add('active');
    };

    recognition.onresult = (event) => {
      const transcript = event.results[0][0].transcript;
      searchInput.value = transcript;
      searchInput.dispatchEvent(new Event('input'));
    };

    recognition.onend = () => {
      voiceBtn.classList.remove('listening');
      $('#voiceIndicator').classList.remove('active');
    };

    recognition.onerror = (event) => {
      console.log('Voice error:', event.error);
      voiceBtn.classList.remove('listening');
      $('#voiceIndicator').classList.remove('active');
    };

    voiceBtn.addEventListener('click', () => {
      if (voiceBtn.classList.contains('listening')) {
        recognition.stop();
      } else {
        recognition.lang = getVoiceLang();
        recognition.start();
      }
    });

    $('#stopVoiceBtn').addEventListener('click', () => {
      recognition.stop();
    });
  }

  function getVoiceLang() {
    const langMap = {
      'en': 'en-US',
      'es': 'es-ES',
      'fr': 'fr-FR',
      'hi': 'hi-IN',
      'ta': 'ta-IN'
    };
    return langMap[currentLanguage] || 'en-US';
  }

  // ── Text-to-Speech (Voice Instructions) ──
  function speakText(text) {
    if (!speechSynth) return;
    speechSynth.cancel();

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = getVoiceLang();
    utterance.rate = 0.9;
    utterance.pitch = 1;

    utterance.onend = () => {
      isSpeaking = false;
      updateSpeakButtons();
    };

    isSpeaking = true;
    updateSpeakButtons();
    speechSynth.speak(utterance);
  }

  function speakAllSteps(steps) {
    if (!speechSynth) return;
    speechSynth.cancel();

    const t = translations[currentLanguage] || translations.en;
    let fullText = '';
    steps.forEach((step, i) => {
      fullText += `${t.step} ${i + 1}. ${step.text}. ${step.detail}. `;
    });

    speakText(fullText);
  }

  function stopSpeaking() {
    if (speechSynth) {
      speechSynth.cancel();
      isSpeaking = false;
      updateSpeakButtons();
    }
  }

  function updateSpeakButtons() {
    const t = translations[currentLanguage] || translations.en;
    $$('.speak-btn').forEach(btn => {
      if (isSpeaking) {
        btn.textContent = `🔇 ${t.stopSpeaking}`;
        btn.classList.add('speaking');
      } else {
        btn.textContent = `🔊 ${t.speakInstructions}`;
        btn.classList.remove('speaking');
      }
    });
  }

  // ── Open Emergency → Show Questions ──
  function openEmergency(id) {
    currentEmergency = firstAidDatabase[id];
    if (!currentEmergency) return;

    selectedAnswers = {};
    showPage('questionsPage');

    // Render header
    const header = $('#emergencyHeader');
    header.innerHTML = `
      <span class="detail-icon">${currentEmergency.icon}</span>
      <h2>${currentEmergency.title}</h2>
    `;

    // Render questions
    const questionsList = $('#questionsList');
    questionsList.innerHTML = '';

    if (currentEmergency.followUpQuestions && currentEmergency.followUpQuestions.length > 0) {
      currentEmergency.followUpQuestions.forEach(q => {
        const group = document.createElement('div');
        group.className = 'question-group';
        group.innerHTML = `
          <label class="question-label">${q.question}</label>
          <div class="options-grid">
            ${q.options.map((opt, i) => `
              <button class="option-btn" data-question="${q.id}" data-answer="${i}">
                <span class="option-radio"></span>
                <span>${opt}</span>
              </button>
            `).join('')}
          </div>
        `;
        questionsList.appendChild(group);
      });

      // Option selection handlers
      questionsList.querySelectorAll('.option-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          const qId = btn.dataset.question;
          // Deselect siblings
          questionsList.querySelectorAll(`.option-btn[data-question="${qId}"]`).forEach(b => b.classList.remove('selected'));
          btn.classList.add('selected');
          selectedAnswers[qId] = parseInt(btn.dataset.answer);
        });
      });
    } else {
      questionsList.innerHTML = '<p style="color: var(--text-light); margin-bottom: 1rem;">Click below for immediate first aid instructions.</p>';
    }

    // Enable get instructions btn
    $('#getInstructionsBtn').onclick = () => showTreatment();
  }

  // ── Show Treatment ──
  function showTreatment() {
    if (!currentEmergency) return;

    // Determine which treatment variant to show
    let treatment = currentEmergency.treatments.default;

    // Smart variant selection based on answers
    if (currentEmergency.id === 'bleeding') {
      if (selectedAnswers.severity === 2) treatment = currentEmergency.treatments.severe || treatment;
      if (selectedAnswers.location === 4) treatment = currentEmergency.treatments.nosebleed || treatment;
    } else if (currentEmergency.id === 'burns') {
      if (selectedAnswers.type === 2) treatment = currentEmergency.treatments.chemical || treatment;
      if (selectedAnswers.type === 3) treatment = currentEmergency.treatments.electrical || treatment;
    } else if (currentEmergency.id === 'choking') {
      if (selectedAnswers.age === 2) treatment = currentEmergency.treatments.infant || treatment;
    }

    showPage('treatmentPage');
    const t = translations[currentLanguage] || translations.en;

    const container = $('#treatmentContainer');
    container.innerHTML = `
      <div class="treatment-warning">
        <span class="warning-icon">⚠️</span>
        <span class="warning-text">${treatment.warning}</span>
      </div>

      <h2 class="treatment-title">
        ${currentEmergency.icon} ${treatment.title}
      </h2>

      <div class="voice-control">
        <button class="voice-control-btn speak-btn" id="speakAllBtn">
          🔊 ${t.speakInstructions}
        </button>
      </div>

      <div class="steps-list">
        ${treatment.steps.map((step, i) => `
          <div class="step-item" data-step="${i}">
            <div class="step-number-line">
              <div class="step-number">${i + 1}</div>
              <div class="step-line"></div>
            </div>
            <div class="step-content">
              <div class="step-text">${step.text}</div>
              <div class="step-detail">${step.detail}</div>
            </div>
          </div>
        `).join('')}
      </div>

      <div class="emergency-actions" style="margin-top: 2rem;">
        <button class="action-btn ambulance-btn" onclick="document.getElementById('ambulanceModal').classList.add('active')">
          <span class="action-icon">🚑</span>
          <span class="action-text">${t.callAmbulance}</span>
        </button>
        <button class="action-btn location-btn" onclick="shareLocation()">
          <span class="action-icon">📍</span>
          <span class="action-text">${t.shareLocation}</span>
        </button>
      </div>
    `;

    // Speak button handler
    $('#speakAllBtn').addEventListener('click', () => {
      if (isSpeaking) {
        stopSpeaking();
      } else {
        speakAllSteps(treatment.steps);
      }
    });

    // Animate steps appearing
    const stepItems = container.querySelectorAll('.step-item');
    stepItems.forEach((item, i) => {
      item.style.opacity = '0';
      item.style.transform = 'translateY(10px)';
      setTimeout(() => {
        item.style.transition = 'all 0.3s ease';
        item.style.opacity = '1';
        item.style.transform = 'translateY(0)';
      }, i * 100);
    });

    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // ── Page Navigation ──
  function showPage(pageId) {
    $$('.page').forEach(p => p.classList.remove('active'));
    document.getElementById(pageId).classList.add('active');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // ── Location Sharing ──
  window.shareLocation = function () {
    const locationInfo = $('#locationInfo');
    locationInfo.innerHTML = '<p>📡 Getting your location...</p>';
    locationModal.classList.add('active');

    if (!navigator.geolocation) {
      locationInfo.innerHTML = '<p style="color: var(--primary);">Geolocation is not supported by your browser.</p>';
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const lat = position.coords.latitude.toFixed(6);
        const lng = position.coords.longitude.toFixed(6);
        const accuracy = Math.round(position.coords.accuracy);

        locationInfo.innerHTML = `
          <p>📍 Your coordinates:</p>
          <p class="coords">${lat}, ${lng}</p>
          <p class="address">Accuracy: ~${accuracy} meters</p>
          <p style="margin-top: 0.5rem; font-size: 0.8rem; color: var(--text-light);">
            Share these coordinates with emergency services
          </p>
        `;

        $('#copyLocationBtn').onclick = () => {
          navigator.clipboard.writeText(`${lat}, ${lng}`).then(() => {
            $('#copyLocationBtn').textContent = '✅ Copied!';
            setTimeout(() => { $('#copyLocationBtn').textContent = '📋 Copy Coordinates'; }, 2000);
          });
        };

        $('#openMapsBtn').onclick = () => {
          window.open(`https://www.google.com/maps?q=${lat},${lng}`, '_blank');
        };
      },
      (error) => {
        locationInfo.innerHTML = `<p style="color: var(--primary);">Unable to get location: ${error.message}</p>`;
      },
      { enableHighAccuracy: true, timeout: 10000 }
    );
  };

  // ── Event Listeners ──
  function setupEventListeners() {
    // Back buttons
    $('#backToHome').addEventListener('click', () => {
      stopSpeaking();
      showPage('homePage');
    });

    $('#backToQuestions').addEventListener('click', () => {
      stopSpeaking();
      showPage('homePage');
    });

    // Ambulance modal
    callAmbulanceBtn.addEventListener('click', () => {
      ambulanceModal.classList.add('active');
    });

    $('#closeAmbulanceModal').addEventListener('click', () => {
      ambulanceModal.classList.remove('active');
    });

    // Location modal & button
    shareLocationBtn.addEventListener('click', () => {
      shareLocation();
    });

    $('#closeLocationModal').addEventListener('click', () => {
      locationModal.classList.remove('active');
    });

    // Close modals on overlay click
    [ambulanceModal, locationModal].forEach(modal => {
      modal.addEventListener('click', (e) => {
        if (e.target === modal) modal.classList.remove('active');
      });
    });

    // Escape key closes modals
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        ambulanceModal.classList.remove('active');
        locationModal.classList.remove('active');
      }
    });

    // Language change
    languageSelect.addEventListener('change', (e) => {
      currentLanguage = e.target.value;
      localStorage.setItem('rapidaid-lang', currentLanguage);
      applyTranslations();
    });
  }

  // ── Language & Translations ──
  function setupLanguage() {
    languageSelect.value = currentLanguage;
    applyTranslations();
  }

  function applyTranslations() {
    const t = translations[currentLanguage] || translations.en;

    // Translate elements with data-translate attribute
    $$('[data-translate]').forEach(el => {
      const key = el.dataset.translate;
      if (t[key]) el.textContent = t[key];
    });

    // Translate placeholders
    $$('[data-translate-placeholder]').forEach(el => {
      const key = el.dataset.translatePlaceholder;
      if (t[key]) el.placeholder = t[key];
    });
  }

  // ── Online / Offline Status ──
  function setupOnlineStatus() {
    updateOnlineStatus();
    window.addEventListener('online', updateOnlineStatus);
    window.addEventListener('offline', updateOnlineStatus);
  }

  function updateOnlineStatus() {
    const t = translations[currentLanguage] || translations.en;
    const dot = onlineStatus.querySelector('.status-dot');
    const text = onlineStatus.querySelector('.status-text');

    if (navigator.onLine) {
      dot.className = 'status-dot online';
      text.textContent = t.onlineStatus;
    } else {
      dot.className = 'status-dot offline';
      text.textContent = t.offlineStatus;
    }
  }

  // ── Service Worker Registration ──
  function registerServiceWorker() {
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.register('sw.js')
        .then(reg => console.log('Service Worker registered:', reg.scope))
        .catch(err => console.log('Service Worker registration failed:', err));
    }
  }

  // ── Start App ──
  document.addEventListener('DOMContentLoaded', init);

})();
=======
// ============================================================
// RapidAid - Main Application Logic
// ============================================================

(function () {
  'use strict';

  // ── State ──
  let currentLanguage = localStorage.getItem('rapidaid-lang') || 'en';
  let currentEmergency = null;
  let selectedAnswers = {};
  let speechSynth = window.speechSynthesis;
  let isSpeaking = false;
  let recognition = null;

  // ── DOM References ──
  const $ = (sel) => document.querySelector(sel);
  const $$ = (sel) => document.querySelectorAll(sel);

  const homePage = $('#homePage');
  const questionsPage = $('#questionsPage');
  const treatmentPage = $('#treatmentPage');

  const searchInput = $('#searchInput');
  const searchResults = $('#searchResults');
  const voiceBtn = $('#voiceBtn');
  const emergencyGrid = $('#emergencyGrid');

  const callAmbulanceBtn = $('#callAmbulanceBtn');
  const shareLocationBtn = $('#shareLocationBtn');
  const ambulanceModal = $('#ambulanceModal');
  const locationModal = $('#locationModal');

  const languageSelect = $('#languageSelect');
  const onlineStatus = $('#onlineStatus');

  // ── Initialize ──
  function init() {
    renderEmergencyGrid();
    setupSearch();
    setupVoiceInput();
    setupEventListeners();
    setupLanguage();
    setupOnlineStatus();
    registerServiceWorker();
  }

  // ── Render Emergency Grid ──
  function renderEmergencyGrid() {
    emergencyGrid.innerHTML = '';
    const entries = Object.values(firstAidDatabase);
    entries.forEach(entry => {
      const card = document.createElement('div');
      card.className = 'emergency-card';
      card.setAttribute('role', 'button');
      card.setAttribute('tabindex', '0');
      card.setAttribute('aria-label', entry.title);
      card.innerHTML = `
        <span class="card-icon">${entry.icon}</span>
        <div class="card-title">${entry.title}</div>
        <span class="card-category ${entry.category}">${entry.category}</span>
      `;
      card.addEventListener('click', () => openEmergency(entry.id));
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openEmergency(entry.id);
        }
      });
      emergencyGrid.appendChild(card);
    });
  }

  // ── Search Functionality ──
  function setupSearch() {
    let debounceTimer;

    searchInput.addEventListener('input', () => {
      clearTimeout(debounceTimer);
      debounceTimer = setTimeout(() => {
        const query = searchInput.value.trim().toLowerCase();
        if (query.length < 2) {
          searchResults.classList.remove('active');
          searchResults.innerHTML = '';
          return;
        }
        performSearch(query);
      }, 200);
    });

    searchInput.addEventListener('focus', () => {
      if (searchInput.value.trim().length >= 2) {
        searchResults.classList.add('active');
      }
    });

    document.addEventListener('click', (e) => {
      if (!e.target.closest('.search-section')) {
        searchResults.classList.remove('active');
      }
    });
  }

  function performSearch(query) {
    const results = [];
    const entries = Object.values(firstAidDatabase);

    entries.forEach(entry => {
      let score = 0;

      // Check title
      if (entry.title.toLowerCase().includes(query)) score += 10;

      // Check keywords
      entry.keywords.forEach(kw => {
        if (kw.includes(query)) score += 5;
        if (query.includes(kw)) score += 3;
      });

      // Fuzzy match — check if any word from query matches any keyword
      const queryWords = query.split(/\s+/);
      queryWords.forEach(word => {
        if (word.length < 2) return;
        entry.keywords.forEach(kw => {
          if (kw.includes(word) || word.includes(kw)) score += 2;
        });
        if (entry.title.toLowerCase().includes(word)) score += 3;
      });

      if (score > 0) {
        results.push({ entry, score });
      }
    });

    results.sort((a, b) => b.score - a.score);

    if (results.length === 0) {
      searchResults.innerHTML = `
        <div class="search-result-item" style="justify-content: center; color: var(--text-light);">
          No matching conditions found. Try different keywords.
        </div>
      `;
    } else {
      searchResults.innerHTML = results.slice(0, 8).map(r => `
        <div class="search-result-item" data-id="${r.entry.id}">
          <div class="search-result-icon">${r.entry.icon}</div>
          <div class="search-result-info">
            <h4>${r.entry.title}</h4>
            <p>${r.entry.category === 'emergency' ? '🔴 Emergency' : '🔵 Injury'} — Tap for first aid steps</p>
          </div>
        </div>
      `).join('');
    }

    searchResults.classList.add('active');

    // Attach click handlers to results
    searchResults.querySelectorAll('.search-result-item[data-id]').forEach(item => {
      item.addEventListener('click', () => {
        openEmergency(item.dataset.id);
        searchResults.classList.remove('active');
        searchInput.value = '';
      });
    });
  }

  // ── Voice Input (Speech-to-Text) ──
  function setupVoiceInput() {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      voiceBtn.title = 'Voice input not supported in this browser';
      voiceBtn.style.opacity = '0.5';
      return;
    }

    recognition = new SpeechRecognition();
    recognition.continuous = false;
    recognition.interimResults = false;

    recognition.onstart = () => {
      voiceBtn.classList.add('listening');
      $('#voiceIndicator').classList.add('active');
    };

    recognition.onresult = (event) => {
      const transcript = event.results[0][0].transcript;
      searchInput.value = transcript;
      searchInput.dispatchEvent(new Event('input'));
    };

    recognition.onend = () => {
      voiceBtn.classList.remove('listening');
      $('#voiceIndicator').classList.remove('active');
    };

    recognition.onerror = (event) => {
      console.log('Voice error:', event.error);
      voiceBtn.classList.remove('listening');
      $('#voiceIndicator').classList.remove('active');
    };

    voiceBtn.addEventListener('click', () => {
      if (voiceBtn.classList.contains('listening')) {
        recognition.stop();
      } else {
        recognition.lang = getVoiceLang();
        recognition.start();
      }
    });

    $('#stopVoiceBtn').addEventListener('click', () => {
      recognition.stop();
    });
  }

  function getVoiceLang() {
    const langMap = {
      'en': 'en-US',
      'es': 'es-ES',
      'fr': 'fr-FR',
      'hi': 'hi-IN',
      'ta': 'ta-IN'
    };
    return langMap[currentLanguage] || 'en-US';
  }

  // ── Text-to-Speech (Voice Instructions) ──
  function speakText(text) {
    if (!speechSynth) return;
    speechSynth.cancel();

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = getVoiceLang();
    utterance.rate = 0.9;
    utterance.pitch = 1;

    utterance.onend = () => {
      isSpeaking = false;
      updateSpeakButtons();
    };

    isSpeaking = true;
    updateSpeakButtons();
    speechSynth.speak(utterance);
  }

  function speakAllSteps(steps) {
    if (!speechSynth) return;
    speechSynth.cancel();

    const t = translations[currentLanguage] || translations.en;
    let fullText = '';
    steps.forEach((step, i) => {
      fullText += `${t.step} ${i + 1}. ${step.text}. ${step.detail}. `;
    });

    speakText(fullText);
  }

  function stopSpeaking() {
    if (speechSynth) {
      speechSynth.cancel();
      isSpeaking = false;
      updateSpeakButtons();
    }
  }

  function updateSpeakButtons() {
    const t = translations[currentLanguage] || translations.en;
    $$('.speak-btn').forEach(btn => {
      if (isSpeaking) {
        btn.textContent = `🔇 ${t.stopSpeaking}`;
        btn.classList.add('speaking');
      } else {
        btn.textContent = `🔊 ${t.speakInstructions}`;
        btn.classList.remove('speaking');
      }
    });
  }

  // ── Open Emergency → Show Questions ──
  function openEmergency(id) {
    currentEmergency = firstAidDatabase[id];
    if (!currentEmergency) return;

    selectedAnswers = {};
    showPage('questionsPage');

    // Render header
    const header = $('#emergencyHeader');
    header.innerHTML = `
      <span class="detail-icon">${currentEmergency.icon}</span>
      <h2>${currentEmergency.title}</h2>
    `;

    // Render questions
    const questionsList = $('#questionsList');
    questionsList.innerHTML = '';

    if (currentEmergency.followUpQuestions && currentEmergency.followUpQuestions.length > 0) {
      currentEmergency.followUpQuestions.forEach(q => {
        const group = document.createElement('div');
        group.className = 'question-group';
        group.innerHTML = `
          <label class="question-label">${q.question}</label>
          <div class="options-grid">
            ${q.options.map((opt, i) => `
              <button class="option-btn" data-question="${q.id}" data-answer="${i}">
                <span class="option-radio"></span>
                <span>${opt}</span>
              </button>
            `).join('')}
          </div>
        `;
        questionsList.appendChild(group);
      });

      // Option selection handlers
      questionsList.querySelectorAll('.option-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          const qId = btn.dataset.question;
          // Deselect siblings
          questionsList.querySelectorAll(`.option-btn[data-question="${qId}"]`).forEach(b => b.classList.remove('selected'));
          btn.classList.add('selected');
          selectedAnswers[qId] = parseInt(btn.dataset.answer);
        });
      });
    } else {
      questionsList.innerHTML = '<p style="color: var(--text-light); margin-bottom: 1rem;">Click below for immediate first aid instructions.</p>';
    }

    // Enable get instructions btn
    $('#getInstructionsBtn').onclick = () => showTreatment();
  }

  // ── Show Treatment ──
  function showTreatment() {
    if (!currentEmergency) return;

    // Determine which treatment variant to show
    let treatment = currentEmergency.treatments.default;

    // Smart variant selection based on answers
    if (currentEmergency.id === 'bleeding') {
      if (selectedAnswers.severity === 2) treatment = currentEmergency.treatments.severe || treatment;
      if (selectedAnswers.location === 4) treatment = currentEmergency.treatments.nosebleed || treatment;
    } else if (currentEmergency.id === 'burns') {
      if (selectedAnswers.type === 2) treatment = currentEmergency.treatments.chemical || treatment;
      if (selectedAnswers.type === 3) treatment = currentEmergency.treatments.electrical || treatment;
    } else if (currentEmergency.id === 'choking') {
      if (selectedAnswers.age === 2) treatment = currentEmergency.treatments.infant || treatment;
    }

    showPage('treatmentPage');
    const t = translations[currentLanguage] || translations.en;

    const container = $('#treatmentContainer');
    container.innerHTML = `
      <div class="treatment-warning">
        <span class="warning-icon">⚠️</span>
        <span class="warning-text">${treatment.warning}</span>
      </div>

      <h2 class="treatment-title">
        ${currentEmergency.icon} ${treatment.title}
      </h2>

      <div class="voice-control">
        <button class="voice-control-btn speak-btn" id="speakAllBtn">
          🔊 ${t.speakInstructions}
        </button>
      </div>

      <div class="steps-list">
        ${treatment.steps.map((step, i) => `
          <div class="step-item" data-step="${i}">
            <div class="step-number-line">
              <div class="step-number">${i + 1}</div>
              <div class="step-line"></div>
            </div>
            <div class="step-content">
              <div class="step-text">${step.text}</div>
              <div class="step-detail">${step.detail}</div>
            </div>
          </div>
        `).join('')}
      </div>

      <div class="emergency-actions" style="margin-top: 2rem;">
        <button class="action-btn ambulance-btn" onclick="document.getElementById('ambulanceModal').classList.add('active')">
          <span class="action-icon">🚑</span>
          <span class="action-text">${t.callAmbulance}</span>
        </button>
        <button class="action-btn location-btn" onclick="shareLocation()">
          <span class="action-icon">📍</span>
          <span class="action-text">${t.shareLocation}</span>
        </button>
      </div>
    `;

    // Speak button handler
    $('#speakAllBtn').addEventListener('click', () => {
      if (isSpeaking) {
        stopSpeaking();
      } else {
        speakAllSteps(treatment.steps);
      }
    });

    // Animate steps appearing
    const stepItems = container.querySelectorAll('.step-item');
    stepItems.forEach((item, i) => {
      item.style.opacity = '0';
      item.style.transform = 'translateY(10px)';
      setTimeout(() => {
        item.style.transition = 'all 0.3s ease';
        item.style.opacity = '1';
        item.style.transform = 'translateY(0)';
      }, i * 100);
    });

    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // ── Page Navigation ──
  function showPage(pageId) {
    $$('.page').forEach(p => p.classList.remove('active'));
    document.getElementById(pageId).classList.add('active');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // ── Location Sharing ──
  window.shareLocation = function () {
    const locationInfo = $('#locationInfo');
    locationInfo.innerHTML = '<p>📡 Getting your location...</p>';
    locationModal.classList.add('active');

    if (!navigator.geolocation) {
      locationInfo.innerHTML = '<p style="color: var(--primary);">Geolocation is not supported by your browser.</p>';
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const lat = position.coords.latitude.toFixed(6);
        const lng = position.coords.longitude.toFixed(6);
        const accuracy = Math.round(position.coords.accuracy);

        locationInfo.innerHTML = `
          <p>📍 Your coordinates:</p>
          <p class="coords">${lat}, ${lng}</p>
          <p class="address">Accuracy: ~${accuracy} meters</p>
          <p style="margin-top: 0.5rem; font-size: 0.8rem; color: var(--text-light);">
            Share these coordinates with emergency services
          </p>
        `;

        $('#copyLocationBtn').onclick = () => {
          navigator.clipboard.writeText(`${lat}, ${lng}`).then(() => {
            $('#copyLocationBtn').textContent = '✅ Copied!';
            setTimeout(() => { $('#copyLocationBtn').textContent = '📋 Copy Coordinates'; }, 2000);
          });
        };

        $('#openMapsBtn').onclick = () => {
          window.open(`https://www.google.com/maps?q=${lat},${lng}`, '_blank');
        };
      },
      (error) => {
        locationInfo.innerHTML = `<p style="color: var(--primary);">Unable to get location: ${error.message}</p>`;
      },
      { enableHighAccuracy: true, timeout: 10000 }
    );
  };

  // ── Event Listeners ──
  function setupEventListeners() {
    // Back buttons
    $('#backToHome').addEventListener('click', () => {
      stopSpeaking();
      showPage('homePage');
    });

    $('#backToQuestions').addEventListener('click', () => {
      stopSpeaking();
      showPage('homePage');
    });

    // Ambulance modal
    callAmbulanceBtn.addEventListener('click', () => {
      ambulanceModal.classList.add('active');
    });

    $('#closeAmbulanceModal').addEventListener('click', () => {
      ambulanceModal.classList.remove('active');
    });

    // Location modal & button
    shareLocationBtn.addEventListener('click', () => {
      shareLocation();
    });

    $('#closeLocationModal').addEventListener('click', () => {
      locationModal.classList.remove('active');
    });

    // Close modals on overlay click
    [ambulanceModal, locationModal].forEach(modal => {
      modal.addEventListener('click', (e) => {
        if (e.target === modal) modal.classList.remove('active');
      });
    });

    // Escape key closes modals
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        ambulanceModal.classList.remove('active');
        locationModal.classList.remove('active');
      }
    });

    // Language change
    languageSelect.addEventListener('change', (e) => {
      currentLanguage = e.target.value;
      localStorage.setItem('rapidaid-lang', currentLanguage);
      applyTranslations();
    });
  }

  // ── Language & Translations ──
  function setupLanguage() {
    languageSelect.value = currentLanguage;
    applyTranslations();
  }

  function applyTranslations() {
    const t = translations[currentLanguage] || translations.en;

    // Translate elements with data-translate attribute
    $$('[data-translate]').forEach(el => {
      const key = el.dataset.translate;
      if (t[key]) el.textContent = t[key];
    });

    // Translate placeholders
    $$('[data-translate-placeholder]').forEach(el => {
      const key = el.dataset.translatePlaceholder;
      if (t[key]) el.placeholder = t[key];
    });
  }

  // ── Online / Offline Status ──
  function setupOnlineStatus() {
    updateOnlineStatus();
    window.addEventListener('online', updateOnlineStatus);
    window.addEventListener('offline', updateOnlineStatus);
  }

  function updateOnlineStatus() {
    const t = translations[currentLanguage] || translations.en;
    const dot = onlineStatus.querySelector('.status-dot');
    const text = onlineStatus.querySelector('.status-text');

    if (navigator.onLine) {
      dot.className = 'status-dot online';
      text.textContent = t.onlineStatus;
    } else {
      dot.className = 'status-dot offline';
      text.textContent = t.offlineStatus;
    }
  }

  // ── Service Worker Registration ──
  function registerServiceWorker() {
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.register('sw.js')
        .then(reg => console.log('Service Worker registered:', reg.scope))
        .catch(err => console.log('Service Worker registration failed:', err));
    }
  }

  // ── Start App ──
  document.addEventListener('DOMContentLoaded', init);

})();
>>>>>>> 724e9c4ba5fc2b46dc35cb20e7f14f808041fa05
