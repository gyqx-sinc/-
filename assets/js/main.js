/* =========================================================
   集成处理系统 · 官网交互
   兼容 file:// 直接打开，无任何外部依赖
   ========================================================= */
(function () {
  "use strict";

  var DEFAULT_CONFIG = {
    version: "V-2.0",
    versionTag: "Version-2.0",
    developer: "By-Sinc_33",
    contactEmail: "sinc-studio@gyqx-sinc.us.ci",
    qqChannel: {
      url: "https://pd.qq.com/s/17kjogy4k"
    },
    github: {
      url: "https://github.com/gyqx-sinc/address-file-system"
    },
    webApp: {
      url: "https://gyqx-sinc.github.io/convenient-web-processing-system/"
    },
    download: {
      enabled: false,
      url: "",
      fileName: "",
      releaseDate: "",
      fileSize: "",
      extractCode: "dq76",
      sha256: ""
    }
  };

  var config = Object.assign({}, DEFAULT_CONFIG, window.SITE_CONFIG || {});
  config.download = Object.assign({}, DEFAULT_CONFIG.download, config.download || {});
  config.qqChannel = Object.assign({}, DEFAULT_CONFIG.qqChannel, config.qqChannel || {});
  config.github = Object.assign({}, DEFAULT_CONFIG.github, config.github || {});
  config.webApp = Object.assign({}, DEFAULT_CONFIG.webApp, config.webApp || {});

  var $ = function (selector, scope) {
    return (scope || document).querySelector(selector);
  };
  var $$ = function (selector, scope) {
    return Array.prototype.slice.call((scope || document).querySelectorAll(selector));
  };

  /* ---------------- 站点配置渲染 ---------------- */
  function applyConfig() {
    $$("[data-version]").forEach(function (el) {
      el.textContent = config.version;
    });
    $$("[data-version-tag]").forEach(function (el) {
      el.textContent = config.versionTag;
    });

    var release = config.download.releaseDate || "待公布";
    var size = config.download.fileSize || "以实际为准";
    $$("[data-release]").forEach(function (el) {
      el.textContent = release;
    });
    $$("[data-size]").forEach(function (el) {
      el.textContent = size;
    });

    var qqUrl = config.qqChannel.url || DEFAULT_CONFIG.qqChannel.url;
    $$("[data-qq-link]").forEach(function (el) {
      el.setAttribute("href", qqUrl);
    });

    var githubUrl = config.github.url || DEFAULT_CONFIG.github.url;
    $$("[data-github-link]").forEach(function (el) {
      el.setAttribute("href", githubUrl);
    });

    var webAppUrl = config.webApp.url || DEFAULT_CONFIG.webApp.url;
    $$("[data-webapp-link], [data-webapp-go]").forEach(function (el) {
      el.setAttribute("href", webAppUrl);
    });

    var extractCode = config.download.extractCode || "dq76";
    $$("[data-extract-code]").forEach(function (el) {
      el.textContent = extractCode;
    });

    var buttons = $$("[data-download-btn]");
    var label = $("[data-download-label]");
    var status = $("[data-download-status]");
    var note = $("[data-download-note]");
    var checksum = $("[data-checksum]");

    if (config.download.enabled && config.download.url) {
      buttons.forEach(function (btn) {
        btn.setAttribute("href", config.download.url);
        if (config.download.fileName) {
          btn.setAttribute("download", config.download.fileName);
        }
        btn.setAttribute("aria-disabled", "false");
        btn.classList.remove("is-pending");
      });
      if (label) {
        label.textContent = "下载 " + config.version + " 安装包";
      }
      if (status) {
        status.className = "status-pill status-ready";
        status.innerHTML = "<i aria-hidden=\"true\"></i>已开放下载";
      }
      if (note) {
        note.textContent =
          "已开放下载：" + config.version + " · " + release + "。下载后请先核对文件校验值，并完整解压后再运行。";
      }
      if (checksum) {
        var value = $("[data-checksum-value]", checksum);
        if (config.download.sha256 && value) {
          value.textContent = config.download.sha256;
          checksum.hidden = false;
        } else {
          checksum.hidden = true;
        }
      }
    } else {
      buttons.forEach(function (btn) {
        btn.setAttribute("href", "#download");
        btn.removeAttribute("download");
        btn.setAttribute("aria-disabled", "true");
        btn.classList.add("is-pending");
      });
      if (label) {
        label.textContent = "下载安装包";
      }
      if (status) {
        status.className = "status-pill status-pending";
        status.innerHTML = "<i aria-hidden=\"true\"></i>通道预留中";
      }
      if (checksum) {
        checksum.hidden = true;
      }
    }
  }

  /* ---------------- 顶部导航 ---------------- */
  var header = $("#siteHeader");
  var navToggle = $("#navToggle");
  var navLinks = $("#navLinks");

  function onScroll() {
    if (!header) return;
    header.classList.toggle("is-scrolled", window.scrollY > 12);
  }

  function closeNav() {
    if (!header || !navToggle) return;
    header.classList.remove("nav-open");
    navToggle.setAttribute("aria-expanded", "false");
    navToggle.setAttribute("aria-label", "打开导航菜单");
    document.body.classList.remove("is-locked");
    onScroll();
  }

  function toggleNav() {
    if (!header || !navToggle) return;
    var isOpen = !header.classList.contains("nav-open");
    header.classList.toggle("nav-open", isOpen);
    navToggle.setAttribute("aria-expanded", String(isOpen));
    navToggle.setAttribute("aria-label", isOpen ? "关闭导航菜单" : "打开导航菜单");
    document.body.classList.toggle("is-locked", isOpen);
    if (isOpen) header.classList.add("is-scrolled");
    else onScroll();
  }

  if (navToggle) {
    navToggle.addEventListener("click", toggleNav);
  }

  $$("a", navLinks).forEach(function (link) {
    link.addEventListener("click", function () {
      if (header && header.classList.contains("nav-open")) closeNav();
    });
  });

  window.addEventListener("resize", function () {
    if (window.innerWidth > 900) closeNav();
  });

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------------- 当前栏目高亮 ---------------- */
  var sectionIds = ["features", "workflow", "download", "faq", "about"];
  var navAnchors = $$("a", navLinks).filter(function (a) {
    var href = a.getAttribute("href") || "";
    return sectionIds.indexOf(href.replace("#", "")) !== -1;
  });

  if ("IntersectionObserver" in window && navAnchors.length) {
    var navObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          var id = entry.target.id;
          navAnchors.forEach(function (a) {
            a.classList.toggle("is-active", a.getAttribute("href") === "#" + id);
          });
        });
      },
      { rootMargin: "-42% 0px -52% 0px", threshold: 0 }
    );
    sectionIds.forEach(function (id) {
      var el = document.getElementById(id);
      if (el) navObserver.observe(el);
    });
  }

  /* ---------------- 滚动显现 ---------------- */
  var reveals = $$(".reveal");
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (!reduceMotion && "IntersectionObserver" in window) {
    var revealObserver = new IntersectionObserver(
      function (entries, observer) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
    );
    reveals.forEach(function (el) {
      revealObserver.observe(el);
    });
  } else {
    reveals.forEach(function (el) {
      el.classList.add("is-visible");
    });
  }

  /* ---------------- 弹层 ---------------- */
  var openModalEl = null;
  var lastTrigger = null;

  function getFocusable(container) {
    return $$(
      'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])',
      container
    ).filter(function (el) {
      return el.offsetParent !== null;
    });
  }

  function openModal(id, trigger) {
    var modal = document.getElementById("modal-" + id);
    if (!modal) return;
    if (openModalEl && openModalEl !== modal) closeModal();

    closeNav();
    openModalEl = modal;
    lastTrigger = trigger || document.activeElement;
    modal.hidden = false;
    document.body.classList.add("is-locked");

    var focusables = getFocusable(modal);
    var closeBtn = $(".modal-close", modal);
    window.setTimeout(function () {
      (closeBtn || focusables[0] || modal).focus();
    }, 40);
  }

  function closeModal() {
    if (!openModalEl) return;
    var modal = openModalEl;
    modal.hidden = true;
    openModalEl = null;
    document.body.classList.remove("is-locked");
    if (lastTrigger && typeof lastTrigger.focus === "function") {
      lastTrigger.focus({ preventScroll: true });
    }
    lastTrigger = null;
  }

  $$("[data-modal-open]").forEach(function (trigger) {
    trigger.addEventListener("click", function (event) {
      event.preventDefault();
      openModal(trigger.getAttribute("data-modal-open"), trigger);
    });
  });

  $$("[data-modal-close]").forEach(function (closer) {
    closer.addEventListener("click", closeModal);
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
      if (openModalEl) closeModal();
      else if (header && header.classList.contains("nav-open")) closeNav();
      return;
    }

    if (event.key === "Tab" && openModalEl) {
      var focusables = getFocusable(openModalEl);
      if (!focusables.length) return;
      var first = focusables[0];
      var last = focusables[focusables.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }
  });

  /* ---------------- 下载点击（预留态） ---------------- */
  $$("[data-download-btn]").forEach(function (btn) {
    btn.addEventListener("click", function (event) {
      if (config.download.enabled && config.download.url) return;
      event.preventDefault();
      openModal("download", btn);
    });
  });

  /* ---------------- 网页版入口：点击先弹更新提示 ---------------- */
  $$("[data-webapp-link]").forEach(function (link) {
    link.addEventListener("click", function (event) {
      event.preventDefault();
      openModal("webapp", link);
    });
  });

  /* ---------------- 复制邮箱 ---------------- */
  var toastTimer = null;
  var toastEl = $("#toast");

  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add("is-visible");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(function () {
      toastEl.classList.remove("is-visible");
    }, 2400);
  }

  function legacyCopy(text) {
    return new Promise(function (resolve, reject) {
      var textarea = document.createElement("textarea");
      textarea.value = text;
      textarea.setAttribute("readonly", "");
      textarea.style.position = "fixed";
      textarea.style.top = "-9999px";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      textarea.setSelectionRange(0, textarea.value.length);
      var ok = false;
      try {
        ok = document.execCommand("copy");
      } catch (error) {
        ok = false;
      }
      document.body.removeChild(textarea);
      if (ok) resolve();
      else reject(new Error("copy-failed"));
    });
  }

  function copyText(text) {
    return new Promise(function (resolve, reject) {
      var settled = false;
      var timer = null;

      function finish(ok) {
        if (settled) return;
        settled = true;
        if (timer) window.clearTimeout(timer);
        if (ok) resolve();
        else reject(new Error("copy-failed"));
      }

      function fallback() {
        legacyCopy(text).then(
          function () {
            finish(true);
          },
          function () {
            finish(false);
          }
        );
      }

      if (navigator.clipboard && window.isSecureContext) {
        timer = window.setTimeout(fallback, 500);
        navigator.clipboard.writeText(text).then(
          function () {
            finish(true);
          },
          fallback
        );
      } else {
        fallback();
      }
    });
  }

  $$("[data-copy-email]").forEach(function (button) {
    button.addEventListener("click", function () {
      copyText(config.contactEmail)
        .then(function () {
          showToast("邮箱已复制：" + config.contactEmail);
        })
        .catch(function () {
          showToast("复制失败，请手动记下：" + config.contactEmail);
        });
    });
  });

  $$("[data-copy-code]").forEach(function (button) {
    button.addEventListener("click", function () {
      var code = config.download.extractCode || "dq76";
      copyText(code)
        .then(function () {
          showToast("提取码已复制：" + code);
        })
        .catch(function () {
          showToast("复制失败，请手动记下提取码：" + code);
        });
    });
  });

  /* ---------------- FAQ：一次只展开一项 ---------------- */
  var faqItems = $$(".faq-item");
  faqItems.forEach(function (item) {
    item.addEventListener("toggle", function () {
      if (!item.open) return;
      faqItems.forEach(function (other) {
        if (other !== item) other.open = false;
      });
    });
  });

  /* ---------------- 年份 ---------------- */
  $$("[data-year]").forEach(function (el) {
    el.textContent = String(new Date().getFullYear());
  });

  /* ---------------- 初始化 ---------------- */
  applyConfig();
})();
