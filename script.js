/* Abhimanyu Singh Bamal — Portfolio behavior:
   tabs (hash deep-linking, keyboard), scroll reveal, ambient music. */
(function () {
  "use strict";

  document.documentElement.classList.add("js");

  var TAB_IDS = ["about", "experience", "skills", "projects", "resume"];
  var tabs = Array.prototype.slice.call(document.querySelectorAll(".nav-link[role='tab']"));
  var panels = TAB_IDS.map(function (id) { return document.getElementById(id); });

  /* ---------------- Tabs ---------------- */

  function activateTab(id, opts) {
    opts = opts || {};
    if (TAB_IDS.indexOf(id) === -1) id = "about";

    tabs.forEach(function (tab) {
      var selected = tab.dataset.tab === id;
      tab.setAttribute("aria-selected", selected ? "true" : "false");
      tab.tabIndex = selected ? 0 : -1;
    });

    panels.forEach(function (panel) {
      panel.hidden = panel.id !== id;
    });

    if (opts.updateHash !== false) {
      if (window.history && window.history.replaceState) {
        window.history.replaceState(null, "", "#" + id);
      } else {
        window.location.hash = id;
      }
    }

    // newly shown reveal elements should appear
    refreshReveals();
  }

  tabs.forEach(function (tab) {
    tab.addEventListener("click", function () {
      activateTab(tab.dataset.tab);
    });

    tab.addEventListener("keydown", function (e) {
      var i = tabs.indexOf(tab);
      var next = null;
      if (e.key === "ArrowRight") next = tabs[(i + 1) % tabs.length];
      else if (e.key === "ArrowLeft") next = tabs[(i - 1 + tabs.length) % tabs.length];
      else if (e.key === "Home") next = tabs[0];
      else if (e.key === "End") next = tabs[tabs.length - 1];
      if (next) {
        e.preventDefault();
        next.focus();
        activateTab(next.dataset.tab);
      }
    });
  });

  function tabFromHash() {
    var h = window.location.hash.replace("#", "");
    return TAB_IDS.indexOf(h) !== -1 ? h : "about";
  }

  window.addEventListener("hashchange", function () {
    activateTab(tabFromHash(), { updateHash: false });
  });

  activateTab(tabFromHash(), { updateHash: false });

  /* ---------------- Scroll reveal ---------------- */

  var reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var observer = null;

  if ("IntersectionObserver" in window && !reducedMotion) {
    observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("in-view");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
  }

  function refreshReveals() {
    var els = document.querySelectorAll(".reveal:not(.in-view)");
    Array.prototype.forEach.call(els, function (el) {
      if (!observer) {
        el.classList.add("in-view");
        return;
      }
      // elements inside hidden panels can't intersect; re-observe visible ones
      if (el.closest("[hidden]")) return;
      observer.observe(el);
    });
  }

  refreshReveals();

  /* ---------------- Ambient music (Web Audio, gesture-gated) ---------------- */

  var audioCtx = null;
  var musicNodes = null;
  var musicBtn = document.getElementById("music-toggle");
  var musicLabel = musicBtn.querySelector(".music-label");

  function startMusic() {
    var Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return false;
    if (!audioCtx) audioCtx = new Ctx();
    if (audioCtx.state === "suspended") audioCtx.resume();

    var master = audioCtx.createGain();
    master.gain.setValueAtTime(0.0001, audioCtx.currentTime);
    master.gain.exponentialRampToValueAtTime(0.05, audioCtx.currentTime + 2.5);

    var filter = audioCtx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.value = 700;
    filter.Q.value = 0.6;

    // slow LFO breathing the volume for a calm, wave-like pad
    var lfo = audioCtx.createOscillator();
    var lfoGain = audioCtx.createGain();
    lfo.frequency.value = 0.08;
    lfoGain.gain.value = 0.018;
    lfo.connect(lfoGain);
    lfoGain.connect(master.gain);

    // warm chord: A2, E3, C#4-ish detuned pad
    var freqs = [110, 164.81, 220, 277.18];
    var oscs = freqs.map(function (f, idx) {
      var osc = audioCtx.createOscillator();
      var g = audioCtx.createGain();
      osc.type = idx % 2 === 0 ? "sine" : "triangle";
      osc.frequency.value = f;
      osc.detune.value = (idx - 1.5) * 4; // gentle chorus detune
      g.gain.value = idx === 0 ? 0.5 : 0.28;
      osc.connect(g);
      g.connect(filter);
      osc.start();
      return { osc: osc, gain: g };
    });

    filter.connect(master);
    master.connect(audioCtx.destination);
    lfo.start();

    musicNodes = { master: master, oscs: oscs, lfo: lfo, filter: filter };
    return true;
  }

  function stopMusic() {
    if (!musicNodes || !audioCtx) return;
    var t = audioCtx.currentTime;
    musicNodes.master.gain.cancelScheduledValues(t);
    musicNodes.master.gain.setValueAtTime(Math.max(musicNodes.master.gain.value, 0.0001), t);
    musicNodes.master.gain.exponentialRampToValueAtTime(0.0001, t + 0.8);
    var nodes = musicNodes;
    musicNodes = null;
    setTimeout(function () {
      nodes.oscs.forEach(function (n) { n.osc.stop(); });
      nodes.lfo.stop();
      nodes.master.disconnect();
    }, 900);
  }

  musicBtn.addEventListener("click", function () {
    var playing = musicBtn.getAttribute("aria-pressed") === "true";
    if (playing) {
      stopMusic();
      musicBtn.setAttribute("aria-pressed", "false");
      musicLabel.textContent = "Music: Off";
    } else {
      if (startMusic()) {
        musicBtn.setAttribute("aria-pressed", "true");
        musicLabel.textContent = "Music: On";
      }
    }
  });

  /* ---------------- Print resume ---------------- */

  var printBtn = document.getElementById("print-resume");
  if (printBtn) {
    printBtn.addEventListener("click", function () {
      activateTab("resume");
      window.print();
    });
  }
})();
