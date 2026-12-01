/* avipresberg.com shared script */
(function () {
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* Year + mobile nav */
  document.querySelectorAll("[data-year]").forEach(function (el) { el.textContent = new Date().getFullYear(); });
  var toggle = document.querySelector(".nav-toggle"), nav = document.getElementById("site-nav");
  if (toggle && nav) toggle.addEventListener("click", function () {
    var open = nav.classList.toggle("open"); toggle.setAttribute("aria-expanded", open);
  });

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function approved(items) {
    return (items || []).filter(function (i) { return i && i.status === "approved"; });
  }

  /* ===== Election countdown (New York State) =====
     Election Law 8-100: primary on the fourth Tuesday in June, general election on the
     Tuesday after the first Monday in November, polls open 6 AM to 9 PM Eastern.
     June is EDT (UTC-4) and the general election always falls after DST ends (UTC-5). */
  function nthWeekday(year, month, weekday, n) {
    var first = new Date(Date.UTC(year, month, 1)).getUTCDay();
    return 1 + ((weekday - first + 7) % 7) + (n - 1) * 7;
  }
  function electionsFor(year) {
    var primaryDay = nthWeekday(year, 5, 2, 4);
    var firstMonday = nthWeekday(year, 10, 1, 1);
    var generalDay = firstMonday + 1;
    return [
      { key: "primary", name: "NYS Primary Election", rule: "Fourth Tuesday in June",
        open: Date.UTC(year, 5, primaryDay, 10), close: Date.UTC(year, 5, primaryDay + 1, 1) },
      { key: "general", name: "General Election", rule: "Tuesday after the first Monday in November",
        open: Date.UTC(year, 10, generalDay, 11), close: Date.UTC(year, 10, generalDay + 1, 2) }
    ];
  }
  function fmtDate(ms) {
    return new Date(ms).toLocaleDateString("en-US", { timeZone: "America/New_York", weekday: "long", year: "numeric", month: "long", day: "numeric" });
  }
  var tally = document.getElementById("tally");
  if (tally) {
    var now = Date.now(), y = new Date().getFullYear();
    var upcoming = electionsFor(y).concat(electionsFor(y + 1), electionsFor(y + 2))
      .filter(function (e) { return e.close > now; })
      .sort(function (a, b) { return a.open - b.open; });
    var next = upcoming[0];
    document.getElementById("next-name").textContent = next.name;
    document.getElementById("next-date").textContent = fmtDate(next.open);
    var rows = upcoming.slice(0, 2).map(function (e) {
      return '<div class="elections-row"><div><strong>' + e.name + '</strong><span>' + e.rule + '</span></div>' +
        '<div class="mono">' + fmtDate(e.open) + '<br>6 AM to 9 PM</div></div>';
    }).join("");
    document.getElementById("elections-table").innerHTML = rows;
    var pad = function (n) { return String(n).padStart(2, "0"); };
    var status = document.getElementById("polls-status");
    var tick = function () {
      var t = Date.now();
      if (t >= next.open && t < next.close) {
        status.textContent = "Polls are open now, until 9 PM. If you are in line by 9 PM, you can vote.";
        ["t-days", "t-hours", "t-mins", "t-secs"].forEach(function (id) { document.getElementById(id).textContent = "00"; });
        return;
      }
      var diff = Math.max(0, next.open - t);
      document.getElementById("t-days").textContent = Math.floor(diff / 864e5);
      document.getElementById("t-hours").textContent = pad(Math.floor((diff % 864e5) / 36e5));
      document.getElementById("t-mins").textContent = pad(Math.floor((diff % 36e5) / 6e4));
      document.getElementById("t-secs").textContent = pad(Math.floor((diff % 6e4) / 1e3));
    };
    tick(); setInterval(tick, 1000);
  }

  /* ===== Approval-gated content =====
     Only entries with "status": "approved" are ever shown. Proposed entries
     (status "pending") stay in the JSON and never render. */
  var desk = document.getElementById("desk-strip");
  if (desk) {
    fetch("/data/on-my-desk.json", { cache: "no-store" }).then(function (r) { return r.json(); }).then(function (d) {
      var items = approved(d.items).sort(function (a, b) { return String(b.approved_on).localeCompare(String(a.approved_on)); });
      if (!items.length) return;
      document.getElementById("desk-text").textContent = items[0].text;
      desk.hidden = false;
    }).catch(function () {});
  }
  var work = document.getElementById("current-work");
  if (work) {
    fetch("/data/current-work.json", { cache: "no-store" }).then(function (r) { return r.json(); }).then(function (d) {
      var items = approved(d.items).sort(function (a, b) { return (a.order || 99) - (b.order || 99); });
      if (!items.length) return;
      document.getElementById("work-ledger").innerHTML = items.map(function (i) {
        var link = i.link ? ' <a href="' + esc(i.link) + '" target="_blank" rel="noopener">Learn more</a>' : "";
        return '<div class="ledger-row"><span class="label">' + esc(i.label) + '</span><div><h3>' + esc(i.title) + '</h3><p>' + esc(i.text) + link + '</p></div></div>';
      }).join("");
      work.hidden = false;
      observeReveal(work.querySelectorAll(".reveal"));
    }).catch(function () {});
  }

  /* ===== Field Notes filter ===== */
  document.querySelectorAll(".filter-row").forEach(function (row) {
    var list = document.getElementById(row.getAttribute("data-list"));
    row.querySelectorAll(".filter-btn").forEach(function (btn) {
      btn.addEventListener("click", function () {
        row.querySelectorAll(".filter-btn").forEach(function (b) { b.setAttribute("aria-pressed", b === btn); });
        var f = btn.getAttribute("data-filter");
        list.querySelectorAll("li").forEach(function (li) { li.hidden = f !== "all" && li.getAttribute("data-kind") !== f; });
      });
    });
  });

  /* ===== Motion ===== */
  var io = (!reduceMotion && "IntersectionObserver" in window) ? new IntersectionObserver(function (entries) {
    entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
  }, { threshold: 0.12 }) : null;
  function observeReveal(els) {
    els.forEach(function (el) { if (io) io.observe(el); else el.classList.add("in"); });
  }
  observeReveal(document.querySelectorAll(".reveal"));

  if (!reduceMotion && "IntersectionObserver" in window) {
    var emphIO = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { e.target.classList.toggle("on", e.isIntersecting); });
    }, { rootMargin: "-38% 0px -38% 0px" });
    document.querySelectorAll(".emph").forEach(function (el) { emphIO.observe(el); });
  } else {
    document.querySelectorAll(".emph").forEach(function (el) { el.classList.add("on"); });
  }

  var well = document.getElementById("photo-well");
  if (well && !reduceMotion) {
    var ticking = false;
    window.addEventListener("scroll", function () {
      if (ticking) return; ticking = true;
      requestAnimationFrame(function () {
        well.style.transform = "translateY(" + Math.max(-30, Math.min(30, window.scrollY * 0.05)) + "px)";
        ticking = false;
      });
    }, { passive: true });
  }
})();
