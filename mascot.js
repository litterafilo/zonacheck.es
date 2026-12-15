(function () {
  "use strict";

  var reducedMotion =
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  var PIN_SVG =
    '<svg viewBox="0 0 28 36" aria-hidden="true">' +
    '<path d="M14 33 C14 33 3 21.5 3 13.5 C3 7.2 7.8 2.5 14 2.5 C20.2 2.5 25 7.2 25 13.5 C25 21.5 14 33 14 33 Z" fill="#16803C" stroke="#09090B" stroke-width="2.4" stroke-linejoin="round" />' +
    '<circle cx="14" cy="13.5" r="4.6" fill="#FFFFFF" stroke="#09090B" stroke-width="2" />' +
    "</svg>";

  function buildMascotMarkup() {
    return (
      '<button type="button" class="zc-mascot-hit" aria-label="Mascota interactiva de ZonaCheck" title="¡Tócame!">' +
      '<svg class="zc-mascot-svg" viewBox="0 0 120 130" aria-hidden="true">' +
      '<ellipse class="zc-m-shadow" cx="60" cy="108" rx="20" ry="4" fill="rgba(15,23,42,0.22)" />' +
      '<g class="zc-m-dust" fill="#E2E8F0" stroke="#94A3B8" stroke-width="1.4">' +
      '  <circle cx="34" cy="107" r="4.5" />' +
      '  <circle cx="26" cy="103" r="3.2" />' +
      '  <circle cx="40" cy="109" r="2.8" />' +
      "</g>" +
      '<g class="zc-m-flip">' +
      '<g class="zc-m-rig">' +
      // Left leg + white vintage shoe
      '<g class="zc-m-leg-left">' +
      '  <path d="M51 86 C48 94 46 99 45 104" fill="none" stroke="#09090B" stroke-width="5.2" stroke-linecap="round" />' +
      '  <g transform="translate(30, 99)">' +
      '    <path d="M12 4 C8 4 3 7 3 11 C3 14.5 9 15.5 16.5 15.5 C21 15.5 23 13 22 9.5 C21 6.5 18 4 12 4 Z" fill="#FFFFFF" stroke="#09090B" stroke-width="2.2" stroke-linejoin="round" />' +
      '    <path d="M4.5 12.2 C10 13.8 17 13.8 21.5 12.2" fill="none" stroke="#09090B" stroke-width="1.5" stroke-linecap="round" />' +
      '    <path d="M12 4.5 C12 2.2 18.5 2.2 18.5 5.2" fill="#FFFFFF" stroke="#09090B" stroke-width="2" stroke-linecap="round" />' +
      "  </g>" +
      "</g>" +
      // Right leg + white vintage shoe
      '<g class="zc-m-leg-right">' +
      '  <path d="M68 85 C71 93 73 99 74 104" fill="none" stroke="#09090B" stroke-width="5.2" stroke-linecap="round" />' +
      '  <g transform="translate(65, 99)">' +
      '    <path d="M10 4 C14 4 19 7 19 11 C19 14.5 13 15.5 5.5 15.5 C1 15.5 -1 13 0 9.5 C1 6.5 4 4 10 4 Z" fill="#FFFFFF" stroke="#09090B" stroke-width="2.2" stroke-linejoin="round" />' +
      '    <path d="M17.5 12.2 C12 13.8 5 13.8 0.5 12.2" fill="none" stroke="#09090B" stroke-width="1.5" stroke-linecap="round" />' +
      '    <path d="M10 4.5 C10 2.2 3.5 2.2 3.5 5.2" fill="#FFFFFF" stroke="#09090B" stroke-width="2" stroke-linecap="round" />' +
      "  </g>" +
      "</g>" +
      // Right arm + white glove (normal)
      '<g class="zc-m-arm-right">' +
      '  <path d="M77 65 C89 65 95 72 91 83" fill="none" stroke="#09090B" stroke-width="5" stroke-linecap="round" />' +
      '  <g transform="translate(81, 79)">' +
      '    <path d="M6 2 C12 1 16 6 15 11 C14 15.5 8 17 4 14.5 C1 12.5 1 6 6 2 Z" fill="#FFFFFF" stroke="#09090B" stroke-width="2.1" stroke-linejoin="round" />' +
      '    <path d="M7 6 L9 10 M10 5.5 L11.5 9.5 M12.5 6.5 L13.5 10" fill="none" stroke="#09090B" stroke-width="1.3" stroke-linecap="round" />' +
      "  </g>" +
      "</g>" +
      // Right arm cheering (celebrate on CTA hover)
      '<g class="zc-m-arm-pose zc-m-arm-right-cheer">' +
      '  <path d="M78 64 C91 61 98 51 96 39" fill="none" stroke="#09090B" stroke-width="5" stroke-linecap="round" />' +
      '  <g transform="translate(89, 25)">' +
      '    <path d="M6 15 C2 14 1 10 3 7 C4 5.5 6 6 6.5 7 L7 2.5 C7.2 1 9.5 1 9.5 2.5 L9.8 6.5 L11.5 2.8 C12.2 1.4 14.3 2.2 13.7 3.8 L12.2 8 L14.5 5.6 C15.8 4.4 17.4 6 16 7.5 L13 12.5 C11.5 15 8.5 15.5 6 15 Z" fill="#FFFFFF" stroke="#09090B" stroke-width="2" stroke-linejoin="round" />' +
      "  </g>" +
      "</g>" +
      // Left arm pose 1: raised holding/spinning/dangling the green pin
      '<g class="zc-m-arm-left zc-m-arm-pose zc-m-arm-left-up">' +
      '  <path d="M40 66 C27 66 21 57 21 46" fill="none" stroke="#09090B" stroke-width="5" stroke-linecap="round" />' +
      '  <g transform="translate(11, 33)">' +
      '    <path d="M10 15 C5 15 3 11 4.5 7.5 C5.5 5.2 8 5.2 9 7 L9 1.8 C9 0.2 12 0.2 12 1.8 L12 7.2 C13.5 6.2 15.8 7 15.8 9 C17 9.5 17 12.5 15 14 C13.5 15.2 11.5 15 10 15 Z" fill="#FFFFFF" stroke="#09090B" stroke-width="2.1" stroke-linejoin="round" />' +
      '    <path d="M7.5 10.5 L8.5 13 M10.5 10.5 L11 13" fill="none" stroke="#09090B" stroke-width="1.2" stroke-linecap="round" />' +
      "  </g>" +
      '  <g class="zc-m-pin-wrap">' +
      '    <g class="zc-m-pin-dangle">' +
      '      <g class="zc-m-pin-spin">' +
      '        <path d="M21 34 C21 34 11 23.5 11 16.5 C11 10.7 15.5 6.5 21 6.5 C26.5 6.5 31 10.7 31 16.5 C31 23.5 21 34 21 34 Z" fill="#16803C" stroke="#09090B" stroke-width="2.2" stroke-linejoin="round" />' +
      '        <circle cx="21" cy="16.5" r="4.2" fill="#FFFFFF" stroke="#09090B" stroke-width="1.8" />' +
      "      </g>" +
      "    </g>" +
      '    <g class="zc-m-spin-arcs" fill="none" stroke="#059B39" stroke-width="1.6" stroke-linecap="round">' +
      '      <path d="M7 16 C5.5 12 7 8 10 6" />' +
      '      <path d="M35 16 C36.5 12 35 8 32 6" />' +
      "    </g>" +
      "  </g>" +
      "</g>" +
      // Left arm pose 2: symmetrical relaxed arm + closed white glove (exact mirror of right arm)
      '<g class="zc-m-arm-pose zc-m-arm-left-rest">' +
      '  <path d="M43 65 C31 65 25 72 29 83" fill="none" stroke="#09090B" stroke-width="5" stroke-linecap="round" />' +
      '  <g transform="translate(39, 79) scale(-1, 1)">' +
      '    <path d="M6 2 C12 1 16 6 15 11 C14 15.5 8 17 4 14.5 C1 12.5 1 6 6 2 Z" fill="#FFFFFF" stroke="#09090B" stroke-width="2.1" stroke-linejoin="round" />' +
      '    <path d="M7 6 L9 10 M10 5.5 L11.5 9.5 M12.5 6.5 L13.5 10" fill="none" stroke="#09090B" stroke-width="1.3" stroke-linecap="round" />' +
      "  </g>" +
      "</g>" +
      // Left arm pose 3: full visible arm pointing down-left directly at the Android download CTA button
      '<g class="zc-m-arm-pose zc-m-arm-left-point">' +
      '  <path d="M42 65 C28 63 18 69 15 80" fill="none" stroke="#09090B" stroke-width="5" stroke-linecap="round" />' +
      '  <g transform="translate(15, 80) rotate(-148) translate(-10, -15)">' +
      '    <path d="M10 15 C5 15 3 11 4.5 7.5 C5.5 5.2 8 5.2 9 7 L9 0.5 C9 -1.2 12.2 -1.2 12.2 0.5 L12.2 7.2 C13.7 6.2 15.8 7 15.8 9 C17 9.5 17 12.5 15 14 C13.5 15.2 11.5 15 10 15 Z" fill="#FFFFFF" stroke="#09090B" stroke-width="2.1" stroke-linejoin="round" />' +
      '    <path d="M7.5 10.5 L8.5 13 M10.5 10.5 L11 13" fill="none" stroke="#09090B" stroke-width="1.2" stroke-linecap="round" />' +
      "  </g>" +
      "</g>" +
      // Left arm pose 4: cheering raised arm (celebrate on CTA hover)
      '<g class="zc-m-arm-pose zc-m-arm-left-cheer">' +
      '  <path d="M41 64 C28 61 21 51 23 39" fill="none" stroke="#09090B" stroke-width="5" stroke-linecap="round" />' +
      '  <g transform="translate(30, 25) scale(-1, 1)">' +
      '    <path d="M6 15 C2 14 1 10 3 7 C4 5.5 6 6 6.5 7 L7 2.5 C7.2 1 9.5 1 9.5 2.5 L9.8 6.5 L11.5 2.8 C12.2 1.4 14.3 2.2 13.7 3.8 L12.2 8 L14.5 5.6 C15.8 4.4 17.4 6 16 7.5 L13 12.5 C11.5 15 8.5 15.5 6 15 Z" fill="#FFFFFF" stroke="#09090B" stroke-width="2" stroke-linejoin="round" />' +
      "  </g>" +
      "</g>" +
      // Black Spain peninsula body + expressive face
      '<g class="zc-m-torso">' +
      '  <path d="M33 41 C35 38 40 39 44 41 C50 42 57 42 64 43 C70 44 76 46 82 47 C86 47.5 90 48 92 50 C93 52 89 55 85 57 C82 59 80 62 79 66 C78 70 76 74 74 77 C72 80 71 84 67 86 C62 88 57 88 53 89 C49 90 46 93 43 91 C40 89 41 85 38 82 C35 79 34 76 36 72 C38 68 38 63 39 58 C40 54 38 51 35 49 C31 47 30 44 33 41 Z" fill="#09090B" />' +
      '  <!-- Anger mark FX (desktop CTA pointing) -->' +
      '  <g class="zc-m-fx-anger" fill="none" stroke="#EF4444" stroke-width="2.1" stroke-linecap="round">' +
      '    <path d="M77 35 L80 39 L84 36" />' +
      '    <path d="M84 43 L81 40 L85 38" />' +
      '    <path d="M76 42 L79 40 L76 38" />' +
      "  </g>" +
      '  <!-- Celebrate sparkles FX (desktop CTA hover) -->' +
      '  <g class="zc-m-fx-celebrate" stroke-linecap="round">' +
      '    <path d="M44 26 L44 32 M41 29 L47 29" stroke="#059B39" stroke-width="2" />' +
      '    <path d="M74 24 L74 30 M71 27 L77 27" stroke="#F59E0B" stroke-width="2" />' +
      '    <circle cx="59" cy="22" r="2.2" fill="#059B39" />' +
      '    <circle cx="34" cy="34" r="1.8" fill="#F59E0B" />' +
      '    <circle cx="84" cy="33" r="1.8" fill="#059B39" />' +
      "  </g>" +
      '  <g class="zc-m-face">' +
      '    <g class="zc-m-brow zc-m-brow-happy" fill="none" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round">' +
      '      <path d="M49 50 Q53 47 56 50" />' +
      '      <path d="M62 50 Q66 47 69 50" />' +
      "    </g>" +
      '    <g class="zc-m-brow zc-m-brow-bored" fill="none" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round">' +
      '      <path d="M48 53 L57 53" />' +
      '      <path d="M61 53 L70 53" />' +
      "    </g>" +
      '    <g class="zc-m-brow zc-m-brow-sad" fill="none" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round">' +
      '      <path d="M48 53 Q52 51 56 49" />' +
      '      <path d="M62 49 Q66 51 70 53" />' +
      "    </g>" +
      '    <g class="zc-m-brow zc-m-brow-angry" fill="none" stroke="#FFFFFF" stroke-width="2.1" stroke-linecap="round">' +
      '      <path d="M48 50 L57 54.5" />' +
      '      <path d="M70 50 L61 54.5" />' +
      "    </g>" +
      '    <g class="zc-m-eyes-group">' +
      '      <ellipse cx="53.5" cy="60" rx="4.6" ry="6.6" fill="#FFFFFF" />' +
      '      <ellipse cx="64.5" cy="60" rx="4.6" ry="6.6" fill="#FFFFFF" />' +
      '      <g class="zc-m-pupils">' +
      '        <path d="M54.2 60 L56.7 58.2 A2.8 3.8 0 1 0 56.7 61.8 Z" fill="#09090B" />' +
      '        <path d="M65.2 60 L67.7 58.2 A2.8 3.8 0 1 0 67.7 61.8 Z" fill="#09090B" />' +
      "      </g>" +
      '      <g class="zc-m-eyelids">' +
      '        <path d="M48.5 53 L58.5 53 L58.5 59 L48.5 59 Z" fill="#09090B" />' +
      '        <path d="M59.5 53 L69.5 53 L69.5 59 L59.5 59 Z" fill="#09090B" />' +
      '        <path d="M49 59 L58 59 M60 59 L69 59" stroke="#FFFFFF" stroke-width="1.4" stroke-linecap="round" />' +
      "      </g>" +
      "    </g>" +
      '    <path class="zc-m-fx-tear" d="M48 66 C48 66 45.8 69.5 45.8 71 C45.8 72.3 46.8 73.2 48 73.2 C49.2 73.2 50.2 72.3 50.2 71 C50.2 69.5 48 66 48 66 Z" fill="#60A5FA" />' +
      '    <path d="M58.2 64.2 C60.5 64.2 61.2 66.8 58.6 67.5" fill="none" stroke="#FFFFFF" stroke-width="1.6" stroke-linecap="round" />' +
      '    <path class="zc-m-mouth zc-m-mouth-happy" d="M50.5 70.5 Q59 77 67.5 70.5 Q65 78.5 59 78.5 Q53 78.5 50.5 70.5 Z" fill="#FFFFFF" />' +
      '    <path class="zc-m-mouth zc-m-mouth-bored" d="M53.5 73.5 L64.5 73" fill="none" stroke="#FFFFFF" stroke-width="1.9" stroke-linecap="round" />' +
      '    <ellipse class="zc-m-mouth zc-m-mouth-shock" cx="59" cy="74.5" rx="3.2" ry="4.1" fill="#FFFFFF" />' +
      '    <path class="zc-m-mouth zc-m-mouth-sad" d="M52.5 76 Q59 71.2 65.5 76" fill="none" stroke="#FFFFFF" stroke-width="1.9" stroke-linecap="round" />' +
      '    <path class="zc-m-mouth zc-m-mouth-angry" d="M51.5 75 Q59 70 66.5 75 Q64 78.5 59 78.5 Q54 78.5 51.5 75 Z" fill="#FFFFFF" />' +
      "  </g>" +
      "</g>" +
      "</g>" +
      "</g>" +
      "</svg>" +
      "</button>"
    );
  }

  function initMascot() {
    if (document.getElementById("zcMascotStage")) return;

    var stage = document.createElement("div");
    stage.id = "zcMascotStage";
    stage.className = "zc-mascot-stage";
    stage.setAttribute("data-state", "sit");
    stage.setAttribute("data-mood", "happy");
    stage.setAttribute("data-pin", "spin");
    stage.innerHTML = buildMascotMarkup();
    document.body.appendChild(stage);

    var hitBtn = stage.querySelector(".zc-mascot-hit");
    var pupils = stage.querySelector(".zc-m-pupils");

    function isMobileViewport() {
      return window.innerWidth <= 720;
    }

    var perchSpecs = [
      {
        id: "hero-btn",
        isHero: true,
        getEl: function () {
          if (isMobileViewport()) {
            return document.querySelector(".hero-actions .btn-primary");
          }
          return (
            document.querySelector(".hero-secondary-cta") ||
            document.querySelector(".hero-actions .btn-primary")
          );
        },
        getRestState: function () {
          return isMobileViewport() ? "stand" : "sit";
        },
        // Desktop: left corner of "Ver cómo es la app" (right beside Google Play button).
        // Mobile: standing to the right of the "Descargar en Google Play" button.
        computePos: function (rect, sz) {
          if (isMobileViewport()) {
            return {
              x: rect.right + window.scrollX - sz.w * 0.14,
              y: rect.bottom + window.scrollY - sz.h * 0.88
            };
          }
          return {
            x: rect.left + window.scrollX + 18 - sz.w * 0.5,
            y: rect.top + window.scrollY - sz.h * 0.74
          };
        }
      },
      {
        id: "pillars-seguridad",
        isWaveBoth: true,
        elSel: ".pillars-grid .pillar-item:first-child",
        computePos: function (rect, sz) {
          return {
            x: rect.right + window.scrollX - 46 - sz.w * 0.5,
            y: rect.top + window.scrollY - sz.h * 0.74
          };
        }
      },
      {
        id: "showcase-phone",
        elSel: ".phone-stack",
        computePos: function (rect, sz) {
          return {
            x: rect.left + window.scrollX + rect.width * 0.5 - sz.w * 0.5,
            y: rect.top + window.scrollY - sz.h * 0.74
          };
        }
      },
      {
        id: "sources-card",
        elSel: ".sources-panel",
        computePos: function (rect, sz) {
          return {
            x: rect.right + window.scrollX - 56 - sz.w * 0.5,
            y: rect.top + window.scrollY - sz.h * 0.74
          };
        }
      },
      {
        id: "about-cta",
        isCtaPoint: true,
        elSel: ".cta-actions .btn-primary",
        computePos: function (rect, sz) {
          return {
            x: rect.right + window.scrollX - 16 - sz.w * 0.5,
            y: rect.top + window.scrollY - sz.h * 0.74
          };
        }
      }
    ];

    var currentState = "sit";
    var currentMood = "happy";
    var currentPin = "spin";
    var activePerchIdx = 0;
    var isDroppingSequence = false;
    var isHoveringCta = false;
    var routineTimers = [];
    var dropTimers = [];

    function isDesktopPointer() {
      return (
        window.innerWidth > 720 &&
        (!window.matchMedia ||
          window.matchMedia("(hover: hover) and (pointer: fine)").matches)
      );
    }

    function applyCtaPerchPose() {
      if (isDesktopPointer()) {
        if (isHoveringCta) {
          setMood("celebrate");
          setPin("celebrate");
        } else {
          setMood("angry");
          setPin("point-cta");
        }
      } else {
        setMood("happy");
        setPin("point-cta");
      }
      trackMouse = true;
      updateEyesToPointer();
    }
    var trackMouse = false;
    var lastPointerX = null;
    var lastPointerY = null;

    var posX = 0;
    var posY = 0;
    var startX = 0;
    var startY = 0;
    var targetX = 0;
    var targetY = 0;
    var travelTotalDist = 1;
    var lastFrameTs = 0;
    var initializedPos = false;
    var rafId = null;

    var lastScrollY = window.scrollY || 0;
    var lastScrollTs = performance.now();
    var fastScroll = false;

    function getStageSize() {
      return {
        w: stage.offsetWidth || 78,
        h: stage.offsetHeight || 92
      };
    }

    function getPerchCoords(spec) {
      var el = spec.getEl ? spec.getEl() : document.querySelector(spec.elSel);
      if (!el) return null;
      var rect = el.getBoundingClientRect();
      if (rect.width === 0 && rect.height === 0) return null;
      var sz = getStageSize();
      var pt = spec.computePos(rect, sz);
      var maxX = Math.max(6, document.documentElement.clientWidth - sz.w - 6);
      var x = Math.min(maxX, Math.max(6, pt.x));
      return { x: x, y: pt.y };
    }

    function getRestStateForPerch(idx) {
      var spec = perchSpecs[idx];
      return spec && spec.getRestState ? spec.getRestState() : "sit";
    }

    function setState(s) {
      if (currentState === s) return;
      currentState = s;
      stage.setAttribute("data-state", s);
    }

    function setMood(m) {
      currentMood = m;
      stage.setAttribute("data-mood", m);
    }

    function setPin(p) {
      currentPin = p;
      stage.setAttribute("data-pin", p);
    }

    function clearTimers(list) {
      for (var i = 0; i < list.length; i++) {
        clearTimeout(list[i]);
      }
      list.length = 0;
    }

    function updateEyesToPointer() {
      if (!pupils || reducedMotion || isDroppingSequence || !trackMouse) return;
      if (lastPointerX === null || lastPointerY === null) return;
      var rect = stage.getBoundingClientRect();
      var eyeCenterX = rect.left + rect.width * 0.5;
      var eyeCenterY = rect.top + rect.height * 0.46;
      var dx = lastPointerX - eyeCenterX;
      var dy = lastPointerY - eyeCenterY;
      var angle = Math.atan2(dy, dx);
      var dist = Math.min(1, Math.hypot(dx, dy) / 140);
      var px = Math.cos(angle) * 2.7 * dist;
      var py = Math.sin(angle) * 2.5 * dist;
      if (stage.classList.contains("is-facing-left")) {
        px = -px;
      }
      pupils.style.transform =
        "translate(" + px.toFixed(2) + "px, " + py.toFixed(2) + "px)";
    }

    function scheduleStandardPinRoutine(delayOffset) {
      // 1) Spin pin on finger ONCE (~2.9s)
      routineTimers.push(
        setTimeout(function () {
          if (isDroppingSequence || (currentState !== "sit" && currentState !== "stand")) return;
          trackMouse = false;
          setMood("happy");
          setPin("spin");
          if (pupils) pupils.style.transform = "translate(-1.8px, -1.6px)";
        }, delayOffset)
      );

      // 2) Hook pin on finger & swing ONCE (~2.7s)
      routineTimers.push(
        setTimeout(function () {
          if (isDroppingSequence || (currentState !== "sit" && currentState !== "stand")) return;
          setPin("dangle");
          if (pupils) pupils.style.transform = "translate(-2.0px, -0.5px)";
        }, delayOffset + 2900)
      );

      // 3) Tuck/stash pin behind back (~0.56s)
      routineTimers.push(
        setTimeout(function () {
          if (isDroppingSequence || (currentState !== "sit" && currentState !== "stand")) return;
          setPin("stashing");
        }, delayOffset + 5600)
      );

      // 4) Arms down, swinging feet, eyes following cursor!
      routineTimers.push(
        setTimeout(function () {
          if (isDroppingSequence || (currentState !== "sit" && currentState !== "stand")) return;
          setPin("stashed");
          trackMouse = true;
          updateEyesToPointer();
        }, delayOffset + 6160)
      );

      // 5) Brief bored expression after sitting still a while, then back to happy
      routineTimers.push(
        setTimeout(function () {
          if (isDroppingSequence || (currentState !== "sit" && currentState !== "stand")) return;
          setMood("bored");
        }, delayOffset + 14500)
      );

      routineTimers.push(
        setTimeout(function () {
          if (isDroppingSequence || (currentState !== "sit" && currentState !== "stand")) return;
          setMood("happy");
        }, delayOffset + 19000)
      );
    }

    function startPerchRoutine(perchIdx) {
      clearTimers(routineTimers);
      if (isDroppingSequence) return;

      var spec = perchSpecs[perchIdx];
      setMood("happy");

      if (spec && spec.isCtaPoint) {
        applyCtaPerchPose();
        return;
      }

      if (reducedMotion) {
        trackMouse = false;
        setPin("stashed");
        return;
      }

      // Seguridad card: wave enthusiastically with BOTH hands to get attention
      if (spec && spec.isWaveBoth) {
        trackMouse = true;
        setPin("wave-both");
        updateEyesToPointer();
        return;
      }

      // Hero: wave hello 2s -> point at Google Play download button 2.4s -> normal pin play
      if (spec && spec.isHero) {
        trackMouse = true;
        setPin("wave-one");
        updateEyesToPointer();

        routineTimers.push(
          setTimeout(function () {
            if (isDroppingSequence || (currentState !== "sit" && currentState !== "stand")) return;
            setPin("point-cta");
            if (pupils) pupils.style.transform = "translate(-2.4px, 0.8px)";
          }, 2000)
        );

        scheduleStandardPinRoutine(4400);
        return;
      }

      scheduleStandardPinRoutine(0);
    }

    function pickBestPerchIndex() {
      var viewMid = (window.scrollY || 0) + window.innerHeight * 0.45;
      if (
        window.scrollY + window.innerHeight >=
        document.documentElement.scrollHeight - 180
      ) {
        return perchSpecs.length - 1;
      }
      var bestIdx = 0;
      var bestDist = Infinity;
      for (var i = 0; i < perchSpecs.length; i++) {
        var coords = getPerchCoords(perchSpecs[i]);
        if (!coords) continue;
        var d = Math.abs(coords.y - viewMid);
        if (d < bestDist) {
          bestDist = d;
          bestIdx = i;
        }
      }
      return bestIdx;
    }

    function renderPos(hopOffsetY) {
      var y = posY + (hopOffsetY || 0);
      stage.style.transform =
        "translate3d(" + posX.toFixed(1) + "px, " + y.toFixed(1) + "px, 0)";
    }

    function triggerLandingSquish() {
      stage.classList.remove("is-landing");
      void stage.offsetWidth;
      stage.classList.add("is-landing");
      setTimeout(function () {
        stage.classList.remove("is-landing");
      }, 280);
    }

    function animateTravel(now) {
      if (!lastFrameTs) lastFrameTs = now;
      var dt = Math.min(0.05, Math.max(0.008, (now - lastFrameTs) / 1000));
      lastFrameTs = now;

      var dx = targetX - posX;
      var dy = targetY - posY;
      var dist = Math.hypot(dx, dy);

      if (dist < 3.0) {
        posX = targetX;
        posY = targetY;
        renderPos(0);
        rafId = null;
        lastFrameTs = 0;
        setState(getRestStateForPerch(activePerchIdx));
        stage.classList.remove("is-facing-left");
        triggerLandingSquish();
        startPerchRoutine(activePerchIdx);
        return;
      }

      if (dx < -4) {
        stage.classList.add("is-facing-left");
      } else if (dx > 4) {
        stage.classList.remove("is-facing-left");
      }

      // Smooth velocity-capped cartoon scurry/hop so it never teleports past the screen
      var maxSpeed = fastScroll ? 820 : 480;
      var slowDownFactor = Math.min(1, dist / 140);
      var speed = Math.max(115, maxSpeed * (0.35 + 0.65 * slowDownFactor));
      var stepDist = Math.min(dist, speed * dt);

      posX += (dx / dist) * stepDist;
      posY += (dy / dist) * stepDist;

      // Playful bouncy hop arc along the journey
      var progress = Math.min(1, Math.max(0, 1 - dist / Math.max(1, travelTotalDist)));
      var hopHeight = Math.min(24, travelTotalDist * 0.08);
      var hopY = -Math.sin(progress * Math.PI) * hopHeight;

      renderPos(hopY);
      setState(fastScroll || dist > 260 ? "run" : "walk");
      rafId = requestAnimationFrame(animateTravel);
    }

    function moveToPerch(idx, instant) {
      var coords = getPerchCoords(perchSpecs[idx]);
      if (!coords) return;
      var changedPerch = idx !== activePerchIdx || !initializedPos;
      activePerchIdx = idx;
      targetX = coords.x;
      targetY = coords.y;

      if (instant || reducedMotion || !initializedPos) {
        posX = targetX;
        posY = targetY;
        initializedPos = true;
        renderPos(0);
        setState(getRestStateForPerch(activePerchIdx));
        if (changedPerch) {
          startPerchRoutine(activePerchIdx);
        }
        return;
      }

      startX = posX;
      startY = posY;
      travelTotalDist = Math.max(1, Math.hypot(targetX - startX, targetY - startY));
      lastFrameTs = 0;

      clearTimers(routineTimers);
      trackMouse = false;

      if (isDroppingSequence) {
        clearTimers(dropTimers);
        isDroppingSequence = false;
        setMood("happy");
      }

      var nextSpec = perchSpecs[idx];
      setPin(nextSpec && nextSpec.isCtaPoint ? "gone" : "stashed");

      if (!rafId) {
        rafId = requestAnimationFrame(animateTravel);
      }
    }

    // Spawn falling green pin on click -> drops all the way to bottom of page
    function spawnFallingPin() {
      var sz = getStageSize();
      var startX = posX + (stage.classList.contains("is-facing-left") ? sz.w * 0.72 : sz.w * 0.12);
      var startY = posY + sz.h * 0.16;

      var pinEl = document.createElement("div");
      pinEl.className = "zc-loose-pin";
      pinEl.innerHTML = PIN_SVG;
      document.body.appendChild(pinEl);

      var x = startX;
      var y = startY;
      var vx = (Math.random() - 0.5) * 1.4;
      var vy = -1.2;
      var rot = 0;
      var vRot = 9;
      var gravity = 0.52;
      var floorY = document.documentElement.scrollHeight - 28;

      function step() {
        vy += gravity;
        x += vx;
        y += vy;
        rot += vRot;

        pinEl.style.transform =
          "translate3d(" + x.toFixed(1) + "px, " + y.toFixed(1) + "px, 0) rotate(" + rot.toFixed(0) + "deg)";

        if (y >= floorY) {
          pinEl.style.transform =
            "translate3d(" + x.toFixed(1) + "px, " + floorY.toFixed(1) + "px, 0) rotate(" + rot.toFixed(0) + "deg)";
          setTimeout(function () {
            pinEl.style.transition = "opacity 450ms ease";
            pinEl.style.opacity = "0";
            setTimeout(function () { pinEl.remove(); }, 480);
          }, 900);
          return;
        }
        requestAnimationFrame(step);
      }

      requestAnimationFrame(step);
    }

    // Click gag: pin drops to bottom of page -> looks straight down 2.2s -> turns sad (ONLY time sad!)
    function triggerPinDropGag() {
      if (isDroppingSequence || reducedMotion) return;
      var spec = perchSpecs[activePerchIdx];
      // On the bottom CTA button it has no pin and points at the download button
      if (spec && spec.isCtaPoint) return;

      isDroppingSequence = true;
      trackMouse = false;
      clearTimers(routineTimers);
      clearTimers(dropTimers);

      setState(getRestStateForPerch(activePerchIdx));
      setPin("gone");
      setMood("watch-fall");
      if (pupils) {
        pupils.style.transform = "translate(0px, 4.2px)";
      }
      spawnFallingPin();

      dropTimers.push(
        setTimeout(function () {
          setMood("sad");
          if (pupils) {
            pupils.style.transform = "translate(0px, 2.6px)";
          }
        }, 2200)
      );

      dropTimers.push(
        setTimeout(function () {
          isDroppingSequence = false;
          setMood("happy");
          setPin("stashed");
          trackMouse = true;
          updateEyesToPointer();
        }, 7800)
      );
    }

    function triggerBlink() {
      if (reducedMotion || currentMood === "bored" || currentMood === "watch-fall") return;
      stage.classList.add("is-blinking");
      setTimeout(function () {
        stage.classList.remove("is-blinking");
      }, 130);
    }

    function onScroll() {
      var now = performance.now();
      var y = window.scrollY || 0;
      var dy = Math.abs(y - lastScrollY);
      var dt = Math.max(16, now - lastScrollTs);
      fastScroll = (dy / dt) * 1000 > 1100;
      lastScrollY = y;
      lastScrollTs = now;

      var bestIdx = pickBestPerchIndex();
      if (bestIdx !== activePerchIdx || !initializedPos) {
        moveToPerch(bestIdx, false);
      }
    }

    function onResize() {
      moveToPerch(activePerchIdx, true);
      var spec = perchSpecs[activePerchIdx];
      if (spec && spec.isCtaPoint && currentState === "sit") {
        applyCtaPerchPose();
      }
    }

    hitBtn.addEventListener("click", triggerPinDropGag);

    var ctaBtn = document.querySelector(".cta-actions .btn-primary");
    if (ctaBtn) {
      ctaBtn.addEventListener("mouseenter", function () {
        isHoveringCta = true;
        var spec = perchSpecs[activePerchIdx];
        if (spec && spec.isCtaPoint && currentState === "sit") {
          applyCtaPerchPose();
        }
      });
      ctaBtn.addEventListener("mouseleave", function () {
        isHoveringCta = false;
        var spec = perchSpecs[activePerchIdx];
        if (spec && spec.isCtaPoint && currentState === "sit") {
          applyCtaPerchPose();
        }
      });
    }

    window.addEventListener(
      "pointermove",
      function (e) {
        lastPointerX = e.clientX;
        lastPointerY = e.clientY;
        updateEyesToPointer();
      },
      { passive: true }
    );

    moveToPerch(pickBestPerchIndex(), true);
    setTimeout(function () { moveToPerch(pickBestPerchIndex(), true); }, 250);
    window.addEventListener("load", function () {
      moveToPerch(pickBestPerchIndex(), true);
    });

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize, { passive: true });

    if (!reducedMotion) {
      setInterval(triggerBlink, 3900);
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initMascot);
  } else {
    initMascot();
  }
})();
