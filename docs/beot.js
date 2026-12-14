(() => {
  "use strict";

  const SHOTS = [
    {
      src: "images/shots-v201/v201-home-hanji.png",
      width: 1280,
      height: 860,
      mode: "desktop",
      title: "프로젝트 홈 · 한지 테마",
      desc: "승인 대기 건수, 최근 7일 진척률, 팀원별 실적과 에이전트 접속 상태를 한눈에 살핍니다.",
      alt: "한지 테마로 본 프로젝트 대시보드 화면"
    },
    {
      src: "images/shots-v201/v201-tasks-hanji.png",
      width: 1280,
      height: 860,
      mode: "desktop",
      title: "일 목록 · 흐름·목록·칸반·타임라인",
      desc: "검토 대기, 진행 중, 대기 상태의 일을 담당자와 마감일 기준으로 정리하고 네 가지 보기로 전환합니다.",
      alt: "담당자와 진행 상태를 정리한 일 목록 화면"
    },
    {
      src: "images/shots-v201/v201-review-hanji.png",
      width: 1280,
      height: 860,
      mode: "desktop",
      title: "검토 · 승인 레일",
      desc: "제출 → 1차 검토 → 최종 검토(사람 차례) → 병합 4단 레일과 우측 상세 패널에서 승인·반려를 결정합니다.",
      alt: "제출한 변경과 4단계 승인 레일을 보여 주는 검토 화면"
    },
    {
      src: "images/shots-v201/v201-chat-hanji.png",
      width: 1280,
      height: 860,
      mode: "desktop",
      title: "팀 대화 · 채널과 에이전트 호출",
      desc: "# 전체 채널에서 제출 알림을 열어 바로 승인·반려하고, @닉네임으로 내 에이전트에 지시합니다.",
      alt: "팀 채널과 제출 알림이 표시되는 대화 화면"
    },
    {
      src: "images/shots-v201/v201-home-byeoru.png",
      width: 1280,
      height: 860,
      mode: "desktop",
      title: "벼루 테마 · 다크 모드 대시보드",
      desc: "눈의 피로를 줄이는 깊은 먹돌 바탕과 차분한 옥색 강조 버튼으로 야간 작업을 돕습니다.",
      alt: "벼루 다크 테마를 적용한 프로젝트 대시보드 화면"
    },
    {
      src: "images/shots-v201/v201-mobile-meok.png",
      width: 375,
      height: 812,
      mode: "mobile",
      title: "모바일 · 먹 테마 반응형 보기",
      desc: "좁은 스마트폰 화면에 맞춘 하단 탐색 바와 고대비 먹 테마로 이동 중에도 현황을 확인합니다.",
      alt: "모바일 화면에 맞춘 먹 테마 프로젝트 대시보드"
    }
  ];

  const WORKFLOW_STATES = [
    {
      state: "assigned",
      status: "배정 완료 · 작업 준비",
      note: "리더가 계획서에서 #024 일을 지수에게 배정했습니다.",
      humanText: "아직 제출 전 (작업 대기)",
      checks: ["idle", "idle", "idle"],
      rail: [
        { cls: "", sub: "대기" },
        { cls: "", sub: "기다림" },
        { cls: "is-human", sub: "사람 차례" },
        { cls: "", sub: "기다림" }
      ],
      showApprove: false,
      showReject: false,
      showReset: false
    },
    {
      state: "working",
      status: "작업 · 팀원 PC 검사 통과",
      note: "지수의 Codex가 member/jisu/calendar 가지에서 수정 후 제출했습니다.",
      humanText: "리더 PC 재검사 진행 중",
      checks: ["pass", "warn", "idle"],
      rail: [
        { cls: "is-done", sub: "완료" },
        { cls: "is-active", sub: "검사 중" },
        { cls: "is-human", sub: "사람 차례" },
        { cls: "", sub: "기다림" }
      ],
      showApprove: false,
      showReject: false,
      showReset: false
    },
    {
      state: "review",
      status: "최종 검토 · 사람 차례",
      note: "변경 내용을 확인한 뒤 승인 또는 반려를 결정하세요.",
      humanText: "사람의 최종 승인 대기 중",
      checks: ["pass", "pass", "warn"],
      rail: [
        { cls: "is-done", sub: "완료" },
        { cls: "is-done", sub: "통과" },
        { cls: "is-human is-active", sub: "사람 차례" },
        { cls: "", sub: "기다림" }
      ],
      showApprove: true,
      showReject: true,
      showReset: false
    },
    {
      state: "approved",
      status: "승인 완료 · main 병합됨",
      note: "확인한 커밋을 main에 합쳤습니다. 검토 중 새 커밋이 오면 다시 확인합니다.",
      humanText: "리더 최종 승인 완료",
      checks: ["pass", "pass", "pass"],
      rail: [
        { cls: "is-done", sub: "완료" },
        { cls: "is-done", sub: "통과" },
        { cls: "is-human is-done", sub: "승인됨" },
        { cls: "is-done", sub: "병합 완료" }
      ],
      showApprove: false,
      showReject: false,
      showReset: true
    }
  ];

  /* 1. 라이트(한지) / 다크(벼루) 테마 동기화 */
  const root = document.documentElement;
  const themeToggle = document.getElementById("theme-toggle");
  const themeToggleLabel = document.getElementById("theme-toggle-label");
  const heroViewport = document.getElementById("hero-viewport");
  const heroFrameTitle = document.getElementById("hero-frame-title");
  const heroThemeBtns = Array.from(document.querySelectorAll("[data-hero-theme]"));
  const mediaDark = window.matchMedia ? window.matchMedia("(prefers-color-scheme: dark)") : null;

  function getEffectiveTheme() {
    if (root.dataset.theme === "dark" || root.dataset.theme === "light") {
      return root.dataset.theme;
    }
    return mediaDark && mediaDark.matches ? "dark" : "light";
  }

  function syncThemeUI(mode) {
    const isDark = mode === "dark";
    if (themeToggle) {
      themeToggle.setAttribute("aria-pressed", String(isDark));
    }
    if (themeToggleLabel) {
      themeToggleLabel.textContent = isDark ? "한지" : "벼루";
    }
    if (heroViewport) {
      heroViewport.dataset.preview = mode;
    }
    if (heroFrameTitle) {
      heroFrameTitle.textContent = isDark
        ? "벗 v2.4.2 · 프로젝트 대시보드 (벼루 테마)"
        : "벗 v2.4.2 · 프로젝트 대시보드 (한지 테마)";
    }
    heroThemeBtns.forEach((btn) => {
      btn.setAttribute("aria-pressed", String(btn.dataset.heroTheme === mode));
    });
  }

  function applyTheme(mode, persist) {
    root.dataset.theme = mode;
    if (persist) {
      try {
        localStorage.setItem("beot-theme", mode);
      } catch (_) {}
    }
    syncThemeUI(mode);
  }

  syncThemeUI(getEffectiveTheme());

  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      applyTheme(getEffectiveTheme() === "dark" ? "light" : "dark", true);
    });
  }

  heroThemeBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = btn.dataset.heroTheme;
      if (target === "light" || target === "dark") {
        applyTheme(target, true);
      }
    });
  });

  document.querySelectorAll("[data-apply-theme]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = btn.dataset.applyTheme;
      if (target === "light" || target === "dark") {
        applyTheme(target, true);
      }
    });
  });

  if (mediaDark && typeof mediaDark.addEventListener === "function") {
    mediaDark.addEventListener("change", () => {
      if (!root.dataset.theme) {
        syncThemeUI(getEffectiveTheme());
      }
    });
  }

  /* 2. 인터랙티브 승인 워크플로우 */
  const stepBtns = Array.from(document.querySelectorAll(".step-btn"));
  const ledgerCard = document.getElementById("ledger-card");
  const ledgerStatus = document.getElementById("ledger-status");
  const ledgerNote = document.getElementById("ledger-note");
  const checkHumanText = document.getElementById("check-human-text");
  const sealStamp = document.getElementById("seal-stamp");
  const btnApprove = document.getElementById("btn-approve");
  const btnReject = document.getElementById("btn-reject");
  const btnReset = document.getElementById("btn-reset");

  function setCheckItem(index, status) {
    const item = document.querySelector(`[data-check="${index}"]`);
    if (!item) return;
    item.classList.remove("is-pass", "is-warn");
    const mark = item.querySelector(".check-mark");
    if (status === "pass") {
      item.classList.add("is-pass");
      if (mark) mark.textContent = "✓";
    } else if (status === "warn") {
      item.classList.add("is-warn");
      if (mark) mark.textContent = "●";
    } else {
      if (mark) mark.textContent = "·";
    }
  }

  function renderWorkflowStep(stepIdx) {
    const cfg = WORKFLOW_STATES[stepIdx] || WORKFLOW_STATES[2];
    stepBtns.forEach((btn, idx) => {
      btn.setAttribute("aria-selected", String(idx === stepIdx));
    });
    if (!ledgerCard) return;
    ledgerCard.dataset.state = cfg.state;
    if (ledgerStatus) ledgerStatus.textContent = cfg.status;
    if (ledgerNote) ledgerNote.textContent = cfg.note;
    if (checkHumanText) checkHumanText.textContent = cfg.humanText;
    if (sealStamp) {
      sealStamp.innerHTML = "<span>최</span><span>종</span><span>승</span><span>인</span>";
    }
    cfg.checks.forEach((st, i) => setCheckItem(i, st));
    cfg.rail.forEach((node, i) => {
      const el = document.querySelector(`[data-rail="${i}"]`);
      const sub = document.querySelector(`[data-rail-sub="${i}"]`);
      if (el) el.className = `rail-node ${node.cls}`.trim();
      if (sub) sub.textContent = node.sub;
    });
    if (btnApprove) btnApprove.hidden = !cfg.showApprove;
    if (btnReject) btnReject.hidden = !cfg.showReject;
    if (btnReset) btnReset.hidden = !cfg.showReset;
  }

  function renderRejected() {
    stepBtns.forEach((btn, idx) => btn.setAttribute("aria-selected", String(idx === 2)));
    if (!ledgerCard) return;
    ledgerCard.dataset.state = "rejected";
    if (ledgerStatus) ledgerStatus.textContent = "반려됨 · 수정 요청";
    if (ledgerNote) ledgerNote.textContent = "의견과 함께 반려했습니다. 팀원 에이전트가 같은 가지에서 보완해 다시 제출합니다.";
    if (checkHumanText) checkHumanText.textContent = "반려 의견 전달됨 — 재제출 대기";
    if (sealStamp) {
      sealStamp.innerHTML = "<span>보</span><span>완</span><span>반</span><span>려</span>";
    }
    setCheckItem(0, "pass");
    setCheckItem(1, "pass");
    setCheckItem(2, "warn");
    const r2 = document.querySelector('[data-rail="2"]');
    const s2 = document.querySelector('[data-rail-sub="2"]');
    if (r2) r2.className = "rail-node is-human is-rejected";
    if (s2) s2.textContent = "반려됨";
    if (btnApprove) btnApprove.hidden = true;
    if (btnReject) btnReject.hidden = true;
    if (btnReset) btnReset.hidden = false;
  }

  stepBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const idx = Number(btn.dataset.step);
      if (!Number.isNaN(idx)) renderWorkflowStep(idx);
    });
  });

  if (btnApprove) btnApprove.addEventListener("click", () => renderWorkflowStep(3));
  if (btnReject) btnReject.addEventListener("click", renderRejected);
  if (btnReset) btnReset.addEventListener("click", () => renderWorkflowStep(2));

  /* 3. 화면 갤러리 + 라이트박스 */
  let currentShot = 0;
  const galleryTabs = Array.from(document.querySelectorAll(".gallery-tab"));
  const galleryThumbs = Array.from(document.querySelectorAll(".thumb-btn"));
  const galleryCanvas = document.getElementById("gallery-canvas");
  const galleryImg = document.getElementById("gallery-main-img");
  const galleryTitle = document.getElementById("gallery-title");
  const galleryDesc = document.getElementById("gallery-desc");
  const galleryPrev = document.getElementById("gallery-prev");
  const galleryNext = document.getElementById("gallery-next");
  const galleryZoom = document.getElementById("gallery-zoom");
  const heroZoomBtn = document.getElementById("hero-zoom-btn");

  const lightbox = document.getElementById("lightbox");
  const lbImg = document.getElementById("lb-img");
  const lbTitle = document.getElementById("lb-title");
  const lbDesc = document.getElementById("lb-desc");
  const lbRaw = document.getElementById("lb-raw");
  const lbPrev = document.getElementById("lb-prev");
  const lbNext = document.getElementById("lb-next");
  const lbClose = document.getElementById("lb-close");

  function selectShot(index) {
    currentShot = (index + SHOTS.length) % SHOTS.length;
    const shot = SHOTS[currentShot];
    if (galleryCanvas) galleryCanvas.dataset.mode = shot.mode;
    if (galleryImg) {
      galleryImg.src = shot.src;
      galleryImg.width = shot.width;
      galleryImg.height = shot.height;
      galleryImg.alt = shot.alt;
    }
    if (galleryTitle) galleryTitle.textContent = shot.title;
    if (galleryDesc) galleryDesc.textContent = shot.desc;

    galleryTabs.forEach((tab, idx) => {
      tab.setAttribute("aria-selected", String(idx === currentShot));
    });
    galleryThumbs.forEach((thumb, idx) => {
      thumb.setAttribute("aria-current", String(idx === currentShot));
    });

    if (lightbox && lightbox.open) {
      updateLightbox(currentShot);
    }
  }

  function updateLightbox(index) {
    const shot = SHOTS[(index + SHOTS.length) % SHOTS.length];
    if (lbImg) {
      lbImg.src = shot.src;
      lbImg.alt = shot.alt;
    }
    if (lbTitle) lbTitle.textContent = shot.title;
    if (lbDesc) lbDesc.textContent = shot.desc;
    if (lbRaw) lbRaw.href = shot.src;
  }

  function openLightbox(index) {
    selectShot(index);
    updateLightbox(currentShot);
    if (lightbox && typeof lightbox.showModal === "function") {
      lightbox.showModal();
    } else {
      window.open(SHOTS[currentShot].src, "_blank", "noopener");
    }
  }

  galleryTabs.forEach((tab) => {
    tab.addEventListener("click", () => selectShot(Number(tab.dataset.shot)));
  });
  galleryThumbs.forEach((thumb) => {
    thumb.addEventListener("click", () => selectShot(Number(thumb.dataset.shot)));
  });
  if (galleryPrev) galleryPrev.addEventListener("click", () => selectShot(currentShot - 1));
  if (galleryNext) galleryNext.addEventListener("click", () => selectShot(currentShot + 1));
  if (galleryZoom) galleryZoom.addEventListener("click", () => openLightbox(currentShot));
  if (galleryImg) galleryImg.addEventListener("click", () => openLightbox(currentShot));

  function openHeroLightbox() {
    const heroIdx = getEffectiveTheme() === "dark" ? 4 : 0;
    openLightbox(heroIdx);
  }
  if (heroZoomBtn) heroZoomBtn.addEventListener("click", openHeroLightbox);
  if (heroViewport) {
    heroViewport.addEventListener("click", openHeroLightbox);
    heroViewport.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openHeroLightbox();
      }
    });
  }

  document.querySelectorAll("[data-jump-shot]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const idx = Number(btn.dataset.jumpShot);
      selectShot(idx);
      const screensEl = document.getElementById("screens");
      if (screensEl) screensEl.scrollIntoView({ behavior: "smooth" });
    });
  });

  if (lbPrev) lbPrev.addEventListener("click", () => selectShot(currentShot - 1));
  if (lbNext) lbNext.addEventListener("click", () => selectShot(currentShot + 1));
  if (lbClose && lightbox) lbClose.addEventListener("click", () => lightbox.close());

  if (lightbox) {
    lightbox.addEventListener("click", (e) => {
      if (e.target === lightbox) lightbox.close();
    });
    lightbox.addEventListener("keydown", (e) => {
      if (e.key === "ArrowLeft") selectShot(currentShot - 1);
      if (e.key === "ArrowRight") selectShot(currentShot + 1);
    });
  }

  /* 4. PowerShell 합류 명령 복사 */
  const copyBtn = document.getElementById("copy-join-cmd");
  const joinCmdText = document.getElementById("join-cmd-text");
  if (copyBtn && joinCmdText) {
    copyBtn.addEventListener("click", async () => {
      const text = joinCmdText.textContent.trim();
      try {
        await navigator.clipboard.writeText(text);
        copyBtn.textContent = "복사됨 ✓";
      } catch (_) {
        copyBtn.textContent = "선택해 복사하세요";
      }
      window.setTimeout(() => {
        copyBtn.textContent = "명령 복사";
      }, 1800);
    });
  }
})();
