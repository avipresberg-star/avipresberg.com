  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function approved(items) {
    return (items || []).filter(function (i) { return i && i.status === "approved"; });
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
