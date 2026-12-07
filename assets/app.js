(function () {
  "use strict";

  var STORAGE_KEY = "adbmate-lang";

  var EN = {
    "nav.features": "Features",
    "nav.shots": "Screens",
    "nav.install": "Install",
    "nav.faq": "FAQ",

    "hero.eyebrow": "macOS · Apple silicon",
    "hero.title": "Android device management,<br>right on your Mac",
    "hero.lede": "ADBMate is a native app built with Tauri 2 and Rust. It finds your device and puts status, files, mirroring, apps and a terminal in one window — every value read from real adb commands.",
    "hero.download": "Download .dmg",
    "hero.secondary": "See what it does",
    "hero.req": "Apple silicon (M-series) · macOS 11 or later · version 0.2.0",

    "features.label": "Features",
    "features.title": "Six things, one window",
    "features.sub": "No bouncing between Finder, Terminal and a pile of shell scripts.",

    "f1.title": "Device overview",
    "f1.desc": "Model, Android version, battery, CPU, memory, storage, IP and ADB round-trip latency — read at a glance, sampled live.",
    "f2.title": "Two-pane files",
    "f2.desc": "Your Mac on the left, the device on the right. Drag to copy, multi-select to move, right-click to delete — always with a confirmation step.",
    "f3.title": "Screen mirroring",
    "f3.desc": "Live view with tap, swipe and long-press. A full D-pad plus twelve function keys, so you never have to touch the phone.",
    "f4.title": "App management",
    "f4.desc": "Filter user and system apps, search, sort, back up APKs, freeze or unfreeze. Drop an APK from Finder to install it.",
    "f5.title": "ADB terminal",
    "f5.desc": "Local macOS shell or device adb shell. Streaming output, command history and output search are all built in.",
    "f6.title": "Settings",
    "f6.desc": "Point ADBMate at your own adb, pick language and theme, auto-detect on launch and remember the last device.",

    "shots.label": "Screens",
    "shots.title": "Real screenshots, not mockups",
    "shots.sub": "Every image below is the actual app, rendered with demo data — no real device information.",

    "s1.title": "Two-pane file manager",
    "s1.desc": "Drag across panes to copy, multi-select to move or delete. Before anything is removed, ADBMate lists the items, their folder and the fact that it cannot be undone.",
    "s2.title": "Mirroring and keys",
    "s2.desc": "Tap, swipe and long-press directly on the mirror, with the full key panel alongside. Pause it, refresh it, or pop the screen into its own window.",
    "s3.title": "Dual-mode terminal",
    "s3.desc": "The local shell works with no device attached; switch to device mode for adb shell. Output streams live, and history and search are one click away.",
    "s4.title": "App management",
    "s4.desc": "All, user, system, debuggable and recently used tabs, with search by name or package. Back up, freeze or uninstall from the context menu, or drop an APK in to install.",

    "install.label": "Install",
    "install.title": "Up and running in four steps",
    "install.sub": "No Android Studio, and no separate adb install.",
    "st1.title": "Download the .dmg",
    "st1.desc": "Grab the latest build from GitHub Releases. Apple silicon only, for now.",
    "st2.title": "Drag it into Applications",
    "st2.desc": "Open the dmg, drop ADBMate into Applications, then eject the disk image.",
    "st3.title": "First launch",
    "st3.desc": "If macOS says the developer cannot be verified, right-click the app and choose Open — or run the command below.",
    "st4.title": "Connect a device",
    "st4.desc": "Turn on Developer options → USB debugging and plug in. The bundled adb works out of the box; you can point it at your system adb instead.",
    "install.copy": "Copy",
    "install.note": "No build available yet? Watch the <a href=\"https://github.com/qiubyte/ADBMate/releases\" rel=\"noopener\">Releases</a> page for progress.",

    "faq.label": "FAQ",
    "faq.title": "Questions you might ask first",
    "q1.q": "Does it run on Intel Macs?",
    "q1.a": "Only Apple silicon (arm64) builds are published right now. Whether an Intel build follows depends on how many people need one.",
    "q2.q": "Do I need adb or the Android SDK?",
    "q2.a": "No. adb and the scrcpy server ship inside the app. If you would rather use the adb you already trust, switch the path in Settings.",
    "q3.q": "Does it upload my device data?",
    "q3.a": "No. Every command runs locally. No account, no cloud sync, no telemetry.",
    "q4.q": "Do I need root?",
    "q4.a": "No. A few values, such as the MAC address, are restricted by Android itself — ADBMate tells you when it cannot read one instead of inventing a value.",
    "q5.q": "Does it support wireless debugging?",
    "q5.a": "Yes. Devices connected over Wi-Fi ADB show up next to USB devices, and can be disconnected in one click.",

    "footer.repo": "Repository",
    "footer.releases": "Releases",
    "footer.issues": "Issues",
    "footer.note": "Built with Tauri 2, Rust and Vue 3. Screenshots use demo data."
  };

  var META = {
    zh: {
      title: "ADBMate — 把 Android 设备管理搬进 macOS",
      desc: "ADBMate 是一个用 Tauri 2 + Rust 构建的 macOS 原生 Android 设备管理器：设备状态、双栏文件、屏幕镜像、应用管理与 ADB 终端，全部基于真实 adb 命令。",
      toggle: "EN",
      toggleLabel: "Switch to English"
    },
    en: {
      title: "ADBMate — Android device management for macOS",
      desc: "ADBMate is a native macOS Android device manager built with Tauri 2 and Rust: device status, two-pane files, screen mirroring, app management and an ADB terminal, all driven by real adb commands.",
      toggle: "中文",
      toggleLabel: "切换到中文"
    }
  };

  var textNodes = Array.prototype.slice.call(document.querySelectorAll("[data-i18n]"));
  var htmlNodes = Array.prototype.slice.call(document.querySelectorAll("[data-i18n-html]"));
  var zhText = new Map();
  var zhHtml = new Map();

  textNodes.forEach(function (node) {
    zhText.set(node, node.textContent);
  });
  htmlNodes.forEach(function (node) {
    zhHtml.set(node, node.innerHTML);
  });

  var toggleBtn = document.getElementById("langToggle");
  var current = "zh";

  function apply(lang) {
    current = lang === "en" ? "en" : "zh";
    var meta = META[current];

    document.documentElement.lang = current === "en" ? "en" : "zh-CN";
    document.title = meta.title;

    var desc = document.querySelector('meta[name="description"]');
    if (desc) desc.setAttribute("content", meta.desc);

    textNodes.forEach(function (node) {
      var key = node.getAttribute("data-i18n");
      node.textContent = current === "en" ? EN[key] || zhText.get(node) : zhText.get(node);
    });

    htmlNodes.forEach(function (node) {
      var key = node.getAttribute("data-i18n-html");
      node.innerHTML = current === "en" ? EN[key] || zhHtml.get(node) : zhHtml.get(node);
    });

    if (toggleBtn) {
      toggleBtn.textContent = meta.toggle;
      toggleBtn.setAttribute("aria-label", meta.toggleLabel);
    }

    var copyLabel = document.querySelector("#copyBtn [data-i18n='install.copy']");
    if (copyLabel) copyLabel.textContent = current === "en" ? EN["install.copy"] : "复制";

    try {
      localStorage.setItem(STORAGE_KEY, current);
    } catch (error) {
      /* 隐私模式下忽略 */
    }
  }

  if (toggleBtn) {
    toggleBtn.addEventListener("click", function () {
      apply(current === "zh" ? "en" : "zh");
    });
  }

  var stored = null;
  try {
    stored = localStorage.getItem(STORAGE_KEY);
  } catch (error) {
    stored = null;
  }
  apply(stored === "en" ? "en" : "zh");

  /* 顶栏滚动描边 */
  var nav = document.getElementById("nav");
  function onScroll() {
    if (!nav) return;
    nav.classList.toggle("is-scrolled", window.scrollY > 8);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* 复制去隔离命令 */
  var copyBtn = document.getElementById("copyBtn");
  var cmd = document.getElementById("quarantineCmd");
  var copyTimer = null;

  function fallbackCopy(text) {
    var area = document.createElement("textarea");
    area.value = text;
    area.setAttribute("readonly", "");
    area.style.position = "fixed";
    area.style.opacity = "0";
    document.body.appendChild(area);
    area.select();
    try {
      document.execCommand("copy");
    } catch (error) {
      /* 忽略，按钮状态不变化 */
    }
    document.body.removeChild(area);
  }

  if (copyBtn && cmd) {
    copyBtn.addEventListener("click", function () {
      var text = cmd.textContent.trim();
      var label = copyBtn.querySelector("[data-i18n='install.copy']");

      function done() {
        copyBtn.classList.add("is-copied");
        if (label) label.textContent = current === "en" ? "Copied" : "已复制";
        if (copyTimer) window.clearTimeout(copyTimer);
        copyTimer = window.setTimeout(function () {
          copyBtn.classList.remove("is-copied");
          if (label) label.textContent = current === "en" ? EN["install.copy"] : "复制";
        }, 1800);
      }

      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(done).catch(function () {
          fallbackCopy(text);
          done();
        });
      } else {
        fallbackCopy(text);
        done();
      }
    });
  }

  /* 滚动入场 */
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var revealNodes = Array.prototype.slice.call(document.querySelectorAll(".reveal"));

  if (!reduceMotion && "IntersectionObserver" in window && revealNodes.length) {
    document.documentElement.classList.add("reveal-ready");
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-in");
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" }
    );
    revealNodes.forEach(function (node) {
      observer.observe(node);
    });
  }
})();
