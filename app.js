// ============================================================================
// Ứng dụng học tập tương tác Bài 53: 第五十三课 - 看电影，学文化
// Điều khiển giao diện, Web Speech API (zh-CN), Web Audio SFX & localStorage
// ============================================================================

(function () {
  "use strict";

  const DATA = window.LESSON_53_DATA;
  const STORAGE_KEY = "chinese_lesson53_study_v1";

  // --------------------------------------------------------------------------
  // 1. Khởi tạo & Lưu trữ State (localStorage)
  // --------------------------------------------------------------------------
  function createDefaultState() {
    return {
      settings: {
        showPinyin: true,
        showQuestionViAlways: false,
        speechRate: 1,
        sfxEnabled: true,
        activeTab: "part1",
        part32Mode: "cloze", // "cloze" | "fulltype" | "quiz" | "flashcard"
        part32TypingV2: true
      },
      answers: {
        part1: {},
        part2: {},
        part3_1: {},
        part3_2: {},
        part3_3: {}
      },
      typing32: {
        clozeInputs: {},   // { [cardId]: { [bid]: string } }
        clozeChecked: {},  // { [cardId]: boolean }
        showWordBank: true,
        essayInputs: {},   // { [cardId]: string }
        essayChecked: {}   // { [cardId]: boolean }
      },
      revealed: {}, // { [questionId | passageKey]: true }
      mastered32: {}, // { [essayCardId]: true }
      masteredVocab: {}, // { [vocabId]: true }
      retryFilter: {
        part1: null,
        part2: null,
        part3_1: null,
        part3_2: null,
        part3_2_cloze: null,
        part3_3: null,
        exam: null
      },
      exam: {
        order: [],
        answers: {},
        revealed: {},
        bestScore: null,
        bestCorrect: 0,
        attempts: 0
      }
    };
  }

  let state = loadState();

  // Trạng thái tạm thời trên giao diện (không cần lưu ổ cứng)
  const uiState = {
    showHint32: {}, // Mặc định ẩn toàn bộ thanh gợi ý từ khóa ở Phần 3.2
    showModel32: {}, // Cho phép xem trước/ẩn đáp án mẫu nếu bấm nút phụ
    flippedVocab: {},
    vocabSearch: "",
    vocabFilter: "all", // "all" | "unmastered" | "mastered"
    trapFilter: "all", // "all" | "Phần 1" | "Phần 2" | "Phần 3"
    speakingBtnId: null
  };

  function loadState() {
    const fallback = createDefaultState();
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return fallback;
      const parsed = JSON.parse(raw);
      const mergedSettings = { ...fallback.settings, ...(parsed.settings || {}) };
      if (!parsed.settings || !parsed.settings.part32TypingV2) {
        mergedSettings.part32Mode = "cloze";
        mergedSettings.part32TypingV2 = true;
      }
      return {
        settings: mergedSettings,
        answers: { ...fallback.answers, ...(parsed.answers || {}) },
        typing32: {
          ...fallback.typing32,
          ...(parsed.typing32 || {}),
          clozeInputs: (parsed.typing32 && parsed.typing32.clozeInputs) || {},
          clozeChecked: (parsed.typing32 && parsed.typing32.clozeChecked) || {},
          essayInputs: (parsed.typing32 && parsed.typing32.essayInputs) || {},
          essayChecked: (parsed.typing32 && parsed.typing32.essayChecked) || {}
        },
        revealed: parsed.revealed || {},
        mastered32: parsed.mastered32 || {},
        masteredVocab: parsed.masteredVocab || {},
        retryFilter: { ...fallback.retryFilter, ...(parsed.retryFilter || {}) },
        exam: { ...fallback.exam, ...(parsed.exam || {}) }
      };
    } catch (_err) {
      return fallback;
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (_err) {
      // Bỏ qua nếu trình duyệt chặn quota localStorage
    }
  }

  // --------------------------------------------------------------------------
  // 2. Âm thanh hiệu ứng nhẹ (Web Audio API - Không cần file ngoài)
  // --------------------------------------------------------------------------
  let audioCtx = null;

  function getAudioContext() {
    if (!audioCtx) {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (Ctx) audioCtx = new Ctx();
    }
    if (audioCtx && audioCtx.state === "suspended") {
      audioCtx.resume().catch(() => {});
    }
    return audioCtx;
  }

  function playSfx(type) {
    if (!state.settings.sfxEnabled) return;
    const ctx = getAudioContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    if (type === "correct") {
      // Âm báo Đúng: hợp âm đi lên trong trẻo (C5 -> E5 -> G5)
      const notes = [523.25, 659.25, 783.99];
      notes.forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(freq, now + idx * 0.065);
        gain.gain.setValueAtTime(0.001, now + idx * 0.065);
        gain.gain.linearRampToValueAtTime(0.11, now + idx * 0.065 + 0.015);
        gain.gain.exponentialRampToValueAtTime(0.0008, now + idx * 0.065 + 0.22);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now + idx * 0.065);
        osc.stop(now + idx * 0.065 + 0.24);
      });
    } else if (type === "wrong") {
      // Âm báo Sai: hai nốt trầm nhẹ không gây chói tai
      const notes = [230, 175];
      notes.forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "triangle";
        osc.frequency.setValueAtTime(freq, now + idx * 0.09);
        gain.gain.setValueAtTime(0.001, now + idx * 0.09);
        gain.gain.linearRampToValueAtTime(0.1, now + idx * 0.09 + 0.015);
        gain.gain.exponentialRampToValueAtTime(0.0008, now + idx * 0.09 + 0.2);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now + idx * 0.09);
        osc.stop(now + idx * 0.09 + 0.22);
      });
    } else if (type === "flip") {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(420, now);
      gain.gain.setValueAtTime(0.04, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.045);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.05);
    }
  }

  // --------------------------------------------------------------------------
  // 3. Bộ phát Audio Gốc Bài 53 (76 file MP3 cắt chuẩn) + Web Speech API (zh-CN)
  // --------------------------------------------------------------------------
  const realClipPlayer = new Audio();
  realClipPlayer.preload = "auto";
  let activeClipBtnId = null;

  function formatMmSs(sec) {
    if (!Number.isFinite(sec) || sec < 0) return "00:00";
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60);
    return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
  }

  function applyPlaybackRateToAllPlayers() {
    const rate = Number(state.settings.speechRate) || 1;
    realClipPlayer.playbackRate = rate;
    realClipPlayer.defaultPlaybackRate = rate;

    const localPlayer = document.getElementById("local-mp3-player");
    if (localPlayer) {
      localPlayer.playbackRate = rate;
      localPlayer.defaultPlaybackRate = rate;
    }

    document.querySelectorAll(".passage-native-audio").forEach((el) => {
      el.playbackRate = rate;
      el.defaultPlaybackRate = rate;
    });
  }

  function pauseOtherInlineAudios(exceptEl) {
    const localPlayer = document.getElementById("local-mp3-player");
    if (localPlayer && localPlayer !== exceptEl && !localPlayer.paused) {
      localPlayer.pause();
    }
    document.querySelectorAll(".passage-native-audio").forEach((el) => {
      if (el !== exceptEl && !el.paused) {
        el.pause();
      }
    });
  }

  realClipPlayer.addEventListener("timeupdate", () => {
    if (!activeClipBtnId) return;
    const stopLbl = document.getElementById("global-stop-label");
    if (stopLbl && Number.isFinite(realClipPlayer.duration) && realClipPlayer.duration > 0) {
      stopLbl.textContent = `Dừng (${formatMmSs(realClipPlayer.currentTime)} / ${formatMmSs(realClipPlayer.duration)})`;
    }
  });

  realClipPlayer.addEventListener("ended", () => {
    activeClipBtnId = null;
    const stopLbl = document.getElementById("global-stop-label");
    if (stopLbl) stopLbl.textContent = "Dừng phát";
    setSpeakingButton(null);
  });

  function playMp3Clip(mp3Url, btnId, fallbackSegments) {
    // Nếu đang phát đúng nút này -> Dừng lại
    if (btnId && uiState.speakingBtnId === btnId) {
      stopSpeech();
      return;
    }

    stopSpeech();
    pauseOtherInlineAudios(null);

    activeClipBtnId = btnId;
    setSpeakingButton(btnId);

    const rate = Number(state.settings.speechRate) || 1;
    realClipPlayer.src = mp3Url;
    realClipPlayer.playbackRate = rate;
    realClipPlayer.defaultPlaybackRate = rate;

    realClipPlayer.onerror = () => {
      realClipPlayer.onerror = null;
      activeClipBtnId = null;
      if (fallbackSegments && fallbackSegments.length > 0) {
        setSpeakingButton(null);
        speakSegments(fallbackSegments, btnId);
      } else {
        setSpeakingButton(null);
      }
    };

    const playPromise = realClipPlayer.play();
    if (playPromise && typeof playPromise.catch === "function") {
      playPromise.catch(() => {
        if (activeClipBtnId === btnId) {
          activeClipBtnId = null;
          setSpeakingButton(null);
        }
      });
    }
  }

  function resolveQuestionMp3Url(question, mode, sectionKeyOverride) {
    const secKey = sectionKeyOverride || question.sectionKey || "";
    const hasOwnFullClip = Boolean(question.turns || question.scriptZh);

    if (mode === "full" && hasOwnFullClip) {
      return `audio/${question.id}_full.mp3`;
    }
    if (mode === "script") {
      if (hasOwnFullClip) {
        return `audio/${question.id}_script.mp3`;
      }
      if (secKey === "part3_1" || secKey === "part3_2" || secKey === "part3_3") {
        return `audio/${secKey}_passage.mp3`;
      }
    }
    if (mode === "question" || (mode === "full" && !hasOwnFullClip)) {
      return `audio/${question.id}_q.mp3`;
    }
    return null;
  }

  const speechEngine = {
    voices: [],
    zhFemaleVoice: null,
    zhMaleVoice: null,
    zhDefaultVoice: null,
    queueTimer: null,
    sessionToken: 0,
    activeUtterances: []
  };
  // Giữ tham chiếu trên window tránh lỗi Garbage Collection ngắt câu dài trên Chromium
  window.__lesson53Utterances = speechEngine.activeUtterances;

  function refreshVoices() {
    if (!("speechSynthesis" in window)) return;
    const all = window.speechSynthesis.getVoices() || [];
    speechEngine.voices = all;

    const zhVoices = all.filter((v) =>
      /^(zh|cmn)/i.test(v.lang) || /chinese|普通话|国语|中文/i.test(v.name)
    );
    const mainlandVoices = zhVoices.filter((v) => /CN|Hans/i.test(v.lang));
    const pool = mainlandVoices.length > 0 ? mainlandVoices : zhVoices;

    speechEngine.zhDefaultVoice = pool[0] || null;
    speechEngine.zhMaleVoice =
      pool.find((v) => /yunxi|kangkang|yunjian|male|男/i.test(v.name)) || pool[0] || null;
    speechEngine.zhFemaleVoice =
      pool.find((v) => /xiaoxiao|huihui|yaoyao|xiaoyi|ting-ting|female|女/i.test(v.name)) ||
      pool.find((v) => v !== speechEngine.zhMaleVoice) ||
      pool[0] ||
      null;
  }

  if ("speechSynthesis" in window) {
    refreshVoices();
    if (typeof window.speechSynthesis.onvoiceschanged !== "undefined") {
      window.speechSynthesis.onvoiceschanged = refreshVoices;
    }
  }

  // Tách đoạn văn dài thành từng câu tự nhiên để không bị ngắt giữa chừng
  function splitChineseSentences(text) {
    const cleaned = String(text || "").trim();
    if (!cleaned) return [];
    const parts = cleaned.match(/[^。！？!?]+[。！？!?…”"]*/g);
    return parts ? parts.map((s) => s.trim()).filter(Boolean) : [cleaned];
  }

  function stopSpeech() {
    speechEngine.sessionToken += 1;
    if (speechEngine.queueTimer) {
      clearTimeout(speechEngine.queueTimer);
      speechEngine.queueTimer = null;
    }
    speechEngine.activeUtterances.length = 0;
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    if (!realClipPlayer.paused || activeClipBtnId) {
      realClipPlayer.pause();
      realClipPlayer.currentTime = 0;
      activeClipBtnId = null;
    }
    const stopLbl = document.getElementById("global-stop-label");
    if (stopLbl) stopLbl.textContent = "Dừng phát";
    setSpeakingButton(null);
  }

  function setSpeakingButton(btnId) {
    uiState.speakingBtnId = btnId;
    const globalStop = document.getElementById("btn-global-stop");
    if (globalStop) {
      globalStop.classList.toggle("hidden", !btnId);
    }

    document.querySelectorAll(".btn-audio").forEach((btn) => {
      const isThis = btnId && btn.dataset.audioId === btnId;
      btn.classList.toggle("is-speaking", Boolean(isThis));
      const labelSpan = btn.querySelector(".audio-btn-label");
      const iconSpan = btn.querySelector(".audio-btn-icon");
      if (isThis) {
        if (iconSpan) {
          iconSpan.innerHTML = '<span class="eq-bars"><span></span><span></span><span></span></span>';
        }
        if (labelSpan && btn.dataset.activeLabel) {
          labelSpan.textContent = btn.dataset.activeLabel;
        }
      } else {
        if (iconSpan && btn.dataset.defaultIcon) {
          iconSpan.textContent = btn.dataset.defaultIcon;
        }
        if (labelSpan && btn.dataset.defaultLabel) {
          labelSpan.textContent = btn.dataset.defaultLabel;
        }
      }
    });
  }

  /**
   * Phát chuỗi các lượt đọc tiếng Trung nối tiếp nhau
   * segments: Array<{ text: string, role?: 'M' | 'F' | 'N', pauseAfterMs?: number }>
   */
  function speakSegments(segments, btnId) {
    if (!("speechSynthesis" in window)) {
      alert("Trình duyệt của bạn không hỗ trợ Web Speech API để đọc tiếng Trung.");
      return;
    }

    // Nếu bấm lại đúng nút đang phát -> Dừng
    if (btnId && uiState.speakingBtnId === btnId) {
      stopSpeech();
      return;
    }

    stopSpeech();
    if (!segments || segments.length === 0) return;

    // Trải phẳng các đoạn văn dài thành từng câu nhỏ
    const expandedQueue = [];
    segments.forEach((seg) => {
      const sentences = splitChineseSentences(seg.text);
      sentences.forEach((sentence, idx) => {
        const isLastInSeg = idx === sentences.length - 1;
        expandedQueue.push({
          text: sentence,
          role: seg.role || "N",
          pauseAfterMs: isLastInSeg ? (seg.pauseAfterMs ?? 240) : 140
        });
      });
    });

    const token = speechEngine.sessionToken;
    setSpeakingButton(btnId);

    let index = 0;

    function playNext() {
      if (token !== speechEngine.sessionToken) return;
      if (index >= expandedQueue.length) {
        setSpeakingButton(null);
        return;
      }

      const item = expandedQueue[index++];
      const utter = new SpeechSynthesisUtterance(item.text);
      utter.lang = "zh-CN";
      utter.rate = Number(state.settings.speechRate) || 1;

      if (item.role === "M") {
        if (speechEngine.zhMaleVoice) utter.voice = speechEngine.zhMaleVoice;
        // Nếu chỉ có 1 giọng duy nhất, hạ nhẹ pitch để phân biệt giọng Nam
        if (speechEngine.zhMaleVoice === speechEngine.zhFemaleVoice) {
          utter.pitch = 0.85;
        }
      } else if (item.role === "F") {
        if (speechEngine.zhFemaleVoice) utter.voice = speechEngine.zhFemaleVoice;
        if (speechEngine.zhMaleVoice === speechEngine.zhFemaleVoice) {
          utter.pitch = 1.15;
        }
      } else if (speechEngine.zhDefaultVoice) {
        utter.voice = speechEngine.zhDefaultVoice;
      }

      speechEngine.activeUtterances.push(utter);

      const advance = () => {
        if (token !== speechEngine.sessionToken) return;
        const pos = speechEngine.activeUtterances.indexOf(utter);
        if (pos !== -1) speechEngine.activeUtterances.splice(pos, 1);

        if (index >= expandedQueue.length) {
          setSpeakingButton(null);
        } else {
          speechEngine.queueTimer = setTimeout(playNext, item.pauseAfterMs);
        }
      };

      utter.onend = advance;
      utter.onerror = advance;

      window.speechSynthesis.speak(utter);
    }

    // Chờ 45ms sau cancel() để tránh lỗi nuốt âm trên Chrome Windows
    speechEngine.queueTimer = setTimeout(playNext, 45);
  }

  // Tạo chuỗi âm thanh cho một câu hỏi bất kỳ
  function buildQuestionAudioSegments(question, mode, passageZh) {
    const segments = [];
    if (mode === "script" || mode === "full") {
      if (question.turns && question.turns.length > 0) {
        question.turns.forEach((turn) => {
          segments.push({ text: turn.zh, role: turn.role, pauseAfterMs: 440 });
        });
      } else if (question.scriptZh) {
        segments.push({ text: question.scriptZh, role: "N", pauseAfterMs: 650 });
      } else if (passageZh && mode === "script") {
        segments.push({ text: passageZh, role: "N", pauseAfterMs: 500 });
      }
    }
    if (mode === "question" || mode === "full") {
      segments.push({ text: question.questionZh, role: "N", pauseAfterMs: 200 });
    }
    return segments;
  }

  // --------------------------------------------------------------------------
  // 4. Tiện ích xử lý dữ liệu & Đề thi thử tổng hợp (32 câu, thang điểm 100)
  // --------------------------------------------------------------------------
  function escapeHtml(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function highlightKeywordsHtml(text, terms) {
    let safe = escapeHtml(text);
    if (!Array.isArray(terms)) return safe;
    const sorted = [...terms].sort((a, b) => b.length - a.length);
    sorted.forEach((term) => {
      if (!term) return;
      const escapedTerm = escapeHtml(term).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      safe = safe.replace(new RegExp(escapedTerm, "g"), `<mark class="kw-highlight">${escapeHtml(term)}</mark>`);
    });
    return safe;
  }

  // Danh mục phẳng toàn bộ 32 câu trắc nghiệm & đúng/sai cho Thi thử tổng hợp
  function getAllObjectiveQuestionsMap() {
    const map = {};
    DATA.part1.questions.forEach((q) => {
      map[q.id] = {
        ...q,
        sectionKey: "part1",
        sourceLabel: `Phần 1 • Nghe câu #${q.num}`,
        passageZh: null
      };
    });
    DATA.part2.questions.forEach((q) => {
      map[q.id] = {
        ...q,
        sectionKey: "part2",
        sourceLabel: `Phần 2 • Hội thoại #${q.num}`,
        passageZh: null
      };
    });
    DATA.part3_1.questions.forEach((q) => {
      map[q.id] = {
        ...q,
        sectionKey: "part3_1",
        sourceLabel: `Phần 3.1 • 《中国功夫》`,
        passageTitleZh: DATA.part3_1.passageTitleZh,
        passageZh: DATA.part3_1.passageZh,
        passagePy: DATA.part3_1.passagePy,
        passageVi: DATA.part3_1.passageVi
      };
    });
    DATA.part3_2.questions.forEach((q) => {
      map[q.id] = {
        ...q,
        sectionKey: "part3_2",
        sourceLabel: `Phần 3.2 • 《掩耳盗铃》`,
        passageTitleZh: DATA.part3_2.passageTitleZh,
        passageZh: DATA.part3_2.passageZh,
        passagePy: DATA.part3_2.passagePy,
        passageVi: DATA.part3_2.passageVi
      };
    });
    DATA.part3_3.questions.forEach((q) => {
      map[q.id] = {
        ...q,
        sectionKey: "part3_3",
        sourceLabel: `Phần 3.3 • 《李小龙传奇》`,
        passageTitleZh: DATA.part3_3.passageTitleZh,
        passageZh: DATA.part3_3.passageZh,
        passagePy: DATA.part3_3.passagePy,
        passageVi: DATA.part3_3.passageVi
      };
    });
    return map;
  }

  const ALL_QUESTIONS_MAP = getAllObjectiveQuestionsMap();
  const ALL_QUESTION_IDS = Object.keys(ALL_QUESTIONS_MAP); // 32 câu

  function shuffleArray(arr) {
    const copy = [...arr];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function ensureExamInitialized() {
    const validOrder =
      Array.isArray(state.exam.order) &&
      state.exam.order.length === ALL_QUESTION_IDS.length &&
      state.exam.order.every((id) => ALL_QUESTIONS_MAP[id]);

    if (!validOrder) {
      state.exam.order = shuffleArray(ALL_QUESTION_IDS);
      state.exam.answers = {};
      state.exam.revealed = {};
      state.retryFilter.exam = null;
      saveState();
    }
  }

  function startNewShuffledExam() {
    stopSpeech();
    state.exam.order = shuffleArray(ALL_QUESTION_IDS);
    state.exam.answers = {};
    state.exam.revealed = {};
    state.retryFilter.exam = null;
    saveState();
    renderActiveTab();
    updateGlobalStatsUI();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function formatScore100(correctCount, totalCount) {
    if (!totalCount) return 0;
    return Number(((correctCount / totalCount) * 100).toFixed(1));
  }

  // --------------------------------------------------------------------------
  // 5. Cập nhật Thống kê Header, Badges & Thanh điều khiển
  // --------------------------------------------------------------------------
  function normalizeZhText(str) {
    return String(str || "")
      .trim()
      .replace(/[。，、！？；：“”‘’.,!?;:\s"'()（）《》…—\-]/g, "");
  }

  function evaluatePart32Typing(card) {
    const raw = (state.typing32.essayInputs && state.typing32.essayInputs[card.id]) || "";
    const clean = normalizeZhText(raw);
    const checks = card.keywordChecks || [];

    const checkResults = checks.map((chk) => ({
      ...chk,
      hit: clean.length > 0 && chk.matchAny.some((kw) => clean.includes(normalizeZhText(kw)))
    }));

    const hits = checkResults.filter((r) => r.hit);
    const misses = checkResults.filter((r) => !r.hit);
    const isChecked = Boolean(state.typing32.essayChecked && state.typing32.essayChecked[card.id]);

    let status = "ungraded";
    let diagnostic = "";

    if (isChecked) {
      if (misses.length === 0 && checks.length > 0) {
        status = "correct";
        diagnostic = "Tuyệt vời! Bạn đã diễn đạt đầy đủ tất cả các từ khóa và ý trọng tâm của câu hỏi.";
      } else if (hits.length > 0) {
        status = "partial";
        const achievedPart = hits.map((h) => h.achievedText).join(" và ");
        const missingPart = misses.map((m) => m.missingText).join("; ");
        diagnostic = `Bạn đã ${achievedPart}, nhưng còn thiếu ${missingPart}.`;
      } else {
        status = "wrong";
        if (!clean) {
          diagnostic = "Bạn chưa nhập câu trả lời. Hãy gõ câu trả lời bằng tiếng Trung (có thể bấm \"Gợi ý từ khóa\" nếu bí từ) rồi kiểm tra nhé!";
        } else {
          const neededPart = misses.map((m) => m.missingText).join("; ");
          diagnostic = `Câu trả lời chưa trúng từ khóa bắt buộc nào. Cần có các ý: ${neededPart}.`;
        }
      }
    }

    return {
      raw,
      clean,
      isChecked,
      status, // "ungraded" | "correct" | "partial" | "wrong"
      checkResults,
      hitCount: hits.length,
      totalChecks: checks.length,
      scorePoints: checks.length > 0 ? hits.length / checks.length : 0,
      diagnostic
    };
  }

  function getPart32ProgressCount() {
    let count = 0;
    for (let i = 0; i < DATA.part3_2.essayCards.length; i++) {
      const card = DATA.part3_2.essayCards[i];
      const ev = evaluatePart32Typing(card);
      if (ev.isChecked && ev.status === "correct") {
        count++;
      }
    }
    return count;
  }

  function getSectionStats(sectionKey) {
    const sectionData = DATA[sectionKey];
    const questions = sectionData.questions;
    const ansMap = state.answers[sectionKey] || {};
    let answered = 0;
    let correct = 0;
    let wrong = 0;
    const wrongIds = [];

    questions.forEach((q) => {
      const chosen = ansMap[q.id];
      if (chosen) {
        answered++;
        if (chosen === q.correct) {
          correct++;
        } else {
          wrong++;
          wrongIds.push(q.id);
        }
      }
    });

    return {
      total: questions.length,
      answered,
      correct,
      wrong,
      wrongIds,
      percent: questions.length ? Math.round((answered / questions.length) * 100) : 0
    };
  }

  function updateGlobalStatsUI() {
    const s1 = getSectionStats("part1");
    const s2 = getSectionStats("part2");
    const s31 = getSectionStats("part3_1");
    const p32Done = getPart32ProgressCount();
    const s33 = getSectionStats("part3_3");

    const totalDone = s1.answered + s2.answered + s31.answered + p32Done + s33.answered;
    const pct = Math.round((totalDone / 32) * 100);

    const doneEl = document.getElementById("global-done-count");
    const fillEl = document.getElementById("global-progress-fill");
    const barEl = document.getElementById("global-progressbar");
    if (doneEl) doneEl.textContent = String(totalDone);
    if (fillEl) fillEl.style.width = `${pct}%`;
    if (barEl) barEl.setAttribute("aria-valuenow", String(totalDone));

    // Cập nhật các badge trên Tab
    const badgeData = [
      { id: "badge-part1", done: s1.answered, total: 10 },
      { id: "badge-part2", done: s2.answered, total: 10 },
      { id: "badge-part3_1", done: s31.answered, total: 3 },
      { id: "badge-part3_2", done: p32Done, total: 4 },
      { id: "badge-part3_3", done: s33.answered, total: 5 }
    ];

    badgeData.forEach((b) => {
      const el = document.getElementById(b.id);
      if (!el) return;
      el.textContent = `${b.done}/${b.total}`;
      el.classList.toggle("done", b.done === b.total);
    });

    // Kỷ lục Thi thử
    const bestScoreEl = document.getElementById("best-exam-score");
    const bestDetailEl = document.getElementById("best-exam-detail");
    const examBadgeEl = document.getElementById("badge-exam");
    if (state.exam.bestScore !== null) {
      if (bestScoreEl) bestScoreEl.textContent = String(state.exam.bestScore);
      if (bestDetailEl) {
        bestDetailEl.textContent = `Đúng ${state.exam.bestCorrect}/32 câu`;
      }
      if (examBadgeEl) {
        examBadgeEl.textContent = `${state.exam.bestScore}đ`;
        examBadgeEl.classList.toggle("done", state.exam.bestScore >= 80);
      }
    } else {
      if (bestScoreEl) bestScoreEl.textContent = "--";
      if (bestDetailEl) bestDetailEl.textContent = "Chưa có lượt thi";
      if (examBadgeEl) {
        examBadgeEl.textContent = "100đ";
        examBadgeEl.classList.remove("done");
      }
    }
  }

  function syncSettingsUI() {
    // 1. Pinyin
    document.documentElement.setAttribute(
      "data-pinyin",
      state.settings.showPinyin ? "on" : "off"
    );
    const btnPinyin = document.getElementById("btn-toggle-pinyin");
    if (btnPinyin) {
      btnPinyin.classList.toggle("active", state.settings.showPinyin);
      btnPinyin.setAttribute("aria-checked", String(state.settings.showPinyin));
    }

    // 2. Dịch đề luôn
    document.documentElement.setAttribute(
      "data-qvi",
      state.settings.showQuestionViAlways ? "always" : "after"
    );
    const btnQvi = document.getElementById("btn-toggle-qvi");
    if (btnQvi) {
      btnQvi.classList.toggle("active", state.settings.showQuestionViAlways);
      btnQvi.setAttribute("aria-checked", String(state.settings.showQuestionViAlways));
    }

    // 3. Tốc độ đọc
    const rate = Number(state.settings.speechRate) || 1;
    document.querySelectorAll(".speed-btn").forEach((btn) => {
      btn.classList.toggle("active", Number(btn.dataset.rate) === rate);
    });
    applyPlaybackRateToAllPlayers();

    // 4. Hiệu ứng âm thanh
    const btnSfx = document.getElementById("btn-toggle-sfx");
    const sfxIcon = document.getElementById("sfx-icon");
    if (btnSfx) {
      btnSfx.classList.toggle("active", state.settings.sfxEnabled);
      btnSfx.setAttribute("aria-pressed", String(state.settings.sfxEnabled));
    }
    if (sfxIcon) {
      sfxIcon.textContent = state.settings.sfxEnabled ? "🔔" : "🔕";
    }

    // 5. Active Tab
    document.querySelectorAll(".nav-tab").forEach((tab) => {
      const isCurrent = tab.dataset.tab === state.settings.activeTab;
      tab.classList.toggle("active", isCurrent);
      tab.setAttribute("aria-selected", String(isCurrent));
    });
  }

  // --------------------------------------------------------------------------
  // 6. Các hàm Render Giao diện từng Phần
  // --------------------------------------------------------------------------

  // Render hộp Kịch bản + Giải thích bên dưới câu hỏi khi đã chọn hoặc mở xem
  function renderFeedbackPanelHtml(q, includeScript, passageInfo) {
    let scriptHtml = "";

    if (includeScript) {
      if (q.turns && q.turns.length > 0) {
        const turnsHtml = q.turns
          .map(
            (t) => `
            <div class="dialogue-turn">
              <span class="role-tag role-${escapeHtml(t.role)}">${escapeHtml(t.label)}</span>
              <div>
                <div class="script-zh">${escapeHtml(t.zh)}</div>
                <span class="pinyin-line">${escapeHtml(t.py)}</span>
                <div class="script-vi">${escapeHtml(t.vi)}</div>
              </div>
            </div>`
          )
          .join("");
        scriptHtml = `
          <div class="script-block">
            <div class="script-label">📜 Kịch bản hội thoại (Nguyên văn • Pinyin • Dịch Việt)</div>
            <div class="dialogue-turns">${turnsHtml}</div>
          </div>`;
      } else if (q.scriptZh) {
        scriptHtml = `
          <div class="script-block">
            <div class="script-label">📜 Kịch bản câu nghe (Nguyên văn • Pinyin • Dịch Việt)</div>
            <div class="script-zh">${escapeHtml(q.scriptZh)}</div>
            <span class="pinyin-line">${escapeHtml(q.scriptPy)}</span>
            <div class="script-vi"><strong>Dịch:</strong> ${escapeHtml(q.scriptVi)}</div>
          </div>`;
      } else if (passageInfo && passageInfo.passageZh) {
        scriptHtml = `
          <div class="script-block">
            <div class="script-label">📖 Trích đoạn văn ${escapeHtml(passageInfo.passageTitleZh || "")}</div>
            <div class="script-zh">${escapeHtml(passageInfo.passageZh)}</div>
            <span class="pinyin-line">${escapeHtml(passageInfo.passagePy)}</span>
            <div class="script-vi"><strong>Dịch:</strong> ${escapeHtml(passageInfo.passageVi)}</div>
          </div>`;
      }
    }

    return `
      <div class="feedback-panel">
        ${scriptHtml}
        <div class="explanation-box">
          <span class="explanation-icon" aria-hidden="true">💡</span>
          <div>
            <strong>Giải thích đáp án (${escapeHtml(q.correct === "T" ? "Đúng √" : q.correct === "F" ? "Sai ×" : q.correct)}):</strong>
            ${escapeHtml(q.explanation)}
          </div>
        </div>
      </div>`;
  }

  /**
   * Render 1 thẻ câu hỏi Trắc nghiệm hoặc Đúng/Sai
   */
  function renderQuestionCardHtml(q, opts) {
    const {
      contextKey, // "part1" | "part2" | "part3_1" | "part3_2" | "part3_3" | "exam"
      displayNum,
      chosenAnswer,
      isRevealed,
      hasOwnScript, // true cho Phần 1, Phần 2, hoặc Thi thử
      sourceTag,
      passageInfo
    } = opts;

    const isAnswered = Boolean(chosenAnswer);
    const isCorrect = isAnswered && chosenAnswer === q.correct;
    const showFeedback = isAnswered || isRevealed;

    const stateClass = isAnswered ? (isCorrect ? "state-correct is-answered" : "state-wrong is-answered") : isRevealed ? "is-revealed" : "";

    let statusBadgeHtml = "";
    if (isAnswered) {
      statusBadgeHtml = isCorrect
        ? `<span class="q-status-tag correct">✓ Chính xác</span>`
        : `<span class="q-status-tag wrong">✕ Chưa đúng (Đáp án: ${escapeHtml(q.correct === "T" ? "√" : q.correct === "F" ? "×" : q.correct)})</span>`;
    }

    // Các nút Audio trên thẻ câu hỏi
    const fullBtnId = `aud_full_${contextKey}_${q.id}`;
    const qOnlyBtnId = `aud_q_${contextKey}_${q.id}`;
    let audioButtonsHtml = "";

    if (q.turns || q.scriptZh) {
      const playLabel = q.turns ? "Nghe hội thoại & câu hỏi" : "Nghe câu & câu hỏi";
      const scriptOnlyId = `aud_scr_${contextKey}_${q.id}`;
      audioButtonsHtml = `
        <button type="button" class="btn btn-primary btn-audio"
          data-action="play-question-audio"
          data-context="${escapeHtml(contextKey)}"
          data-qid="${escapeHtml(q.id)}"
          data-mode="full"
          data-audio-id="${escapeHtml(fullBtnId)}"
          data-default-icon="▶"
          data-default-label="${escapeHtml(playLabel)}"
          data-active-label="Đang đọc... (Dừng)">
          <span class="audio-btn-icon">▶</span>
          <span class="audio-btn-label">${escapeHtml(playLabel)}</span>
        </button>
        <button type="button" class="btn btn-ghost btn-audio"
          data-action="play-question-audio"
          data-context="${escapeHtml(contextKey)}"
          data-qid="${escapeHtml(q.id)}"
          data-mode="script"
          data-audio-id="${escapeHtml(scriptOnlyId)}"
          data-default-icon="🔊"
          data-default-label="Chỉ kịch bản"
          data-active-label="Dừng">
          <span class="audio-btn-icon">🔊</span>
          <span class="audio-btn-label">Chỉ kịch bản</span>
        </button>`;
    } else if (passageInfo && passageInfo.passageZh) {
      // Trong Thi thử tổng hợp, câu thuộc đoạn văn có nút nghe đoạn văn ngay trên thẻ
      const passBtnId = `aud_pass_${contextKey}_${q.id}`;
      audioButtonsHtml = `
        <button type="button" class="btn btn-secondary btn-audio"
          data-action="play-question-audio"
          data-context="${escapeHtml(contextKey)}"
          data-qid="${escapeHtml(q.id)}"
          data-mode="script"
          data-audio-id="${escapeHtml(passBtnId)}"
          data-default-icon="📖"
          data-default-label="Nghe đoạn văn"
          data-active-label="Đang đọc đoạn văn...">
          <span class="audio-btn-icon">📖</span>
          <span class="audio-btn-label">Nghe đoạn văn</span>
        </button>
        <button type="button" class="btn btn-primary btn-audio"
          data-action="play-question-audio"
          data-context="${escapeHtml(contextKey)}"
          data-qid="${escapeHtml(q.id)}"
          data-mode="question"
          data-audio-id="${escapeHtml(qOnlyBtnId)}"
          data-default-icon="▶"
          data-default-label="Nghe câu hỏi"
          data-active-label="Đang đọc...">
          <span class="audio-btn-icon">▶</span>
          <span class="audio-btn-label">Nghe câu hỏi</span>
        </button>`;
    } else {
      audioButtonsHtml = `
        <button type="button" class="btn btn-secondary btn-audio"
          data-action="play-question-audio"
          data-context="${escapeHtml(contextKey)}"
          data-qid="${escapeHtml(q.id)}"
          data-mode="question"
          data-audio-id="${escapeHtml(qOnlyBtnId)}"
          data-default-icon="🔊"
          data-default-label="Nghe câu hỏi"
          data-active-label="Đang đọc...">
          <span class="audio-btn-icon">🔊</span>
          <span class="audio-btn-label">Nghe câu hỏi</span>
        </button>`;
    }

    // Dải thông báo ẩn kịch bản (Chế độ luyện nghe thật)
    let hiddenStripHtml = "";
    if (hasOwnScript && !showFeedback) {
      hiddenStripHtml = `
        <div class="hidden-script-strip">
          <span>🎧 <strong>Chế độ Luyện nghe thật:</strong> Kịch bản tiếng Trung đang ẩn để bạn tự nghe và chọn đáp án.</span>
          <button type="button" class="btn btn-ghost"
            data-action="reveal-question-script"
            data-context="${escapeHtml(contextKey)}"
            data-qid="${escapeHtml(q.id)}">
            👁️ Xem kịch bản
          </button>
        </div>`;
    }

    // Phương án lựa chọn
    const isTf = q.type === "tf";
    const optionsHtml = q.options
      .map((opt) => {
        let optClass = "option-btn";
        if (isAnswered) {
          if (opt.key === q.correct) {
            optClass += " is-correct";
          } else if (opt.key === chosenAnswer) {
            optClass += " is-wrong";
          } else {
            optClass += " is-dimmed";
          }
        }
        const keyBadge = isTf ? (opt.key === "T" ? "√" : "×") : opt.key;
        return `
          <button type="button" class="${optClass}"
            data-action="select-option"
            data-context="${escapeHtml(contextKey)}"
            data-qid="${escapeHtml(q.id)}"
            data-choice="${escapeHtml(opt.key)}"
            ${isAnswered ? "disabled" : ""}>
            <span class="option-key">${escapeHtml(keyBadge)}</span>
            <span class="option-content">
              <span class="option-zh">${escapeHtml(opt.zh)}</span>
              <span class="pinyin-line">${escapeHtml(opt.py)}</span>
              <span class="q-vi-line">${escapeHtml(opt.vi)}</span>
            </span>
          </button>`;
      })
      .join("");

    return `
      <article class="q-card ${stateClass}" id="card-${escapeHtml(contextKey)}-${escapeHtml(q.id)}">
        <div class="q-card-header">
          <div class="q-meta-left">
            <span class="q-num-badge">Câu ${displayNum}</span>
            ${sourceTag ? `<span class="q-source-tag">${escapeHtml(sourceTag)}</span>` : ""}
            ${statusBadgeHtml}
          </div>
          <div class="q-audio-actions">
            ${audioButtonsHtml}
          </div>
        </div>

        ${hiddenStripHtml}

        <div class="q-stem">
          <div class="q-stem-zh">${escapeHtml(q.questionZh)}</div>
          <span class="pinyin-line">${escapeHtml(q.questionPy)}</span>
          <span class="q-vi-line">Dịch câu hỏi: ${escapeHtml(q.questionVi)}</span>
        </div>

        <div class="options-grid ${isTf ? "tf-grid" : ""}">
          ${optionsHtml}
        </div>

        ${showFeedback ? renderFeedbackPanelHtml(q, hasOwnScript, passageInfo) : ""}
      </article>`;
  }

  /**
   * Render khung Đoạn văn (Phần 3.1, 3.2, 3.3) với chế độ ẩn kịch bản mặc định
   */
  function renderPassageStudioHtml(sectionData, isAutoUnlocked) {
    const passageKey = `passage_${sectionData.id}`;
    const isUnlocked = Boolean(state.revealed[passageKey]) || isAutoUnlocked;
    const playBtnId = `aud_passage_${sectionData.id}`;

    return `
      <section class="passage-studio" aria-label="Trình nghe đoạn văn">
        <div class="passage-studio-header">
          <div class="passage-heading">
            <div class="passage-icon" aria-hidden="true">🎬</div>
            <div class="passage-title-block">
              <h3>
                <span class="zh-text">${escapeHtml(sectionData.passageTitleZh)}</span>
                <span class="pinyin-line" style="display:inline; margin-left:6px;">${escapeHtml(sectionData.passageTitlePy)}</span>
              </h3>
              <p>${escapeHtml(sectionData.passageTitleVi)} • Nghe kỹ nội dung trước khi trả lời câu hỏi</p>
            </div>
          </div>

          <div class="passage-controls">
            <button type="button" class="btn btn-primary btn-audio"
              data-action="play-passage"
              data-section="${escapeHtml(sectionData.id)}"
              data-audio-id="${escapeHtml(playBtnId)}"
              data-default-icon="▶"
              data-default-label="Phát đoạn văn gốc"
              data-active-label="Đang phát... (Bấm để dừng)">
              <span class="audio-btn-icon">▶</span>
              <span class="audio-btn-label">Phát đoạn văn gốc</span>
            </button>
            <button type="button" class="btn btn-secondary"
              data-action="toggle-passage-script"
              data-key="${escapeHtml(passageKey)}">
              ${isUnlocked ? "🙈 Ẩn kịch bản" : "👁️ Xem kịch bản"}
            </button>
          </div>
        </div>

        <div class="passage-audio-bar">
          <span class="passage-audio-tag">🎙️ Băng gốc ${escapeHtml(sectionData.passageTitleZh)} (Tua nhanh / Nghe lại từng câu):</span>
          <audio class="passage-native-audio" controls preload="metadata" src="audio/${escapeHtml(sectionData.id)}_passage.mp3"></audio>
        </div>

        ${
          isUnlocked
            ? `
          <div class="transcript-unlocked-box">
            <div class="script-label">📖 Nguyên văn đoạn văn tiếng Trung</div>
            <p class="passage-zh">${escapeHtml(sectionData.passageZh)}</p>
            <div class="pinyin-line passage-py">${escapeHtml(sectionData.passagePy)}</div>
            <p class="passage-vi"><strong>Bản dịch tiếng Việt:</strong> ${escapeHtml(sectionData.passageVi)}</p>
          </div>`
            : `
          <div class="transcript-locked-box">
            <span>🎧 <strong>Chế độ Luyện nghe thật:</strong> Kịch bản đoạn văn đang được ẩn. Hãy bấm <strong>Nghe toàn bộ đoạn văn</strong> để làm bài (kịch bản sẽ tự động hiển thị sau khi bạn hoàn thành các câu hỏi, hoặc bấm "Xem kịch bản").</span>
          </div>`
        }
      </section>`;
  }

  /**
   * Render Header tiến độ + Footer "Chỉ làm lại các câu sai" dùng chung cho các phần câu hỏi
   */
  function renderSectionHeaderHtml(sectionData, stats, activeRetryFilter) {
    const accuracy = stats.answered > 0 ? Math.round((stats.correct / stats.answered) * 100) : 0;

    return `
      <section class="section-hero">
        <div class="section-hero-top">
          <div>
            <span class="section-badge">${escapeHtml(sectionData.badge)}</span>
            <h2 class="section-title">
              <span class="zh-text">${escapeHtml(sectionData.titleZh)}</span>
              <span class="pinyin-line">${escapeHtml(sectionData.titlePy)}</span>
            </h2>
            <p class="section-title-vi">${escapeHtml(sectionData.titleVi)}</p>
            <p class="section-desc">${escapeHtml(sectionData.description)}</p>
          </div>
          <div class="section-score-pills">
            <span class="score-pill">Đã làm: <strong>${stats.answered}/${stats.total}</strong></span>
            <span class="score-pill correct">Đúng: <strong>${stats.correct}</strong></span>
            <span class="score-pill wrong">Sai: <strong>${stats.wrong}</strong></span>
            ${stats.answered > 0 ? `<span class="score-pill">Chính xác: <strong>${accuracy}%</strong></span>` : ""}
          </div>
        </div>

        <div class="section-progress-wrap">
          <div class="progress-meta">
            <span>Tiến độ hoàn thành phần này</span>
            <span>${stats.percent}% (${stats.answered}/${stats.total} câu)</span>
          </div>
          <div class="progress-track">
            <div class="progress-fill" style="width: ${stats.percent}%"></div>
          </div>
        </div>

        ${
          activeRetryFilter
            ? `
          <div class="retry-active-banner">
            <span>🎯 Đang lọc riêng <strong>${activeRetryFilter.length} câu làm sai</strong> để bạn luyện lại đến khi đúng hết.</span>
            <button type="button" class="btn btn-ghost" data-action="exit-retry-mode" data-context="${escapeHtml(sectionData.id)}">
              📋 Hiển thị lại toàn bộ ${stats.total} câu
            </button>
          </div>`
            : ""
        }
      </section>`;
  }

  function renderSectionFooterHtml(contextKey, stats, activeRetryFilter) {
    const canRetryWrong = stats.wrong > 0;
    let messageTitle = "Hoàn thành các câu hỏi để xem tổng kết!";
    let messageSub = `Bạn đã trả lời ${stats.answered}/${stats.total} câu trong phần này.`;

    if (stats.answered === stats.total && stats.wrong === 0) {
      messageTitle = "🎉 Xuất sắc! Bạn đã trả lời đúng tuyệt đối 100% phần này!";
      messageSub = "Bạn có thể chuyển sang phần tiếp theo hoặc làm lại nếu muốn ôn thêm.";
    } else if (stats.wrong > 0) {
      messageTitle = `Bạn có ${stats.wrong} câu chưa chính xác.`;
      messageSub = "Bấm \"Chỉ làm lại các câu sai\" để hệ thống lọc riêng các câu sai cho bạn chinh phục lại!";
    }

    return `
      <div class="section-footer-card">
        <div class="footer-summary-text">
          <strong>${escapeHtml(messageTitle)}</strong>
          <span>${escapeHtml(messageSub)}</span>
        </div>
        <div class="footer-btn-group">
          ${
            activeRetryFilter
              ? `<button type="button" class="btn btn-secondary" data-action="exit-retry-mode" data-context="${escapeHtml(contextKey)}">
                  📋 Xem tất cả câu (${stats.total})
                </button>`
              : ""
          }
          <button type="button" class="btn btn-primary"
            data-action="retry-wrong-only"
            data-context="${escapeHtml(contextKey)}"
            ${canRetryWrong ? "" : "disabled"}>
            🔄 Chỉ làm lại các câu sai ${canRetryWrong ? `(${stats.wrong} câu)` : ""}
          </button>
          <button type="button" class="btn btn-secondary"
            data-action="reset-section"
            data-context="${escapeHtml(contextKey)}"
            ${stats.answered > 0 ? "" : "disabled"}>
            ↺ Làm lại cả phần này
          </button>
        </div>
      </div>`;
  }

  // Render Phần 1, Phần 2, Phần 3.1, Phần 3.3
  function renderStandardQuizSection(sectionKey) {
    const sectionData = DATA[sectionKey];
    const stats = getSectionStats(sectionKey);
    const retryIds = state.retryFilter[sectionKey];
    const hasPassage = Boolean(sectionData.passageZh);
    const hasOwnScript = !hasPassage;

    const visibleQuestions = retryIds
      ? sectionData.questions.filter((q) => retryIds.includes(q.id))
      : sectionData.questions;

    const allAnswered = stats.answered === stats.total && stats.total > 0;

    const cardsHtml = visibleQuestions
      .map((q) =>
        renderQuestionCardHtml(q, {
          contextKey: sectionKey,
          displayNum: q.num,
          chosenAnswer: state.answers[sectionKey][q.id],
          isRevealed: Boolean(state.revealed[q.id]),
          hasOwnScript,
          sourceTag: null,
          passageInfo: null
        })
      )
      .join("");

    return `
      ${renderSectionHeaderHtml(sectionData, stats, retryIds)}
      ${hasPassage ? renderPassageStudioHtml(sectionData, allAnswered) : ""}
      <div class="questions-list">${cardsHtml}</div>
      ${renderSectionFooterHtml(sectionKey, stats, retryIds)}
    `;
  }

  // Render Phần 3.2: 听后回答问题《掩耳盗铃》 — Luyện gõ đáp án tiếng Trung (Không Pinyin, Chấm từ khóa thông minh)
  function renderPart32Section() {
    const sectionData = DATA.part3_2;
    const evaluations = sectionData.essayCards.map((c) => evaluatePart32Typing(c));

    const checkedCount = evaluations.filter((e) => e.isChecked).length;
    const correctCount = evaluations.filter((e) => e.status === "correct").length;
    const partialCount = evaluations.filter((e) => e.status === "partial").length;
    const wrongCount = evaluations.filter((e) => e.status === "wrong").length;
    const totalPoints = evaluations.reduce(
      (sum, e) => sum + (e.isChecked ? e.scorePoints : 0),
      0
    );
    const formattedPoints = Number(totalPoints.toFixed(1));
    const pct = Math.round((correctCount / sectionData.essayCards.length) * 100);
    const isAutoUnlocked = correctCount === sectionData.essayCards.length;

    const heroHtml = `
      <section class="section-hero">
        <div class="section-hero-top">
          <div>
            <span class="section-badge">${escapeHtml(sectionData.badge)} • Luyện gõ đáp án tiếng Trung (Không Pinyin)</span>
            <h2 class="section-title">
              <span class="zh-text">${escapeHtml(sectionData.titleZh)}</span>
            </h2>
            <p class="section-title-vi">${escapeHtml(sectionData.titleVi)}</p>
            <p class="section-desc">${escapeHtml(sectionData.description)}</p>
          </div>
          <div class="section-score-pills">
            <span class="score-pill">Điểm từ khóa: <strong>${formattedPoints}/4</strong></span>
            <span class="score-pill correct">Chính xác: <strong>${correctCount}/4</strong></span>
            ${partialCount > 0 ? `<span class="score-pill partial">Thiếu ý: <strong>${partialCount}</strong></span>` : ""}
            ${wrongCount > 0 ? `<span class="score-pill wrong">Chưa đúng: <strong>${wrongCount}</strong></span>` : ""}
          </div>
        </div>
        <div class="section-progress-wrap">
          <div class="progress-meta">
            <span>Tiến độ hoàn thành đầy đủ từ khóa (4 câu)</span>
            <span>${pct}% (${correctCount}/4 câu đạt 100% từ khóa)</span>
          </div>
          <div class="progress-track">
            <div class="progress-fill" style="width: ${pct}%"></div>
          </div>
        </div>
      </section>`;

    const cardsHtml = sectionData.essayCards
      .map((card, idx) => {
        const ev = evaluations[idx];
        const qAudioId = `aud_p32_q_${card.id}`;
        const ansAudioId = `aud_p32_ans_${card.id}`;
        const hintOpen = Boolean(uiState.showHint32[card.id]);
        const showModel = ev.isChecked || Boolean(uiState.showModel32[card.id]);

        let cardStateClass = "";
        let statusTagHtml = "";
        if (ev.status === "correct") {
          cardStateClass = "grade-correct";
          statusTagHtml = `<span class="q-status-tag correct">✓ Chính xác (Đủ ${ev.hitCount}/${ev.totalChecks} ý)</span>`;
        } else if (ev.status === "partial") {
          cardStateClass = "grade-partial";
          statusTagHtml = `<span class="q-status-tag partial">⚠️ Gần đúng / Thiếu ý (${ev.hitCount}/${ev.totalChecks} ý)</span>`;
        } else if (ev.status === "wrong") {
          cardStateClass = "grade-wrong";
          statusTagHtml = `<span class="q-status-tag wrong">✕ Chưa chính xác</span>`;
        }

        const hintDrawerHtml = hintOpen
          ? `<div class="hint-drawer">
              <span class="hint-drawer-label">🔑 Từ khóa gợi ý để ghép câu:</span>
              ${card.hintKeywords
                .map((kw) => `<span class="hint-kw-badge">${escapeHtml(kw)}</span>`)
                .join("")}
            </div>`
          : "";

        let gradeBannerHtml = "";
        if (ev.isChecked) {
          const titleMap = {
            correct: "✓ Chính xác — Đạt 100% từ khóa bắt buộc (+1 điểm)",
            partial: "⚠️ Gần đúng / Thiếu ý — Hãy bổ sung từ khóa còn thiếu",
            wrong: "✕ Chưa chính xác — Chưa bắt trúng từ khóa yêu cầu"
          };
          const tagsHtml = ev.checkResults
            .map(
              (r) =>
                `<span class="rubric-tag ${r.hit ? "hit" : "miss"}">${r.hit ? "✓" : "✕"} ${escapeHtml(
                  r.shortName
                )}</span>`
            )
            .join("");

          gradeBannerHtml = `
            <div class="grade-banner ${ev.status}">
              <div class="grade-banner-title">${titleMap[ev.status]}</div>
              <div>${escapeHtml(ev.diagnostic)}</div>
              <div class="rubric-tags">${tagsHtml}</div>
            </div>`;
        }

        const modelBoxHtml = showModel
          ? `<div class="model-answer-box">
              <div style="display:flex; align-items:center; justify-content:space-between; gap:8px; flex-wrap:wrap; margin-bottom:6px;">
                <span class="script-label" style="margin:0;">📖 Đáp án mẫu chuẩn (Đối chiếu &amp; sửa lại câu của bạn)</span>
                <button type="button" class="btn btn-ghost btn-audio" style="padding:3px 10px; min-height:28px;"
                  data-action="play-raw-zh"
                  data-zh="${escapeHtml(card.answerZh)}"
                  data-audio-id="${escapeHtml(ansAudioId)}"
                  data-default-icon="🔊"
                  data-default-label="Nghe đáp án mẫu"
                  data-active-label="Đang đọc...">
                  <span class="audio-btn-icon">🔊</span>
                  <span class="audio-btn-label">Nghe đáp án mẫu</span>
                </button>
              </div>
              <div class="model-answer-zh">${highlightKeywordsHtml(card.answerZh, card.highlightTerms)}</div>
              <div class="model-answer-vi"><strong>Nghĩa tiếng Việt:</strong> ${escapeHtml(card.answerVi)}</div>
            </div>`
          : "";

        return `
          <article class="typing-card ${cardStateClass}" id="typing-card-${escapeHtml(card.id)}">
            <div class="q-card-header" style="margin-bottom:6px;">
              <div class="q-meta-left">
                <span class="q-num-badge">Câu (${card.num})</span>
                ${statusTagHtml}
              </div>
              <div class="q-audio-actions">
                <button type="button" class="btn btn-secondary btn-audio"
                  data-action="play-mp3-or-zh"
                  data-mp3="audio/p32_q${card.num}_q.mp3"
                  data-zh="${escapeHtml(card.questionZh)}"
                  data-audio-id="${escapeHtml(qAudioId)}"
                  data-default-icon="🔊"
                  data-default-label="Nghe đọc câu hỏi"
                  data-active-label="Đang phát...">
                  <span class="audio-btn-icon">🔊</span>
                  <span class="audio-btn-label">Nghe đọc câu hỏi</span>
                </button>
              </div>
            </div>

            <div class="typing-question-zh">${escapeHtml(card.questionZh)}</div>

            <textarea
              class="essay-textarea"
              id="textarea-${escapeHtml(card.id)}"
              data-essay-card="${escapeHtml(card.id)}"
              placeholder="Gõ câu trả lời bằng chữ Hán tại đây... (Nhấn Enter để kiểm tra đáp án, Shift + Enter để xuống dòng)"
              aria-label="Nhập câu trả lời tiếng Trung cho câu ${card.num}">${escapeHtml(ev.raw)}</textarea>

            ${hintDrawerHtml}

            <div class="typing-actions-row">
              <div class="typing-btn-group">
                <button type="button" class="btn btn-ghost"
                  data-action="toggle-p32-hint" data-cid="${escapeHtml(card.id)}">
                  ${hintOpen ? "🙈 Ẩn gợi ý từ khóa" : "💡 Gợi ý từ khóa"}
                </button>
                ${
                  !ev.isChecked
                    ? `<button type="button" class="btn btn-ghost"
                        data-action="toggle-p32-model" data-cid="${escapeHtml(card.id)}">
                        ${uiState.showModel32[card.id] ? "🙈 Ẩn đáp án mẫu" : "👁️ Xem đáp án mẫu"}
                      </button>`
                    : ""
                }
              </div>

              <div class="typing-btn-group">
                ${
                  ev.raw || ev.isChecked
                    ? `<button type="button" class="btn btn-secondary"
                        data-action="clear-one-p32" data-cid="${escapeHtml(card.id)}">
                        ↺ Xóa câu này
                      </button>`
                    : ""
                }
                <button type="button" class="btn btn-primary"
                  data-action="check-one-p32" data-cid="${escapeHtml(card.id)}">
                  ✅ Kiểm tra đáp án
                </button>
              </div>
            </div>

            ${gradeBannerHtml}
            ${modelBoxHtml}
          </article>`;
      })
      .join("");

    const hasAnyInputOrCheck =
      checkedCount > 0 ||
      sectionData.essayCards.some((c) =>
        Boolean(state.typing32.essayInputs && state.typing32.essayInputs[c.id])
      );

    return `
      <div class="part32-no-pinyin">
        ${heroHtml}
        ${renderPassageStudioHtml(sectionData, isAutoUnlocked)}
        <div class="questions-list">${cardsHtml}</div>

        <div class="section-footer-card">
          <div class="footer-summary-text">
            <strong>${
              correctCount === 4
                ? "🎉 Xuất sắc! Bạn đã gõ đúng đầy đủ từ khóa của cả 4 câu hỏi 《掩耳盗铃》!"
                : `Kết quả hiện tại: Đúng hoàn toàn ${correctCount}/4 câu (Điểm từ khóa: ${formattedPoints}/4).`
            }</strong>
            <span>Luyện gõ lại nhiều lần mà không nhìn gợi ý để ghi nhớ sâu mặt chữ Hán cho kỳ thi viết.</span>
          </div>
          <div class="footer-btn-group">
            <button type="button" class="btn btn-navy" data-action="check-all-p32">
              ✅ Kiểm tra tất cả 4 câu
            </button>
            <button type="button" class="btn btn-primary"
              data-action="reset-part32-typing"
              ${hasAnyInputOrCheck ? "" : "disabled"}>
              🔄 Làm lại phần gõ đáp án
            </button>
          </div>
        </div>
      </div>
    `;
  }

  // Render Tab 6: Thi thử tổng hợp (Trộn ngẫu nhiên 32 câu, chấm điểm thang 100)
  function renderMockExamSection() {
    ensureExamInitialized();

    const order = state.exam.order;
    const ansMap = state.exam.answers || {};
    const revMap = state.exam.revealed || {};
    const retryIds = state.retryFilter.exam;

    let answered = 0;
    let correct = 0;
    let wrong = 0;
    const wrongIds = [];

    order.forEach((qid) => {
      const q = ALL_QUESTIONS_MAP[qid];
      const chosen = ansMap[qid];
      if (chosen && q) {
        answered++;
        if (chosen === q.correct) {
          correct++;
        } else {
          wrong++;
          wrongIds.push(qid);
        }
      }
    });

    const total = order.length; // 32
    const score100 = formatScore100(correct, total);
    const pct = Math.round((answered / total) * 100);

    const visibleIds = retryIds ? order.filter((id) => retryIds.includes(id)) : order;

    const cardsHtml = visibleIds
      .map((qid) => {
        const q = ALL_QUESTIONS_MAP[qid];
        const idxInExam = order.indexOf(qid) + 1;
        return renderQuestionCardHtml(q, {
          contextKey: "exam",
          displayNum: idxInExam,
          chosenAnswer: ansMap[qid],
          isRevealed: Boolean(revMap[qid]),
          hasOwnScript: true,
          sourceTag: q.sourceLabel,
          passageInfo: q.passageZh
            ? {
                passageTitleZh: q.passageTitleZh,
                passageZh: q.passageZh,
                passagePy: q.passagePy,
                passageVi: q.passageVi
              }
            : null
        });
      })
      .join("");

    return `
      <section class="exam-scoreboard" aria-label="Bảng điểm thi thử tổng hợp">
        <div>
          <span class="kicker-pill" style="background:rgba(255,255,255,0.18);">ĐỀ THI THỬ TỔNG HỢP NGẪU NHIÊN • 32 CÂU</span>
          <h2 style="margin:8px 0 4px; font-size:1.4rem;">Phòng Thi Nghe Bài 53 (Thang điểm 100)</h2>
          <p style="margin:0; font-size:0.88rem; opacity:0.88;">
            Tổng hợp ngẫu nhiên toàn bộ câu hỏi Phần 1, Phần 2, Phần 3.1, Phần 3.2 và Phần 3.3. Mỗi câu đúng tương ứng <strong>3.125 điểm</strong>.
          </p>
          <div class="exam-meta-badges">
            <span class="exam-pill">Đã làm: ${answered}/${total} câu (${pct}%)</span>
            <span class="exam-pill">Đúng: ${correct} • Sai: ${wrong}</span>
            <span class="exam-pill">🏆 Kỷ lục cao nhất: ${state.exam.bestScore !== null ? `${state.exam.bestScore}/100` : "--/100"}</span>
          </div>
        </div>

        <div style="text-align:right;">
          <div style="font-size:0.78rem; text-transform:uppercase; letter-spacing:0.05em; opacity:0.82;">Điểm bài thi hiện tại</div>
          <div class="exam-score-big">
            <span class="exam-score-number">${score100}</span>
            <span class="exam-score-max">/ 100 điểm</span>
          </div>
          <div style="margin-top:10px; display:flex; gap:8px; justify-content:flex-end; flex-wrap:wrap;">
            <button type="button" class="btn btn-primary" data-action="new-shuffled-exam">
              🔀 Đảo đề mới (32 câu)
            </button>
          </div>
        </div>
      </section>

      ${
        retryIds
          ? `<div class="retry-active-banner" style="margin-bottom:18px;">
              <span>🎯 Đang lọc riêng <strong>${retryIds.length} câu làm sai</strong> trong đề thi thử hiện tại.</span>
              <button type="button" class="btn btn-ghost" data-action="exit-retry-mode" data-context="exam">
                📋 Xem toàn bộ 32 câu đề thi
              </button>
            </div>`
          : ""
      }

      <div class="questions-list">${cardsHtml}</div>

      <div class="section-footer-card">
        <div class="footer-summary-text">
          <strong>${
            answered === total && wrong === 0
              ? "🏆 Tuyệt đỉnh! Bạn đạt 100/100 điểm tuyệt đối!"
              : `Kết quả hiện tại: ${score100}/100 điểm (Đúng ${correct}/${total} câu)`
          }</strong>
          <span>${
            wrong > 0
              ? `Bạn có ${wrong} câu sai — Hãy bấm "Chỉ làm lại các câu sai" để sửa triệt để lỗi sai, hoặc "Đảo đề mới" để thi lượt khác.`
              : "Điểm cao nhất được tự động lưu vào kỷ lục trên máy của bạn."
          }</span>
        </div>
        <div class="footer-btn-group">
          ${
            retryIds
              ? `<button type="button" class="btn btn-secondary" data-action="exit-retry-mode" data-context="exam">
                  📋 Xem tất cả 32 câu
                </button>`
              : ""
          }
          <button type="button" class="btn btn-primary"
            data-action="retry-wrong-only"
            data-context="exam"
            ${wrong > 0 ? "" : "disabled"}>
            🔄 Chỉ làm lại các câu sai ${wrong > 0 ? `(${wrong} câu)` : ""}
          </button>
          <button type="button" class="btn btn-navy" data-action="new-shuffled-exam">
            🔀 Đảo đề thi mới
          </button>
        </div>
      </div>
    `;
  }

  // Render Tab 7: Từ vựng Flashcard & Bảng "Từ khóa bắt đáp án nhanh"
  function renderVocabAndTrapsSection() {
    const allVocab = DATA.vocabulary;
    const masteredVocabCount = allVocab.filter((v) => state.masteredVocab[v.id]).length;
    const q = uiState.vocabSearch.trim().toLowerCase();

    const filteredVocab = allVocab.filter((v) => {
      if (uiState.vocabFilter === "mastered" && !state.masteredVocab[v.id]) return false;
      if (uiState.vocabFilter === "unmastered" && state.masteredVocab[v.id]) return false;
      if (!q) return true;
      return (
        v.zh.toLowerCase().includes(q) ||
        v.py.toLowerCase().includes(q) ||
        v.vi.toLowerCase().includes(q)
      );
    });

    const vocabCardsHtml = filteredVocab.length
      ? filteredVocab
          .map((v) => {
            const isFlipped = Boolean(uiState.flippedVocab[v.id]);
            const isMastered = Boolean(state.masteredVocab[v.id]);
            const audId = `aud_voc_${v.id}`;

            return `
              <div class="vocab-card ${isFlipped ? "is-flipped" : ""} ${isMastered ? "is-mastered" : ""}"
                data-action="flip-vocab-card" data-vid="${escapeHtml(v.id)}" tabindex="0" role="button"
                aria-label="Thẻ từ vựng ${escapeHtml(v.zh)}">
                <div class="vocab-card-inner">
                  <div class="vocab-face vocab-face-front">
                    <div style="display:flex; justify-content:space-between; align-items:center;">
                      <span class="vocab-pos">${escapeHtml(v.pos)}</span>
                      <button type="button" class="btn btn-ghost btn-audio" style="padding:3px 9px; min-height:28px;"
                        data-action="play-raw-zh"
                        data-zh="${escapeHtml(v.zh)}"
                        data-audio-id="${escapeHtml(audId)}"
                        data-default-icon="🔊"
                        data-default-label=""
                        data-active-label="">
                        <span class="audio-btn-icon">🔊</span>
                        <span class="audio-btn-label"></span>
                      </button>
                    </div>
                    <div class="vocab-word-center">
                      <div class="vocab-hanzi">${escapeHtml(v.zh)}</div>
                      <span class="pinyin-line" style="font-size:0.95rem; margin-top:4px;">${escapeHtml(v.py)}</span>
                    </div>
                    <div style="display:flex; justify-content:space-between; align-items:center; font-size:0.75rem; color:var(--ink-muted);">
                      <span>${isMastered ? "✓ Đã thuộc" : "Chạm để lật nghĩa"}</span>
                      <span>🔄</span>
                    </div>
                  </div>

                  <div class="vocab-face vocab-face-back">
                    <div>
                      <div style="display:flex; justify-content:space-between; align-items:baseline; gap:6px;">
                        <strong class="zh-text" style="font-size:1.1rem;">${escapeHtml(v.zh)}</strong>
                        <span style="font-size:0.84rem; color:var(--primary); font-weight:600;">${escapeHtml(v.py)}</span>
                      </div>
                      <div class="vocab-meaning" style="margin-top:4px;">${escapeHtml(v.vi)}</div>
                    </div>
                    <div class="vocab-example">
                      <div class="zh-text" style="font-weight:500;">${escapeHtml(v.exampleZh)}</div>
                      <div style="margin-top:2px; color:var(--ink-muted);">${escapeHtml(v.exampleVi)}</div>
                    </div>
                    <div style="display:flex; justify-content:space-between; align-items:center;">
                      <button type="button" class="btn btn-ghost" style="padding:3px 10px; min-height:28px; font-size:0.76rem;"
                        data-action="play-raw-zh"
                        data-zh="${escapeHtml(v.exampleZh)}"
                        data-audio-id="${escapeHtml(audId + "_ex")}"
                        data-default-icon="▶"
                        data-default-label="Nghe câu mẫu"
                        data-active-label="Đang đọc...">
                        <span class="audio-btn-icon">▶</span>
                        <span class="audio-btn-label">Nghe câu mẫu</span>
                      </button>
                      <button type="button" class="btn ${isMastered ? "btn-secondary" : "btn-primary"}"
                        style="padding:3px 10px; min-height:28px; font-size:0.76rem;"
                        data-action="toggle-master-vocab" data-vid="${escapeHtml(v.id)}">
                        ${isMastered ? "✓ Đã thuộc" : "⭐ Đánh dấu thuộc"}
                      </button>
                    </div>
                  </div>
                </div>
              </div>`;
          })
          .join("")
      : `<div class="section-hero" style="grid-column:1/-1; text-align:center;">Không tìm thấy từ vựng phù hợp với bộ lọc hiện tại.</div>`;

    const filteredTraps = DATA.trapTips.filter((t) => {
      if (uiState.trapFilter === "all") return true;
      return t.section.startsWith(uiState.trapFilter);
    });

    const trapRowsHtml = filteredTraps
      .map((row, idx) => {
        const audId = `aud_trap_${idx}`;
        return `
          <tr>
            <td>
              <span class="section-badge" style="margin:0;">${escapeHtml(row.section)}</span>
              <div style="font-size:0.8rem; font-weight:600; color:var(--ink-muted); margin-top:4px;">${escapeHtml(row.ref)}</div>
            </td>
            <td>
              <div style="display:flex; align-items:flex-start; justify-content:space-between; gap:8px;">
                <div>
                  <div class="trigger-phrase">${escapeHtml(row.triggerZh)}</div>
                  <span class="pinyin-line">${escapeHtml(row.triggerPy)}</span>
                </div>
                <button type="button" class="btn btn-ghost btn-audio" style="padding:3px 8px; min-height:28px; flex-shrink:0;"
                  data-action="play-raw-zh"
                  data-zh="${escapeHtml(row.triggerZh.replace(/\s*\/\s*/g, "。") )}"
                  data-audio-id="${escapeHtml(audId)}"
                  data-default-icon="🔊"
                  data-default-label=""
                  data-active-label="">
                  <span class="audio-btn-icon">🔊</span>
                  <span class="audio-btn-label"></span>
                </button>
              </div>
            </td>
            <td>
              <div class="answer-phrase">${escapeHtml(row.answerZh)}</div>
              <div style="font-size:0.84rem; color:var(--ink-secondary); margin-top:2px;">${escapeHtml(row.answerVi)}</div>
            </td>
            <td style="color:var(--ink-secondary); line-height:1.5;">
              ${escapeHtml(row.trapNote)}
            </td>
          </tr>`;
      })
      .join("");

    return `
      <section class="section-hero">
        <div class="section-hero-top">
          <div>
            <span class="section-badge">Sổ tay ôn thi tốc hành</span>
            <h2 class="section-title">Flashcard Từ Vựng &amp; Bảng Từ Khóa Bắt Đáp Án Nhanh</h2>
            <p class="section-desc">
              Nắm chắc <strong>${allVocab.length} từ/cụm từ cốt lõi</strong> xuất hiện trong băng nghe Bài 53 và bảng <strong>Mẹo bắt từ khóa — tránh bẫy đồng âm, suy diễn</strong>.
            </p>
          </div>
          <div class="section-score-pills">
            <span class="score-pill correct">Từ vựng đã thuộc: <strong>${masteredVocabCount}/${allVocab.length}</strong></span>
          </div>
        </div>
      </section>

      <div class="vocab-toolbar">
        <input type="search" class="search-input" id="vocab-search-input"
          placeholder="🔍 Tìm chữ Hán, Pinyin hoặc nghĩa tiếng Việt..."
          value="${escapeHtml(uiState.vocabSearch)}" />
        <div class="filter-pills">
          <button type="button" class="filter-pill ${uiState.vocabFilter === "all" ? "active" : ""}"
            data-action="filter-vocab" data-filter="all">Tất cả (${allVocab.length})</button>
          <button type="button" class="filter-pill ${uiState.vocabFilter === "unmastered" ? "active" : ""}"
            data-action="filter-vocab" data-filter="unmastered">Chưa thuộc (${allVocab.length - masteredVocabCount})</button>
          <button type="button" class="filter-pill ${uiState.vocabFilter === "mastered" ? "active" : ""}"
            data-action="filter-vocab" data-filter="mastered">Đã thuộc (${masteredVocabCount})</button>
        </div>
      </div>

      <div class="vocab-grid" id="vocab-grid-container">
        ${vocabCardsHtml}
      </div>

      <section class="trap-section-card" aria-label="Bảng từ khóa bắt đáp án nhanh">
        <div style="display:flex; align-items:center; justify-content:space-between; gap:12px; flex-wrap:wrap;">
          <div>
            <span class="section-badge">Bí kíp phòng thi</span>
            <h3 style="margin:0; font-size:1.22rem;">⚡ Bảng "Từ khóa bắt đáp án nhanh &amp; Tránh bẫy đề thi"</h3>
            <p style="margin:4px 0 0; font-size:0.88rem; color:var(--ink-secondary);">
              Hễ nghe thấy cụm từ khóa ở cột bên trái → đối chiếu ngay sang cách diễn đạt tương đương (paraphrase) ở cột đáp án.
            </p>
          </div>
          <div class="filter-pills">
            <button type="button" class="filter-pill ${uiState.trapFilter === "all" ? "active" : ""}"
              data-action="filter-trap" data-filter="all">Tất cả</button>
            <button type="button" class="filter-pill ${uiState.trapFilter === "Phần 1" ? "active" : ""}"
              data-action="filter-trap" data-filter="Phần 1">Phần 1</button>
            <button type="button" class="filter-pill ${uiState.trapFilter === "Phần 2" ? "active" : ""}"
              data-action="filter-trap" data-filter="Phần 2">Phần 2</button>
            <button type="button" class="filter-pill ${uiState.trapFilter === "Phần 3" ? "active" : ""}"
              data-action="filter-trap" data-filter="Phần 3">Phần 3.1 – 3.3</button>
          </div>
        </div>

        <div class="table-scroll">
          <table class="trap-table">
            <thead>
              <tr>
                <th style="width:115px;">Phần / Câu</th>
                <th style="width:28%;">Từ khóa nghe trong băng</th>
                <th style="width:26%;">Đáp án đúng tương ứng</th>
                <th>Phân tích &amp; Bẫy cần tránh</th>
              </tr>
            </thead>
            <tbody>
              ${trapRowsHtml}
            </tbody>
          </table>
        </div>
      </section>
    `;
  }

  function renderActiveTab() {
    const mainEl = document.getElementById("app-main");
    if (!mainEl) return;

    const tab = state.settings.activeTab;
    if (tab === "part1" || tab === "part2" || tab === "part3_1" || tab === "part3_3") {
      mainEl.innerHTML = renderStandardQuizSection(tab);
    } else if (tab === "part3_2") {
      mainEl.innerHTML = renderPart32Section();
    } else if (tab === "exam") {
      mainEl.innerHTML = renderMockExamSection();
    } else if (tab === "vocab") {
      mainEl.innerHTML = renderVocabAndTrapsSection();
    } else {
      mainEl.innerHTML = renderStandardQuizSection("part1");
    }

    // Gắn lại sự kiện tìm kiếm từ vựng nếu đang ở tab vocab
    const searchInput = document.getElementById("vocab-search-input");
    if (searchInput) {
      searchInput.addEventListener("input", (e) => {
        uiState.vocabSearch = e.target.value;
        const pos = e.target.selectionStart;
        renderActiveTab();
        const nextInput = document.getElementById("vocab-search-input");
        if (nextInput) {
          nextInput.focus();
          nextInput.setSelectionRange(pos, pos);
        }
      });
    }

    // Đồng bộ tốc độ phát cho trình phát đoạn văn <audio> vừa render
    document.querySelectorAll(".passage-native-audio").forEach((audioEl) => {
      const rate = Number(state.settings.speechRate) || 1;
      audioEl.playbackRate = rate;
      audioEl.defaultPlaybackRate = rate;
      audioEl.addEventListener("play", () => {
        stopSpeech();
        pauseOtherInlineAudios(audioEl);
        audioEl.playbackRate = Number(state.settings.speechRate) || 1;
      });
    });
  }

  // --------------------------------------------------------------------------
  // 7. Xử lý Sự kiện Tương tác Người dùng
  // --------------------------------------------------------------------------
  function findQuestionByContext(contextKey, qid) {
    if (contextKey === "exam") {
      return ALL_QUESTIONS_MAP[qid] || null;
    }
    const sec = DATA[contextKey];
    if (!sec || !sec.questions) return null;
    return sec.questions.find((item) => item.id === qid) || null;
  }

  function handleSelectOption(contextKey, qid, choice) {
    const q = findQuestionByContext(contextKey, qid);
    if (!q) return;

    if (contextKey === "exam") {
      if (state.exam.answers[qid]) return;
      state.exam.answers[qid] = choice;

      // Cập nhật kỷ lục điểm cao nhất thang 100 ngay lập tức
      let correctCount = 0;
      let answeredCount = 0;
      state.exam.order.forEach((id) => {
        const ans = state.exam.answers[id];
        if (ans) {
          answeredCount++;
          if (ans === ALL_QUESTIONS_MAP[id].correct) correctCount++;
        }
      });
      const currentScore = formatScore100(correctCount, state.exam.order.length);
      if (state.exam.bestScore === null || currentScore > state.exam.bestScore) {
        state.exam.bestScore = currentScore;
        state.exam.bestCorrect = correctCount;
      }
      if (answeredCount === state.exam.order.length) {
        state.exam.attempts = (state.exam.attempts || 0) + 1;
      }
    } else {
      if (state.answers[contextKey][qid]) return;
      state.answers[contextKey][qid] = choice;
    }

    playSfx(choice === q.correct ? "correct" : "wrong");
    saveState();
    updateGlobalStatsUI();

    // Chỉ cập nhật lại thẻ câu hỏi hoặc toàn section để giữ vị trí cuộn mượt mà
    const scrollY = window.scrollY;
    renderActiveTab();
    window.scrollTo({ top: scrollY });
  }

  function handleRetryWrongOnly(contextKey) {
    stopSpeech();
    if (contextKey === "exam") {
      const wrongIds = state.exam.order.filter((id) => {
        const ans = state.exam.answers[id];
        return ans && ans !== ALL_QUESTIONS_MAP[id].correct;
      });
      if (wrongIds.length === 0) return;
      wrongIds.forEach((id) => {
        delete state.exam.answers[id];
        delete state.exam.revealed[id];
      });
      state.retryFilter.exam = wrongIds;
    } else {
      const stats = getSectionStats(contextKey);
      if (stats.wrongIds.length === 0) return;
      stats.wrongIds.forEach((id) => {
        delete state.answers[contextKey][id];
        delete state.revealed[id];
      });
      state.retryFilter[contextKey] = stats.wrongIds;
    }

    saveState();
    updateGlobalStatsUI();
    renderActiveTab();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function handleResetSection(contextKey) {
    stopSpeech();
    state.answers[contextKey] = {};
    state.retryFilter[contextKey] = null;
    const sec = DATA[contextKey];
    if (sec && sec.questions) {
      sec.questions.forEach((q) => delete state.revealed[q.id]);
    }
    delete state.revealed[`passage_${contextKey}`];
    saveState();
    updateGlobalStatsUI();
    renderActiveTab();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function bindEvents() {
    // 1. Công tắc Pinyin
    document.getElementById("btn-toggle-pinyin")?.addEventListener("click", () => {
      state.settings.showPinyin = !state.settings.showPinyin;
      saveState();
      syncSettingsUI();
    });

    // 2. Công tắc Dịch đề luôn
    document.getElementById("btn-toggle-qvi")?.addEventListener("click", () => {
      state.settings.showQuestionViAlways = !state.settings.showQuestionViAlways;
      saveState();
      syncSettingsUI();
    });

    // 3. Tốc độ đọc (0.75x Chậm / 1.0x Chuẩn)
    document.querySelectorAll(".speed-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const nextRate = Number(btn.dataset.rate) || 1;
        state.settings.speechRate = nextRate;
        saveState();
        syncSettingsUI();
      });
    });

    // 4. Nút Dừng đọc toàn cục
    document.getElementById("btn-global-stop")?.addEventListener("click", () => {
      stopSpeech();
    });

    // 5. Nút Hiệu ứng âm thanh
    document.getElementById("btn-toggle-sfx")?.addEventListener("click", () => {
      state.settings.sfxEnabled = !state.settings.sfxEnabled;
      if (state.settings.sfxEnabled) playSfx("flip");
      saveState();
      syncSettingsUI();
    });

    // 6. Khay tải file MP3 bài học tùy chọn
    const btnMp3 = document.getElementById("btn-toggle-mp3");
    const mp3Drawer = document.getElementById("mp3-drawer");
    const mp3Input = document.getElementById("mp3-file-input");
    const mp3Player = document.getElementById("local-mp3-player");
    let currentObjectUrl = null;

    btnMp3?.addEventListener("click", () => {
      const willOpen = mp3Drawer.classList.contains("hidden");
      mp3Drawer.classList.toggle("hidden", !willOpen);
      btnMp3.classList.toggle("active", willOpen);
      btnMp3.setAttribute("aria-expanded", String(willOpen));
    });

    mp3Input?.addEventListener("change", (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file || !mp3Player) return;
      if (currentObjectUrl) URL.revokeObjectURL(currentObjectUrl);
      currentObjectUrl = URL.createObjectURL(file);
      mp3Player.src = currentObjectUrl;
      mp3Player.play().catch(() => {});
    });

    // 7. Chuyển đổi Navigation Tabs (hỗ trợ cả phím mũi tên Trái/Phải chuẩn A11y)
    const tablist = document.getElementById("main-tablist");
    tablist?.addEventListener("click", (e) => {
      const tabBtn = e.target.closest(".nav-tab");
      if (!tabBtn) return;
      const targetTab = tabBtn.dataset.tab;
      if (!targetTab || targetTab === state.settings.activeTab) return;
      stopSpeech();
      state.settings.activeTab = targetTab;
      saveState();
      syncSettingsUI();
      renderActiveTab();
      window.scrollTo({ top: 0, behavior: "smooth" });
    });

    tablist?.addEventListener("keydown", (e) => {
      if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
      const tabs = Array.from(tablist.querySelectorAll(".nav-tab"));
      const idx = tabs.indexOf(document.activeElement);
      if (idx === -1) return;
      e.preventDefault();
      const nextIdx = e.key === "ArrowRight" ? (idx + 1) % tabs.length : (idx - 1 + tabs.length) % tabs.length;
      tabs[nextIdx].focus();
      tabs[nextIdx].click();
    });

    // 8. Hộp thoại Đặt lại tiến độ (<dialog>)
    const resetDialog = document.getElementById("reset-dialog");
    document.getElementById("btn-open-reset")?.addEventListener("click", () => {
      if (resetDialog && typeof resetDialog.showModal === "function") {
        resetDialog.showModal();
      }
    });
    document.getElementById("btn-cancel-reset")?.addEventListener("click", () => {
      resetDialog?.close();
    });
    // Đóng dialog khi bấm ra ngoài backdrop
    resetDialog?.addEventListener("click", (e) => {
      if (e.target === resetDialog) resetDialog.close();
    });

    document.getElementById("btn-reset-answers")?.addEventListener("click", () => {
      stopSpeech();
      const bestScore = state.exam.bestScore;
      const bestCorrect = state.exam.bestCorrect;
      const attempts = state.exam.attempts;
      const savedSettings = { ...state.settings };
      state = createDefaultState();
      state.settings = savedSettings;
      state.exam.bestScore = bestScore;
      state.exam.bestCorrect = bestCorrect;
      state.exam.attempts = attempts;
      saveState();
      updateGlobalStatsUI();
      renderActiveTab();
      resetDialog?.close();
    });

    document.getElementById("btn-reset-all")?.addEventListener("click", () => {
      stopSpeech();
      state = createDefaultState();
      saveState();
      syncSettingsUI();
      updateGlobalStatsUI();
      renderActiveTab();
      resetDialog?.close();
    });

    // 9. Event Delegation trên vùng nội dung chính (#app-main)
    const mainEl = document.getElementById("app-main");
    mainEl?.addEventListener("click", (e) => {
      const actionEl = e.target.closest("[data-action]");
      if (!actionEl) return;

      const action = actionEl.dataset.action;

      if (action === "select-option") {
        handleSelectOption(
          actionEl.dataset.context,
          actionEl.dataset.qid,
          actionEl.dataset.choice
        );
      } else if (action === "play-question-audio") {
        e.stopPropagation();
        const contextKey = actionEl.dataset.context;
        const qid = actionEl.dataset.qid;
        const mode = actionEl.dataset.mode;
        const btnId = actionEl.dataset.audioId;
        const q = findQuestionByContext(contextKey, qid);
        if (!q) return;
        const passageZh =
          q.passageZh || (DATA[contextKey] && DATA[contextKey].passageZh) || null;
        const segments = buildQuestionAudioSegments(q, mode, passageZh);
        const secOverride = contextKey === "exam" ? q.sectionKey : contextKey;
        const mp3Url = resolveQuestionMp3Url(q, mode, secOverride);
        if (mp3Url) {
          playMp3Clip(mp3Url, btnId, segments);
        } else {
          speakSegments(segments, btnId);
        }
      } else if (action === "play-passage") {
        const secId = actionEl.dataset.section;
        const sec = DATA[secId];
        if (!sec || !sec.passageZh) return;
        playMp3Clip(
          `audio/${secId}_passage.mp3`,
          actionEl.dataset.audioId,
          [{ text: sec.passageZh, role: "N", pauseAfterMs: 300 }]
        );
      } else if (action === "play-mp3-or-zh") {
        e.stopPropagation();
        const mp3Url = actionEl.dataset.mp3;
        const text = actionEl.dataset.zh;
        const fallback = text ? [{ text, role: "N", pauseAfterMs: 200 }] : [];
        if (mp3Url) {
          playMp3Clip(mp3Url, actionEl.dataset.audioId, fallback);
        } else if (fallback.length) {
          speakSegments(fallback, actionEl.dataset.audioId);
        }
      } else if (action === "play-raw-zh") {
        e.stopPropagation();
        const text = actionEl.dataset.zh;
        if (!text) return;
        speakSegments([{ text, role: "N", pauseAfterMs: 200 }], actionEl.dataset.audioId);
      } else if (action === "reveal-question-script") {
        const contextKey = actionEl.dataset.context;
        const qid = actionEl.dataset.qid;
        if (contextKey === "exam") {
          state.exam.revealed[qid] = true;
        } else {
          state.revealed[qid] = true;
        }
        saveState();
        const y = window.scrollY;
        renderActiveTab();
        window.scrollTo({ top: y });
      } else if (action === "toggle-passage-script") {
        const key = actionEl.dataset.key;
        state.revealed[key] = !state.revealed[key];
        saveState();
        const y = window.scrollY;
        renderActiveTab();
        window.scrollTo({ top: y });
      } else if (action === "retry-wrong-only") {
        handleRetryWrongOnly(actionEl.dataset.context);
      } else if (action === "exit-retry-mode") {
        const ctx = actionEl.dataset.context;
        state.retryFilter[ctx] = null;
        saveState();
        renderActiveTab();
      } else if (action === "reset-section") {
        handleResetSection(actionEl.dataset.context);
      } else if (action === "toggle-p32-hint") {
        const cid = actionEl.dataset.cid;
        uiState.showHint32[cid] = !uiState.showHint32[cid];
        const y = window.scrollY;
        renderActiveTab();
        window.scrollTo({ top: y });
      } else if (action === "toggle-p32-model") {
        const cid = actionEl.dataset.cid;
        uiState.showModel32[cid] = !uiState.showModel32[cid];
        const y = window.scrollY;
        renderActiveTab();
        window.scrollTo({ top: y });
      } else if (action === "check-one-p32") {
        checkSinglePart32Card(actionEl.dataset.cid);
      } else if (action === "clear-one-p32") {
        const cid = actionEl.dataset.cid;
        delete state.typing32.essayInputs[cid];
        delete state.typing32.essayChecked[cid];
        delete uiState.showModel32[cid];
        saveState();
        updateGlobalStatsUI();
        const y = window.scrollY;
        renderActiveTab();
        window.scrollTo({ top: y });
        document.getElementById(`textarea-${cid}`)?.focus();
      } else if (action === "check-all-p32") {
        let allCorrect = true;
        let anyHit = false;
        DATA.part3_2.essayCards.forEach((card) => {
          state.typing32.essayChecked[card.id] = true;
          const ev = evaluatePart32Typing(card);
          if (ev.status !== "correct") allCorrect = false;
          if (ev.hitCount > 0) anyHit = true;
        });
        playSfx(allCorrect ? "correct" : anyHit ? "flip" : "wrong");
        saveState();
        updateGlobalStatsUI();
        const y = window.scrollY;
        renderActiveTab();
        window.scrollTo({ top: y });
      } else if (action === "reset-part32-typing") {
        stopSpeech();
        state.typing32.essayInputs = {};
        state.typing32.essayChecked = {};
        uiState.showHint32 = {};
        uiState.showModel32 = {};
        saveState();
        updateGlobalStatsUI();
        renderActiveTab();
        window.scrollTo({ top: 0, behavior: "smooth" });
        setTimeout(() => {
          document.getElementById("textarea-p32_e1")?.focus();
        }, 120);
      } else if (action === "new-shuffled-exam") {
        startNewShuffledExam();
      } else if (action === "flip-vocab-card") {
        const vid = actionEl.dataset.vid;
        uiState.flippedVocab[vid] = !uiState.flippedVocab[vid];
        playSfx("flip");
        actionEl.classList.toggle("is-flipped", Boolean(uiState.flippedVocab[vid]));
      } else if (action === "toggle-master-vocab") {
        e.stopPropagation();
        const vid = actionEl.dataset.vid;
        state.masteredVocab[vid] = !state.masteredVocab[vid];
        if (state.masteredVocab[vid]) playSfx("correct");
        saveState();
        const y = window.scrollY;
        renderActiveTab();
        window.scrollTo({ top: y });
      } else if (action === "filter-vocab") {
        uiState.vocabFilter = actionEl.dataset.filter;
        const y = window.scrollY;
        renderActiveTab();
        window.scrollTo({ top: y });
      } else if (action === "filter-trap") {
        uiState.trapFilter = actionEl.dataset.filter;
        const y = window.scrollY;
        renderActiveTab();
        window.scrollTo({ top: y });
      }
    });

    // Chấm điểm thông minh 1 câu tự luận Phần 3.2 (hỗ trợ cả click nút & phím Enter)
    function checkSinglePart32Card(cid, keepFocus) {
      const card = DATA.part3_2.essayCards.find((c) => c.id === cid);
      if (!card) return;
      const liveTextarea = document.getElementById(`textarea-${cid}`);
      if (liveTextarea) {
        state.typing32.essayInputs[cid] = liveTextarea.value;
      }
      state.typing32.essayChecked[cid] = true;
      const ev = evaluatePart32Typing(card);
      playSfx(ev.status === "correct" ? "correct" : ev.status === "partial" ? "flip" : "wrong");
      saveState();
      updateGlobalStatsUI();
      const y = window.scrollY;
      renderActiveTab();
      window.scrollTo({ top: y });
      if (keepFocus) {
        const nextBox = document.getElementById(`textarea-${cid}`);
        if (nextBox) {
          nextBox.focus();
          const len = nextBox.value.length;
          nextBox.setSelectionRange(len, len);
        }
      }
    }

    mainEl?.addEventListener("input", (e) => {
      const target = e.target;
      if (target.classList && target.classList.contains("essay-textarea")) {
        const cid = target.dataset.essayCard;
        if (cid) {
          state.typing32.essayInputs[cid] = target.value;
          saveState();
        }
      }
    });

    mainEl?.addEventListener("keydown", (e) => {
      // Nhấn Enter trong ô gõ Phần 3.2 để nộp & kiểm tra đáp án ngay (Shift+Enter để xuống dòng, bỏ qua khi đang gõ IME)
      if (
        e.key === "Enter" &&
        !e.shiftKey &&
        !e.isComposing &&
        e.target.classList &&
        e.target.classList.contains("essay-textarea")
      ) {
        e.preventDefault();
        const cid = e.target.dataset.essayCard;
        if (cid) checkSinglePart32Card(cid, true);
        return;
      }

      if (e.key !== "Enter" && e.key !== " ") return;
      const vocabCard = e.target.closest('[data-action="flip-vocab-card"]');
      if (vocabCard && e.target === vocabCard) {
        e.preventDefault();
        vocabCard.click();
      }
    });
  }

  // --------------------------------------------------------------------------
  // 8. Khởi chạy ứng dụng
  // --------------------------------------------------------------------------
  function init() {
    syncSettingsUI();
    updateGlobalStatsUI();
    renderActiveTab();
    bindEvents();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
