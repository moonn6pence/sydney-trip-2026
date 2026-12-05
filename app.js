(function () {
  var T = window.TRIP;
  var TYPE = {
    move: { label: "이동", icon: "🚆" },
    sight: { label: "구경", icon: "📍" },
    food: { label: "식사", icon: "🍽️" },
    rest: { label: "휴식", icon: "🛋️" },
    tour: { label: "투어", icon: "🚌" },
    book: { label: "예약", icon: "⭐" }
  };

  function mapUrl(q) {
    return "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(q);
  }
  function el(tag, cls, html) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (html != null) e.innerHTML = html;
    return e;
  }
  function esc(s) {
    return String(s).replace(/[&<>"]/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
    });
  }

  // storage (may be unavailable)
  var store = {
    get: function (k) { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } },
    set: function (k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  };

  document.getElementById("hotel-link").href = mapUrl(T.hotel);

  // Sydney "today"
  var todayStr;
  try {
    todayStr = new Intl.DateTimeFormat("en-CA", { timeZone: "Australia/Sydney" }).format(new Date());
  } catch (e) { todayStr = ""; }

  var tabs = document.getElementById("tabs");
  var daysWrap = document.getElementById("days");

  T.days.forEach(function (d, i) {
    var id = "d" + d.date.replace(/-/g, "");
    var a = el("a", "tab" + (d.date === todayStr ? " today" : ""));
    a.href = "#" + id;
    a.innerHTML = '<span class="t-date">' + d.label + '</span><span class="t-dow">' + d.dow + "</span>";
    tabs.appendChild(a);

    var sec = el("article", "day" + (d.date === todayStr ? " is-today" : ""));
    sec.id = id;
    var head = el("header", "day-head");
    head.innerHTML =
      '<p class="day-num">DAY ' + i + " · " + d.label + " (" + d.dow + ")" +
      (d.date === todayStr ? ' <span class="pill">오늘</span>' : "") + "</p>" +
      "<h2>" + esc(d.title) + "</h2>" +
      (d.note ? '<p class="day-note">' + esc(d.note) + "</p>" : "");
    sec.appendChild(head);

    var ol = el("ol", "timeline");
    d.items.forEach(function (it) {
      var t = TYPE[it.type] || TYPE.sight;
      var li = el("li", "ev ev-" + it.type);
      li.innerHTML =
        '<div class="ev-time">' + esc(it.time) + "</div>" +
        '<div class="ev-dot" aria-hidden="true">' + t.icon + "</div>" +
        '<div class="ev-body">' +
        '<h3>' + esc(it.title) + "</h3>" +
        (it.desc ? "<p>" + esc(it.desc) + "</p>" : "") +
        (it.map ? '<a class="map" href="' + mapUrl(it.map) + '" target="_blank" rel="noopener">지도 열기 ↗</a>' : "") +
        "</div>";
      ol.appendChild(li);
    });
    sec.appendChild(ol);
    daysWrap.appendChild(sec);
  });

  function renderChecks(listId, items, key) {
    var saved = store.get(key) || {};
    var ul = document.getElementById(listId);
    items.forEach(function (c) {
      var li = el("li");
      var checked = saved[c.id] != null ? saved[c.id] : !!c.done;
      li.innerHTML =
        '<label><input type="checkbox"' + (checked ? " checked" : "") + '><span>' + esc(c.text) + "</span></label>";
      li.querySelector("input").addEventListener("change", function (e) {
        saved[c.id] = e.target.checked;
        store.set(key, saved);
      });
      ul.appendChild(li);
    });
  }
  renderChecks("checks", T.checklist, "sydney-checklist");
  renderChecks("shop", T.shopping, "sydney-shopping");

  // highlight active tab on scroll
  var links = Array.prototype.slice.call(tabs.querySelectorAll("a"));
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          links.forEach(function (l) {
            var on = l.getAttribute("href") === "#" + en.target.id;
            l.classList.toggle("active", on);
            if (on && l.scrollIntoView) {
              tabs.scrollTo({ left: l.offsetLeft - tabs.clientWidth / 2 + l.clientWidth / 2, behavior: "smooth" });
            }
          });
        }
      });
    }, { rootMargin: "-40% 0px -55% 0px" });
    document.querySelectorAll(".day").forEach(function (s) { io.observe(s); });
  }

  // jump to today during the trip
  if (!location.hash) {
    var t = document.querySelector(".day.is-today");
    if (t) setTimeout(function () { t.scrollIntoView(); }, 50);
  }
})();
