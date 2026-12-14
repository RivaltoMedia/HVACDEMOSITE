/* Page behavior. Business details live in settings.js, not here. */
(function () {
  "use strict";
  var S = window.SITE;
  var $ = function (s, el) { return (el || document).querySelector(s); };
  var $$ = function (s, el) { return Array.prototype.slice.call((el || document).querySelectorAll(s)); };
  var DEFAULT_NAME = "Calloway & Frost";

  /* ---------- Fill in business details ---------- */
  var digits = S.phone.replace(/\D/g, "");
  var tel = "tel:+" + (digits.length === 10 ? "1" + digits : digits);
  var values = { name: S.name, tagline: S.tagline, region: S.region, phone: S.phone, email: S.email, agency: S.agency };

  $$("[data-site]").forEach(function (el) {
    var v = values[el.dataset.site];
    if (v) el.textContent = v;
  });
  $$("[data-tel]").forEach(function (el) { el.href = tel; });
  $$("[data-mail]").forEach(function (el) { el.href = "mailto:" + S.email; });
  $$("[data-year]").forEach(function (el) { el.textContent = new Date().getFullYear(); });
  $$("[data-demo]").forEach(function (el) { el.hidden = !S.demo; });
  $$("[data-cities]").forEach(function (el) {
    el.innerHTML = "";
    S.cities.forEach(function (c) { var li = document.createElement("li"); li.textContent = c; el.appendChild(li); });
  });

  if (S.name !== DEFAULT_NAME) {
    document.title = document.title.split(DEFAULT_NAME).join(S.name);
    $$("meta[content]").forEach(function (m) { m.content = m.content.split(DEFAULT_NAME).join(S.name); });
  }
  $$("[data-owner]").forEach(function (el) { el.textContent = S.demo ? S.agency : S.name; });
  if (!S.demo) {
    var robots = $('meta[name="robots"]');
    if (robots) robots.remove();
    $$("meta[content]").forEach(function (m) { m.content = m.content.replace(/ A fictional portfolio concept for .*$/, ""); });
  }

  /* ---------- Opening hours ---------- */
  var DAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  var WEEK = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
  function mins(t) { var p = t.split(":"); return +p[0] * 60 + +p[1]; }
  function clock(t) {
    var p = t.split(":"), h = +p[0], m = p[1];
    return (h % 12 || 12) + (m === "00" ? "" : ":" + m) + (h < 12 ? " am" : " pm");
  }
  function now() {
    var parts = {};
    new Intl.DateTimeFormat("en-US", { timeZone: S.timezone, weekday: "long", hour: "2-digit", minute: "2-digit", hourCycle: "h23" })
      .formatToParts(new Date()).forEach(function (p) { parts[p.type] = p.value; });
    return { day: parts.weekday, min: +parts.hour * 60 + +parts.minute };
  }
  function statusText() {
    var n = now(), today = S.hours[n.day];
    if (today && n.min >= mins(today[0]) && n.min < mins(today[1])) return "Office open now, until " + clock(today[1]);
    if (today && n.min < mins(today[0])) return "Office opens today at " + clock(today[0]);
    var i = DAYS.indexOf(n.day);
    for (var k = 1; k <= 7; k++) {
      var d = DAYS[(i + k) % 7];
      if (S.hours[d]) return "Office closed. Opens " + (k === 1 ? "tomorrow" : d) + " at " + clock(S.hours[d][0]);
    }
    return "Call for hours";
  }
  $$("[data-status]").forEach(function (el) { el.textContent = statusText(); });
  $$("[data-hours]").forEach(function (body) {
    var t = now().day;
    body.innerHTML = "";
    WEEK.forEach(function (d) {
      var tr = document.createElement("tr"), th = document.createElement("th"), td = document.createElement("td");
      th.scope = "row"; th.textContent = d;
      td.textContent = S.hours[d] ? clock(S.hours[d][0]) + " to " + clock(S.hours[d][1]) : "Closed";
      if (d === t) tr.className = "today";
      tr.appendChild(th); tr.appendChild(td); body.appendChild(tr);
    });
  });

  /* ---------- Mobile menu ---------- */
  var menuBtn = $(".menu-btn"), nav = $("#nav");
  function setMenu(open) {
    nav.classList.toggle("open", open);
    menuBtn.setAttribute("aria-expanded", open);
    menuBtn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  }
  menuBtn.addEventListener("click", function () { setMenu(menuBtn.getAttribute("aria-expanded") !== "true"); });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && nav.classList.contains("open")) { setMenu(false); menuBtn.focus(); }
  });
  document.addEventListener("click", function (e) {
    if (nav.classList.contains("open") && !e.target.closest(".header")) setMenu(false);
  });

  /* ---------- Problem finder (home) ---------- */
  var items = $$(".finder-item");
  if (items.length) {
    var wide = window.matchMedia("(min-width: 60rem)");
    var show = function (target, open) {
      items.forEach(function (it) {
        var on = it === target && open;
        $("button", it).setAttribute("aria-expanded", on);
        $(".finder-panel", it).hidden = !on;
      });
    };
    items.forEach(function (it) {
      $("button", it).addEventListener("click", function () {
        var isOpen = this.getAttribute("aria-expanded") === "true";
        /* On wide screens one answer always stays open; on phones a second tap closes it. */
        show(it, wide.matches ? true : !isOpen);
        if (!wide.matches && !isOpen) {
          var top = this.getBoundingClientRect().top;
          if (top < 80 || top > window.innerHeight * 0.6) this.scrollIntoView({ block: "start" });
        }
      });
    });
    show(items[0], true);
  }

  /* ---------- Service list photo swap (home) ---------- */
  var photos = $$(".index-photo img");
  $$(".index-list a[data-photo]").forEach(function (a) {
    var swap = function () { photos.forEach(function (p) { p.classList.toggle("on", p.dataset.photo === a.dataset.photo); }); };
    a.addEventListener("pointerenter", swap);
    a.addEventListener("focus", swap);
  });

  /* ---------- Services page: highlight current section ---------- */
  var jump = $$(".jump a");
  if (jump.length && "IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        jump.forEach(function (a) {
          var on = a.hash === "#" + e.target.id;
          a.classList.toggle("on", on);
          if (on) a.setAttribute("aria-current", "true"); else a.removeAttribute("aria-current");
        });
      });
    }, { rootMargin: "-25% 0px -65% 0px" });
    $$(".service").forEach(function (s) { io.observe(s); });
  }

  /* ---------- Plan prices ---------- */
  var plans = $(".plans");
  if (plans) {
    var pick = function (n) { return $('input[name="' + n + '"]:checked').value; };
    var update = function () {
      var yearly = pick("billing") === "yearly", extra = +pick("systems") - 1;
      $$("[data-price]").forEach(function (el) {
        var p = S.plans[el.dataset.price];
        el.textContent = "$" + (yearly ? p.yearly + extra * p.extraYearly : p.monthly + extra * p.extraMonthly);
      });
      $$("[data-per]").forEach(function (el) {
        el.textContent = (yearly ? "a year" : "a month") + " for " + (extra ? extra + 1 + " systems" : "1 system");
      });
      $("#price-live").textContent = "Prices now shown " + (yearly ? "per year" : "per month") + " for " + (extra ? extra + 1 + " systems." : "1 system.");
      plans.dataset.show = pick("plan");
    };
    $$(".plan-tools input").forEach(function (i) { i.addEventListener("change", update); });
    update();
    $("#price-live").textContent = "";
  }

  /* ---------- Service request form ---------- */
  var form = $("#request");
  if (form) {
    var box = $("#request-box"), summary = $("#form-summary"), done = $("#request-done");
    var q = new URLSearchParams(location.search);

    if (q.get("service")) {
      var opt = $$("option", form.service).filter(function (o) { return o.value === q.get("service"); })[0];
      if (opt) form.service.value = opt.value;
    }
    var ISSUES = {
      "no-heat": "My furnace won't start.",
      "cool-air": "The furnace runs, but the air coming out is cool.",
      "no-cooling": "The AC runs, but the house isn't cooling.",
      "noise": "The system is making a new or loud noise.",
      "uneven": "Some rooms never get comfortable.",
      "dry-air": "The air is very dry indoors."
    };
    var ISSUE_SERVICE = {
      "no-heat": "furnace", "cool-air": "furnace", "no-cooling": "ac",
      "noise": "other", "uneven": "airflow", "dry-air": "air-quality"
    };
    if (ISSUES[q.get("issue")]) {
      form.details.value = ISSUES[q.get("issue")];
      form.service.value = ISSUE_SERVICE[q.get("issue")];
    }
    if (q.get("issue") === "no-heat" || q.get("issue") === "no-cooling") form.urgency.value = "No heat or no cooling now";

    var rules = {
      name: function (v) { return v ? "" : "Enter your name."; },
      phone: function (v) {
        var d = v.replace(/\D/g, "").replace(/^1(?=\d{10}$)/, "");
        return d.length === 10 ? "" : "Enter a 10-digit phone number, such as 555 555 5555.";
      },
      email: function (v) {
        if (!v) return form.contact.value === "Email" ? "Enter an email address, or choose phone or text instead." : "";
        return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v) ? "" : "Enter an email address in the format name@example.com.";
      },
      zip: function (v) { return /^\d{5}$/.test(v) ? "" : "Enter a 5-digit ZIP code."; },
      service: function (v) { return v ? "" : "Choose the service you need."; },
      details: function (v) { return v.length >= 10 ? "" : "Tell us a little about the problem (at least 10 characters)."; }
    };
    var setError = function (name, msg) {
      var el = form[name], id = el.id + "-error", err = document.getElementById(id);
      if (msg) {
        if (!err) { err = document.createElement("span"); err.id = id; err.className = "error"; el.parentNode.appendChild(err); }
        err.textContent = msg;
        el.setAttribute("aria-invalid", "true");
        el.setAttribute("aria-describedby", ((el.dataset.hint || "") + " " + id).trim());
      } else {
        if (err) err.remove();
        el.removeAttribute("aria-invalid");
        if (el.dataset.hint) el.setAttribute("aria-describedby", el.dataset.hint); else el.removeAttribute("aria-describedby");
      }
    };
    var tried = false;
    var check = function (name) {
      var m = rules[name](form[name].value.trim());
      setError(name, m);
      if (!summary.hidden && !$(".error", form)) summary.hidden = true;
      return !m;
    };

    Object.keys(rules).forEach(function (n) {
      form[n].addEventListener("blur", function () { if (tried || form[n].value.trim()) check(n); });
      form[n].addEventListener("input", function () { if (form[n].getAttribute("aria-invalid")) check(n); });
    });
    $$('input[name="contact"]', form).forEach(function (r) {
      r.addEventListener("change", function () { if (tried) check("email"); });
    });

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      tried = true;
      var bad = Object.keys(rules).filter(function (n) { return !check(n); });
      if (bad.length) {
        summary.hidden = false;
        summary.textContent = bad.length === 1 ? "One field needs attention before you can continue." : bad.length + " fields need attention before you can continue.";
        form[bad[0]].focus();
        return;
      }
      summary.hidden = true;
      var rows = [
        ["Name", form.name.value], ["Phone", form.phone.value], ["Email", form.email.value], ["ZIP code", form.zip.value],
        ["Service", form.service.options[form.service.selectedIndex].text], ["How soon", form.urgency.value],
        ["Reply by", form.contact.value], ["Details", form.details.value]
      ];
      var dl = $("dl", done);
      dl.innerHTML = "";
      rows.forEach(function (r) {
        if (!r[1].trim()) return;
        var dt = document.createElement("dt"), dd = document.createElement("dd");
        dt.textContent = r[0]; dd.textContent = r[1].trim();
        dl.appendChild(dt); dl.appendChild(dd);
      });
      box.hidden = true; done.hidden = false;
      $("h2", done).focus();
      done.scrollIntoView({ block: "start" });
    });
    $("#request-again").addEventListener("click", function () {
      form.reset(); tried = false;
      Object.keys(rules).forEach(function (n) { setError(n, ""); });
      done.hidden = true; box.hidden = false; form.name.focus();
    });
  }
})();
