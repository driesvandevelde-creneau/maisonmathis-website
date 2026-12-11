(function () {
  "use strict";

  /* ---- live open/closed, in each house's own time zone ---- */
  var VENUES = {
    ar: { tz: "Asia/Dubai", hours: [[8, 25], [8, 25], [8, 25], [8, 25], [8, 25], [8, 25], [8, 25]] },
    palm: { tz: "Asia/Dubai", hours: [[7, 24], [7, 24], [7, 24], [7, 24], [7, 25], [7, 25], [7, 24]] },
    emaar: { tz: "Asia/Dubai", hours: [[6, 24], [6, 24], [6, 24], [6, 24], [6, 24], [6, 25], [6, 25]] },
    hasselt: { tz: "Europe/Brussels", hours: [[9, 25], [9, 25], [9, 25], [9, 25], [9, 25], [9, 25], [9, 25]] }
  };

  function localParts(tz) {
    try {
      var fmt = new Intl.DateTimeFormat("en-GB", {
        timeZone: tz, hour12: false,
        weekday: "short", hour: "2-digit", minute: "2-digit"
      });
      var parts = {};
      fmt.formatToParts(new Date()).forEach(function (p) { parts[p.type] = p.value; });
      var days = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };
      return {
        day: days[parts.weekday],
        mins: parseInt(parts.hour, 10) * 60 + parseInt(parts.minute, 10)
      };
    } catch (e) { return null; }
  }

  function state(key) {
    var v = VENUES[key];
    var now = localParts(v.tz);
    if (!now || typeof now.day !== "number") return null;

    // a window may run past midnight: check today's and yesterday's
    function within(dayIdx, offsetMins) {
      var h = v.hours[dayIdx];
      if (!h) return false;
      var start = h[0] * 60, end = h[1] * 60;
      var t = now.mins + offsetMins;
      return t >= start && t < end;
    }
    var yday = (now.day + 6) % 7;
    if (within(now.day, 0)) return { open: true, closes: v.hours[now.day][1] };
    if (within(yday, 24 * 60)) return { open: true, closes: v.hours[yday][1] };
    return { open: false, opens: v.hours[now.day][0] };
  }

  function hhmm(h) { var x = h % 24; if (x === 0) return "midnight"; return (x < 10 ? "0" : "") + x + ":00"; }

  document.querySelectorAll(".status[data-venue]").forEach(function (el) {
    var s = state(el.getAttribute("data-venue"));
    var txt = el.querySelector(".state");
    if (!s) { el.classList.add("shut"); txt.textContent = "See opening hours"; return; }
    if (s.open) {
      el.classList.add("open");
      txt.textContent = "Open now · until " + hhmm(s.closes);
    } else {
      el.classList.add("shut");
      txt.textContent = "Closed · opens " + hhmm(s.opens);
    }
  });

  /* ---- menus: the real menu pages, as a two-page preview and a full-screen reader ---- */
  var MENU_PAGES = {
    "ar-breakfast": [
      "/assets/img/menu-ar-breakfast-01.webp",
      "/assets/img/menu-ar-breakfast-02.webp"
    ],
    "ar-lunch": [
      "/assets/img/menu-ar-lunch-01.webp",
      "/assets/img/menu-ar-lunch-02-0a2544.webp",
      "/assets/img/menu-ar-lunch-03.webp",
      "/assets/img/menu-ar-lunch-04.webp",
      "/assets/img/menu-ar-lunch-05.webp",
      "/assets/img/menu-ar-lunch-06.webp",
      "/assets/img/menu-ar-lunch-07.webp",
      "/assets/img/menu-ar-lunch-08.webp",
      "/assets/img/menu-ar-lunch-09.webp",
      "/assets/img/menu-ar-lunch-10.webp",
      "/assets/img/menu-ar-lunch-11.webp",
      "/assets/img/menu-ar-lunch-12.webp",
      "/assets/img/menu-ar-lunch-13.webp",
      "/assets/img/menu-ar-lunch-14-7a5c3c.webp",
      "/assets/img/menu-ar-lunch-15.webp",
      "/assets/img/menu-ar-lunch-16-aec0f1.webp",
      "/assets/img/menu-ar-lunch-17.webp",
      "/assets/img/menu-ar-lunch-18-e726b8.webp",
      "/assets/img/menu-ar-lunch-19.webp",
      "/assets/img/menu-ar-lunch-20.webp"
    ],
    "palm-breakfast": [
      "/assets/img/menu-palm-breakfast-01.webp",
      "/assets/img/menu-palm-breakfast-02.webp"
    ],
    "palm-lunch": [
      "/assets/img/menu-palm-lunch-01.webp",
      "/assets/img/menu-palm-lunch-02.webp",
      "/assets/img/menu-palm-lunch-03.webp",
      "/assets/img/menu-palm-lunch-04.webp",
      "/assets/img/menu-palm-lunch-05.webp",
      "/assets/img/menu-palm-lunch-06.webp",
      "/assets/img/menu-palm-lunch-07.webp",
      "/assets/img/menu-palm-lunch-08.webp",
      "/assets/img/menu-palm-lunch-09.webp",
      "/assets/img/menu-palm-lunch-10.webp",
      "/assets/img/menu-palm-lunch-11.webp",
      "/assets/img/menu-palm-lunch-12.webp",
      "/assets/img/menu-palm-lunch-13.webp",
      "/assets/img/menu-palm-lunch-14.webp",
      "/assets/img/menu-palm-lunch-15.webp",
      "/assets/img/menu-palm-lunch-16.webp",
      "/assets/img/menu-palm-lunch-17.webp",
      "/assets/img/menu-palm-lunch-18.webp",
      "/assets/img/menu-palm-lunch-19.webp"
    ],
    "hasselt-breakfast": [
      "/assets/img/menu-hasselt-breakfast-01.webp",
      "/assets/img/menu-hasselt-breakfast-02.webp"
    ],
    "hasselt-lunch": [
      "/assets/img/menu-hasselt-lunch-01.webp",
      "/assets/img/menu-hasselt-lunch-02.webp",
      "/assets/img/menu-hasselt-lunch-03.webp",
      "/assets/img/menu-hasselt-lunch-04.webp",
      "/assets/img/menu-hasselt-lunch-05.webp",
      "/assets/img/menu-hasselt-lunch-06.webp",
      "/assets/img/menu-hasselt-lunch-07.webp",
      "/assets/img/menu-hasselt-lunch-08.webp",
      "/assets/img/menu-hasselt-lunch-09.webp",
      "/assets/img/menu-hasselt-lunch-10.webp",
      "/assets/img/menu-hasselt-lunch-11.webp"
    ],
    "hasselt-drinks": [
      "/assets/img/menu-hasselt-drinks-01.webp",
      "/assets/img/menu-hasselt-drinks-02.webp",
      "/assets/img/menu-hasselt-drinks-03.webp",
      "/assets/img/menu-hasselt-drinks-04.webp",
      "/assets/img/menu-hasselt-drinks-05.webp",
      "/assets/img/menu-hasselt-drinks-06.webp",
      "/assets/img/menu-hasselt-drinks-07.webp",
      "/assets/img/menu-hasselt-drinks-08.webp",
      "/assets/img/menu-hasselt-drinks-09.webp"
    ],
    "emaar-brunch": [
      "/assets/img/menu-emaar-brunch-01.webp",
      "/assets/img/menu-emaar-brunch-02.webp",
      "/assets/img/menu-emaar-brunch-03.webp",
      "/assets/img/menu-emaar-brunch-04.webp"
    ],
    "emaar-nye": [
      "/assets/img/menu-emaar-nye-01.webp",
      "/assets/img/menu-emaar-nye-02.webp",
      "/assets/img/menu-emaar-nye-03.webp",
      "/assets/img/menu-emaar-nye-04.webp"
    ],
    "emaar-breakfast": [
      "/assets/img/menu-emaar-breakfast-01.webp",
      "/assets/img/menu-emaar-breakfast-02.webp",
      "/assets/img/menu-emaar-breakfast-03.webp",
      "/assets/img/menu-emaar-breakfast-04.webp"
    ],
    "emaar-lunch": [
      "/assets/img/menu-emaar-lunch-01.webp",
      "/assets/img/menu-emaar-lunch-02.webp",
      "/assets/img/menu-emaar-lunch-03.webp",
      "/assets/img/menu-emaar-lunch-04.webp",
      "/assets/img/menu-emaar-lunch-05.webp",
      "/assets/img/menu-emaar-lunch-06.webp",
      "/assets/img/menu-emaar-lunch-07.webp",
      "/assets/img/menu-emaar-lunch-08.webp",
      "/assets/img/menu-emaar-lunch-09.webp"
    ],
    "emaar-drinks": [
      "/assets/img/menu-emaar-drinks-01.webp",
      "/assets/img/menu-emaar-drinks-02.webp",
      "/assets/img/menu-emaar-drinks-03.webp",
      "/assets/img/menu-emaar-drinks-04.webp",
      "/assets/img/menu-emaar-drinks-05.webp",
      "/assets/img/menu-emaar-drinks-06.webp",
      "/assets/img/menu-emaar-drinks-07.webp"
    ]
  };
  /* the Arabian Ranches booklet carries its drinks list on pages 14-19 of the lunch & dinner scans */
  MENU_PAGES["ar-drinks"] = MENU_PAGES["ar-lunch"].slice(13, 19);
  var MENU_TITLES = { breakfast: "Breakfast", lunch: "Lunch & dinner", drinks: "Drinks", brunch: "Christmas Day Brunch", nye: "New Year\u2019s Eve" };
  var HOUSE_NAMES = { ar: "Arabian Ranches", palm: "voco The Palm", hasselt: "Hasselt", emaar: "Dubai South" };
  var typeOf = { ar: "lunch", palm: "lunch", hasselt: "lunch", emaar: "lunch" };
  var spreadAt = {};

  function bookPages(loc) { return MENU_PAGES[loc + "-" + typeOf[loc]] || []; }

  function renderBook(loc) {
    var book = document.querySelector('.mn-book[data-loc="' + loc + '"]');
    if (!book) return;
    var pages = bookPages(loc), type = typeOf[loc], key = loc + "-" + type;
    book.hidden = pages.length === 0;
    if (!pages.length) return;
    var at = spreadAt[key] || 0;
    book.setAttribute("data-type", type);
    var btns = book.querySelectorAll(".mn-pg");
    [0, 1].forEach(function (n) {
      var i = at + n, b = btns[n], im = b.querySelector("img");
      if (i < pages.length) {
        b.hidden = false; b.setAttribute("data-page", i);
        im.src = pages[i];
        im.alt = HOUSE_NAMES[loc] + " " + MENU_TITLES[type].toLowerCase() + " menu, page " + (i + 1);
        b.setAttribute("aria-label", "Open page " + (i + 1) + " in the reader");
      } else { b.hidden = true; }
    });
    var last = Math.min(at + 2, pages.length);
    book.querySelector(".mn-count").textContent = (at + 1 === last ? "Page " + last : "Pages " + (at + 1) + " - " + last) + " of " + pages.length;
    book.querySelector('[data-dir="-1"]').disabled = at <= 0;
    book.querySelector('[data-dir="1"]').disabled = at + 2 >= pages.length;
  }
  function renderBooks() { Object.keys(HOUSE_NAMES).forEach(renderBook); }

  function setType(loc, type) {
    var panel = document.querySelector('.mn-panel[data-loc="' + loc + '"]');
    var hasSheet = panel && panel.querySelector('.menu-sheet[data-menu="' + type + '"]');
    if (!MENU_PAGES[loc + "-" + type] && !hasSheet) return;
    typeOf[loc] = type;
    if (panel) {
      panel.querySelectorAll("[data-menu-tab]").forEach(function (t) {
        t.setAttribute("aria-pressed", String(t.getAttribute("data-menu-tab") === type));
      });
      /* the menu as text: one sheet per menu */
      panel.querySelectorAll(".menu-sheet").forEach(function (sh) { sh.hidden = sh.getAttribute("data-menu") !== type; });
    }
    renderBook(loc);
  }

  document.querySelectorAll("[data-menu-tab]").forEach(function (t) {
    t.addEventListener("click", function () {
      var panel = t.closest(".mn-panel");
      if (panel) setType(panel.getAttribute("data-loc"), t.getAttribute("data-menu-tab"));
    });
  });
  document.querySelectorAll(".mn-book").forEach(function (book) {
    var loc = book.getAttribute("data-loc");
    book.querySelectorAll(".mn-nav").forEach(function (nb) {
      nb.addEventListener("click", function () {
        var key = loc + "-" + typeOf[loc];
        var next = (spreadAt[key] || 0) + 2 * parseInt(nb.getAttribute("data-dir"), 10);
        spreadAt[key] = Math.max(0, Math.min(next, Math.max(0, bookPages(loc).length - 1)));
        renderBook(loc);
      });
    });
    book.querySelectorAll(".mn-pg").forEach(function (pg) {
      pg.addEventListener("click", function () { openReader(loc, parseInt(pg.getAttribute("data-page"), 10) || 0, pg); });
    });
  });
  document.querySelectorAll("[data-read]").forEach(function (b) {
    b.addEventListener("click", function () {
      var loc = b.getAttribute("data-read"), t = b.getAttribute("data-read-type");
      if (t && MENU_PAGES[loc + "-" + t]) setType(loc, t);      /* which menu this button opens */
      openReader(loc, 0, b);
    });
  });

  /* full-screen reader */
  var reader = document.getElementById("menuReader");
  var rLoc = "ar", rPage = 0, lastFocus = null;
  if (reader) {
    var rImg = document.getElementById("rImg"), rCount = document.getElementById("rCount"),
        rPrev = document.getElementById("rPrev"), rNext = document.getElementById("rNext"),
        rStage = document.getElementById("rStage"), rThumbs = document.getElementById("rThumbs"),
        rTitle = document.getElementById("rTitle");
    function rPages() { return bookPages(rLoc); }
    function buildThumbs() {
      rThumbs.innerHTML = "";
      rPages().forEach(function (_, i) {
        var b = document.createElement("button");
        b.className = "thumb"; b.type = "button"; b.textContent = String(i + 1);
        b.addEventListener("click", function () { showPage(i); });
        rThumbs.appendChild(b);
      });
    }
    function showPage(i) {
      var pages = rPages();
      rPage = Math.max(0, Math.min(pages.length - 1, i));
      rImg.src = pages[rPage];
      rImg.alt = HOUSE_NAMES[rLoc] + " " + MENU_TITLES[typeOf[rLoc]].toLowerCase() + " menu, page " + (rPage + 1) + " of " + pages.length;
      rCount.textContent = "Page " + (rPage + 1) + " of " + pages.length;
      rPrev.disabled = rPage === 0;
      rNext.disabled = rPage === pages.length - 1;
      Array.prototype.forEach.call(rThumbs.children, function (t, k) { t.setAttribute("aria-current", String(k === rPage)); });
      rStage.scrollTop = 0;
      if (rPage + 1 < pages.length) { var n = new Image(); n.src = pages[rPage + 1]; }
    }
    function readerChrome() {
      rTitle.textContent = HOUSE_NAMES[rLoc] + " \u00B7 " + MENU_TITLES[typeOf[rLoc]];
      reader.querySelectorAll("[data-rtype]").forEach(function (b) {
        var t = b.getAttribute("data-rtype");
        b.hidden = !MENU_PAGES[rLoc + "-" + t];
        b.setAttribute("aria-current", String(t === typeOf[rLoc]));
      });
    }
    window.openReader = function (loc, page, opener) {
      lastFocus = opener || document.activeElement;
      rLoc = loc;
      reader.hidden = false;
      document.body.style.overflow = "hidden";
      readerChrome(); buildThumbs(); showPage(page || 0);
      document.getElementById("rClose").focus();
    };
    function closeReader() {
      reader.hidden = true;
      document.body.style.overflow = "";
      if (lastFocus && lastFocus.focus) lastFocus.focus();
    }
    reader.querySelectorAll("[data-rtype]").forEach(function (b) {
      b.addEventListener("click", function () {
        setType(rLoc, b.getAttribute("data-rtype"));
        readerChrome(); buildThumbs(); showPage(0);
      });
    });
    rPrev.addEventListener("click", function () { showPage(rPage - 1); });
    rNext.addEventListener("click", function () { showPage(rPage + 1); });
    document.getElementById("rClose").addEventListener("click", closeReader);
    reader.addEventListener("click", function (e) { if (e.target === reader || e.target === rStage) closeReader(); });
    document.addEventListener("keydown", function (e) {
      if (reader.hidden) return;
      if (e.key === "Escape") closeReader();
      else if (e.key === "ArrowRight") showPage(rPage + 1);
      else if (e.key === "ArrowLeft") showPage(rPage - 1);
    });
    var x0 = null;
    rStage.addEventListener("touchstart", function (e) { x0 = e.changedTouches[0].clientX; }, { passive: true });
    rStage.addEventListener("touchend", function (e) {
      if (x0 === null) return;
      var dx = e.changedTouches[0].clientX - x0;
      if (Math.abs(dx) > 60) showPage(rPage + (dx < 0 ? 1 : -1));
      x0 = null;
    }, { passive: true });
  }
  renderBooks();

  /* ---- menus: choose a house ---- */
  var mnBtns = document.querySelectorAll(".mn-loc");
  var mnPanels = document.querySelectorAll(".mn-panel");
  function selectMenuHouse(loc) {
    mnBtns.forEach(function (b) { b.setAttribute("aria-pressed", String(b.getAttribute("data-menu-loc") === loc)); });
    mnPanels.forEach(function (pn) { pn.hidden = pn.getAttribute("data-loc") !== loc; });
  }
  mnBtns.forEach(function (b) {
    b.addEventListener("click", function () { selectMenuHouse(b.getAttribute("data-menu-loc")); });
  });
  document.querySelectorAll("a[data-menu-loc]").forEach(function (a) {
    a.addEventListener("click", function () { selectMenuHouse(a.getAttribute("data-menu-loc")); });
  });

  /* ---- weekly overview: venue filter + today marker ---- */
  var buttons = document.querySelectorAll(".filter");
  var days = document.querySelectorAll(".wk-day");
  function applyFilter(want) {
    days.forEach(function (day) {
      var shown = 0, vis = [];
      day.querySelectorAll(".wk-item").forEach(function (it) {
        var show = want === "all" || it.getAttribute("data-venue") === want;
        it.style.display = show ? "" : "none";
        it.classList.remove("is-first", "is-last");
        if (show) { shown++; vis.push(it); }
      });
      if (vis.length) { vis[0].classList.add("is-first"); vis[vis.length - 1].classList.add("is-last"); }
      day.querySelector(".wk-none").hidden = shown > 0;
    });
    document.querySelectorAll(".wk-special").forEach(function (sp) {
      var until = Date.parse(sp.getAttribute("data-until") || ""), live = isNaN(until) || Date.now() < until;
      sp.hidden = !(live && (want === "all" || sp.getAttribute("data-venue") === want));
    });
  }
  var wkReserve = document.getElementById("wkReserve");
  function setReserve(which) {
    if (which === "palm") {
      wkReserve.href = "https://widget.servmeco.com/?oid=1564";
      wkReserve.target = "_blank"; wkReserve.rel = "noopener";
    } else {
      wkReserve.href = "https://www.sevenrooms.com/explore/maisonmathisarabianranches/reservations/create/search/";
      wkReserve.target = "_blank"; wkReserve.rel = "noopener";
    }
  }
  buttons.forEach(function (b) {
    b.addEventListener("click", function () {
      buttons.forEach(function (o) { o.setAttribute("aria-pressed", String(o === b)); });
      applyFilter(b.getAttribute("data-filter"));
      setReserve(b.getAttribute("data-filter"));
    });
  });
  applyFilter(buttons.length ? "ar" : "all");
  var dow = String(new Date().getDay());
  days.forEach(function (day) {
    if (day.getAttribute("data-dow") === dow) day.querySelector(".wk-today").hidden = false;
  });

  /* ---- voco The Palm promotion pop-up ---- */
  var PROMOS = {
    dejeuner: {
      title: "Le Déjeuner at the Maison", when: "Monday to Friday, 12:00 - 15:00",
      intro: ["Enjoy a delicious 2-course lunch at the Maison for just AED 139, including still water and 1 soft drink."],
      sections: [{ rows: [["2-course lunch", "Including still water and 1 soft drink", "139"]] }]
    },
    roast: {
      title: "Sunday Roast", when: "Every Sunday, 13:00 - 21:00",
      intro: [
        "Sunday’s calling for the perfect roast, now with irresistible new sides to match. Indulge in a portion of tenderly slow-roasted beef, lamb, or chicken, served with traditional garnishes, Yorkshire pudding, and a selection of savoury sauces.",
        "Plant lovers, we’ve got you covered with a selection of tasty vegan options.",
        "Whether you’re sipping on refreshing beverages or going for unlimited drinks, your taste buds are in for a treat."
      ],
      sections: [
        { heading: "Our packages", rows: [
          ["Roast + soft drink", "", "129"],
          ["Roast + house drink", "", "149"],
          ["Roast + 2 sides + 2 hours of house beverages", "Unlimited", "249"],
          ["Unlimited house grapes, hops and spirits", "Three hours", "460"]
        ] },
        { heading: "Alcohol add-ons", rows: [
          ["2 European beers", "", "89"],
          ["2 glasses of wine", "", "79"]
        ] }
      ]
    },
    happy: {
      title: "Sip and Snack Happy Hour", when: "Daily, 16:00 - 19:00",
      intro: ["Escape the everyday grind with our Happy Hour. The best hours of your day are waiting."],
      sections: [
        { rows: [
          ["Drinks", "Starting from", "35"],
          ["Snack platter", "3 bites + 1 drink, made to share", "149"],
          ["Oysters + Aperol Spritz", "4 fresh Dibba Bay oysters + an Aperol Spritz", "69"]
        ] },
        { heading: "Sweet finale", note: "End your Happy Hour indulgence with Tiramisu Jar, Churros with Chocolate, and our tempting Sweet Trio." }
      ]
    },
    ribs: {
      title: "Monday’s Ribs Feast", when: "Every Monday, 13:00 - 21:00",
      intro: ["Join us every Monday for an incredible pork rib extravaganza! Relish in unlimited pork ribs for a whole 2 hours from the moment you arrive.",
              "It’s the perfect way to satisfy your cravings and embark on a feast like no other!"],
      sections: [{ rows: [
        ["The Rib Fix", "Half rack pork ribs + side + 1 soft drink", "99"],
        ["The Rib Feast", "Unlimited pork ribs + side + 1 house drink", "149"],
        ["The Rib & Beer Ritual", "Unlimited pork ribs + 3 bottled beers", "199"],
        ["The Big Monday Feast", "Unlimited pork ribs + 2 hours unlimited house drinks + 1 dessert", "249"]
      ] }]
    },
    tacos: {
      title: "Taco & Margarita Tuesday", when: "Every Tuesday, 13:00 - 21:00",
      intro: ["Turn your midweek into a flavour-packed fiesta with our Taco Tuesdays at Maison Mathis. Enjoy a delicious combination of freshly made tacos with three different flavours to pair with crispy fries, and a classic margarita. Perfect for a laid-back afternoon or evening treat."],
      sections: [{ rows: [["3 tacos + fries + 1 margarita", "Choose from: beef taco, chicken taco, fish taco", "109"]] }]
    },
    mussels: {
      title: "Mussels & Mates", when: "Every Wednesday, 13:00 - 21:00",
      intro: ["Indulge in the rich and savoury flavours of the ocean with our exquisite mussels at Maison Mathis. Each bite promises a taste of the sea, perfectly complemented by your choice of house grapes, hops, or a selection of fine spirits.",
              "Whether you’re a wine connoisseur, a craft beer enthusiast, or someone who appreciates a fine spirit, we have the perfect pairing to enhance your dining experience."],
      sections: [{ heading: "Our packages", rows: [
        ["The Light Pot", "½ kg mussels + unlimited frites + 1 non-alcoholic drink", "99"],
        ["The Classic Pot", "½ kg mussels + unlimited frites + 1 house drink", "139"],
        ["The Mussels Feast", "1 kg mussels + unlimited frites + 1 house drink", "169"],
        ["The Social Feast", "1 kg mussels + unlimited frites + 2 house drinks", "229"]
      ] }]
    },
    bits: {
      title: "Thursday Bits & Bites", when: "Thursday, 13:00 - 21:00",
      intro: ["Ease into the weekend early, your after-work escape filled with bold flavours and effortless flair awaits.",
              "Crafted cocktails, curated bites, and cool company, all in one delicious deal. Gather your crew and let’s make Thursdays the new Friday."],
      sections: [{ rows: [
        ["3 chef’s bites + 2 house drinks", "Or 1 sourdough pizza + 2 house drinks", "195"],
        ["5 chef’s bites + 4 house drinks", "Or 2 sourdough pizzas + 4 house drinks", "299"]
      ] }]
    },
    brunch: {
      title: "Brunch at the Maison", when: "Every Saturday, 13:30 - 17:00",
      intro: ["Step into an elevated Saturday brunch at Maison Mathis, where bold flavours, generous sharing boards and family-friendly moments blend seamlessly in a setting that feels both relaxed and refined.",
              "Enjoy live entertainment by Natalie the Singer and Alex the Saxophonist, adding rhythm and atmosphere throughout the afternoon."],
      sections: [{ heading: "Choose your brunch package", rows: [
        ["Soft Package", "", "299"],
        ["House Package", "", "399"],
        ["Premium Package", "", "599"],
        ["Kids Package (6 - 12 years)", "Includes one choice of main course and one choice of dessert from the Kids Menu", "60"]
      ] }]
    }
  };

  var dlg = document.getElementById("promoDialog");
  if (dlg) {
    var pdBody = document.getElementById("pdBody");
    function el(tag, cls, text) {
      var n = document.createElement(tag);
      if (cls) n.className = cls;
      if (text) n.textContent = text;
      return n;
    }
    function openPromo(key) {
      var d = PROMOS[key]; if (!d) return;
      document.getElementById("pdTitle").textContent = d.title;
      document.getElementById("pdWhen").textContent = d.when;
      pdBody.textContent = "";
      d.intro.forEach(function (t) { pdBody.appendChild(el("p", "", t)); });
      d.sections.forEach(function (s) {
        if (s.heading) pdBody.appendChild(el("h4", "", s.heading));
        if (s.note) pdBody.appendChild(el("p", "", s.note));
        if (s.rows) {
          var ul = el("ul", "pd-rows");
          s.rows.forEach(function (r) {
            var li = el("li");
            var main = el("div", "pd-row-main");
            main.appendChild(el("span", "pd-row-name", r[0]));
            if (r[1]) main.appendChild(el("span", "pd-row-detail", r[1]));
            li.appendChild(main);
            var price = el("span", "pd-row-price", r[2] + " ");
            price.appendChild(el("small", "", "AED"));
            li.appendChild(price);
            ul.appendChild(li);
          });
          pdBody.appendChild(ul);
        }
      });
      pdBody.scrollTop = 0;
      document.body.style.overflow = "hidden";
      if (dlg.showModal) dlg.showModal(); else dlg.setAttribute("open", "");
    }
    document.querySelector(".week").addEventListener("click", function (e) {
      var b = e.target.closest(".wk-more");
      if (b) openPromo(b.getAttribute("data-promo"));
    });
    document.getElementById("pdClose").addEventListener("click", function () { dlg.close(); });
    dlg.addEventListener("click", function (e) { if (e.target === dlg) dlg.close(); });
    dlg.addEventListener("close", function () { document.body.style.overflow = ""; });
  }

  /* ---- deep links: /#menus-palm opens that house's menus; /?house=Dubai+South#interest pre-fills the guest-interest form ---- */
  function menuHash() {
    var m = /^#menus-(ar|palm|hasselt|emaar)$/.exec(location.hash);
    if (!m) return;
    selectMenuHouse(m[1]);
    var t = document.getElementById("menus");
    if (t) t.scrollIntoView();
  }
  window.addEventListener("hashchange", menuHash);
  menuHash();
  (function () {
    var q = new URLSearchParams(location.search), h = document.getElementById("gi-house"), ev = document.getElementById("gi-event");
    if (h && q.get("house")) h.value = q.get("house");
    if (ev && q.get("event")) ev.value = q.get("event");
  })();

  var wwTabs = document.querySelectorAll(".ww-tab");
  wwTabs.forEach(function (t) {
    t.addEventListener("click", function () {
      var v = t.getAttribute("data-venue");
      var LEADS = {
        ar: "Carollers \u00b7 Santa\u2019s Grotto \u00b7 Christmas & NYE brunches \u00b7 Festive food specials",
        palm: "Jazz nights \u00b7 Festive brunches \u00b7 Sunday roasts \u00b7 New Year\u2019s Eve countdown \u00b7 Christmas takeaway",
        emaar: "Carollers \u00b7 Santa\u2019s Grotto \u00b7 Christmas brunch \u00b7 New Year\u2019s Eve"
      };
      document.getElementById("wwLead").textContent = LEADS[v];
      wwTabs.forEach(function (o) { o.setAttribute("aria-pressed", String(o === t)); });
      document.querySelectorAll(".ww-panel").forEach(function (pn) {
        pn.hidden = pn.getAttribute("data-venue") !== v;
      });
    });
  });

  function wwFromHash() {
    var v = { "#arabian-ranches": "ar", "#palm": "palm", "#dubai-south": "emaar", "#ar": "ar", "#emaar": "emaar" }[location.hash];
    if (!v) return;
    var wt = document.querySelector('.ww-tab[data-venue="' + v + '"]'); if (wt) wt.click();
  }
  wwFromHash();
  window.addEventListener("hashchange", wwFromHash);

  /* ---- house photo slideshow ---- */
  var GALLERIES = {
    ar: { name: "Arabian Ranches", alts: [
      "The dining room at Maison Mathis Arabian Ranches: black and white tiled floor, rattan chairs, bare-bulb pendants over the tables and the neon house line on a wooden wall",
      "The bar and bakery counter at Maison Mathis Arabian Ranches, with fresh bread in the foreground, wine shelves and olive trees behind",
      "The terrace at Maison Mathis Arabian Ranches: a white table set under the palms, looking out over the golf course"
    ], imgs: [
      "/assets/img/maison-mathis-arabian-ranches-1.webp",
      "/assets/img/maison-mathis-arabian-ranches-2.webp",
      "/assets/img/maison-mathis-arabian-ranches-3.jpg"
    ] },
    palm: { name: "voco The Palm", alts: [
      "The dining room at Maison Mathis voco The Palm: tan leather banquette, rattan chairs on patterned tiles and folding doors open to the terrace",
      "The open kitchen at Maison Mathis voco The Palm, green tiles under the Smakelijk sign, with an olive tree in the room",
      "The covered terrace of Maison Mathis voco The Palm: bistro chairs on patterned tiles, patio heaters, palms and the Palm Jumeirah skyline beyond"
    ], imgs: [
      "/assets/img/maison-mathis-voco-the-palm-1.webp",
      "/assets/img/maison-mathis-voco-the-palm-2.webp",
      "/assets/img/maison-mathis-voco-the-palm-3.webp"
    ] },
    hasselt: { name: "Hasselt", alts: [
      "The marble bar at Maison Mathis Hasselt, back-lit bottle shelves and globe pendants, with a tan leather banquette along the window",
      "The dining room at Maison Mathis Hasselt under a canopy of bare bulbs, with green-tiled columns, rattan chairs and a herringbone floor",
      "A set table at Maison Mathis Hasselt seen from the mezzanine: rattan chairs on a geometric tiled rug and hanging greenery",
      "The lounge at Maison Mathis Hasselt: velvet armchairs in olive and rust, a dark green wall of framed photographs and a botanical mural"
    ], imgs: [
      "/assets/img/maison-mathis-hasselt-1.webp",
      "/assets/img/maison-mathis-hasselt-2.webp",
      "/assets/img/maison-mathis-hasselt-3.webp",
      "/assets/img/maison-mathis-hasselt-4.webp"
    ] },
    emaar: { name: "Dubai South", renders: [1, 2], alts: [
      "The terrace at Maison Mathis Dubai South: scalloped parasols over wooden tables and green chairs, with the house sign on the facade and an olive tree",
      "Artist's render of the Maison Mathis Dubai South dining room: pendant lights, green banquettes and a patterned tiled rug",
      "Artist's render of the Maison Mathis Dubai South terrace: scalloped parasols around an olive tree, with the house sign on the facade"
    ], imgs: [
      "/assets/img/maison-mathis-dubai-south-terrace-a2782b.webp",
      "/assets/img/maison-mathis-dubai-south-1.webp",
      "/assets/img/maison-mathis-dubai-south-2.webp"
    ] },
    almouj: { name: "Al Mouj", render: true, alts: [
      "Artist's render of the Maison Mathis Al Mouj dining room: globe pendants, rattan lounge chairs and a bar at the back",
      "Artist's render of the Maison Mathis Al Mouj terrace under shade sails, with rattan loungers and wicker chairs"
    ], imgs: [
      "/assets/img/maison-mathis-al-mouj-1.webp",
      "/assets/img/maison-mathis-al-mouj-2.webp"
    ] },
    pullman: { name: "Pullman JLT", render: true, alts: [
      "Artist's render of the Maison Mathis Pullman JLT dining room: green banquettes, a central service station and pendant lights"
    ], imgs: [
      "/assets/img/maison-mathis-pullman-jlt-1.webp"
    ] },
  };

  var gDlg = document.getElementById("galleryDialog");
  if (gDlg) {
    var gImg = document.getElementById("gImg"), gThumbs = document.getElementById("gThumbs");
    var gKey = null, gIdx = 0;
    function gShow(i) {
      var set = GALLERIES[gKey]; if (!set) return;
      gIdx = (i + set.imgs.length) % set.imgs.length;
      gImg.src = set.imgs[gIdx];
      var isRender = set.render || (set.renders && set.renders.indexOf(gIdx) > -1);
      gImg.alt = (set.alts && set.alts[gIdx]) || ("Maison Mathis " + set.name + (isRender ? ", render " : ", photo ") + (gIdx + 1) + " of " + set.imgs.length);
      document.getElementById("gCount").textContent = (gIdx + 1) + " / " + set.imgs.length + (set.render ? " \u00B7 artist's renders" : (isRender ? " \u00B7 artist's render" : ""));
      [].forEach.call(gThumbs.children, function (b, n) { b.setAttribute("aria-current", String(n === gIdx)); });
      var multi = set.imgs.length > 1;
      document.getElementById("gPrev").hidden = !multi;
      document.getElementById("gNext").hidden = !multi;
    }
    function gOpen(key, idx) {
      var set = GALLERIES[key]; if (!set) return;
      gKey = key;
      document.getElementById("gTitle").textContent = set.name + (set.render ? " \u00B7 opening soon" : "");
      gThumbs.textContent = "";
      set.imgs.forEach(function (src, n) {
        var b = document.createElement("button"); b.type = "button";
        b.setAttribute("aria-label", (set.render || (set.renders && set.renders.indexOf(n) > -1) ? "Show render " : "Show photo ") + (n + 1));
        var t = document.createElement("img"); t.src = src; t.alt = "";
        b.appendChild(t);
        b.addEventListener("click", function () { gShow(n); });
        gThumbs.appendChild(b);
      });
      gThumbs.hidden = set.imgs.length < 2;
      gShow(idx || 0);
      document.body.style.overflow = "hidden";
      if (gDlg.showModal) gDlg.showModal(); else gDlg.setAttribute("open", "");
    }
    document.querySelectorAll("[data-gallery]").forEach(function (b) {
      b.addEventListener("click", function () { gOpen(b.getAttribute("data-gallery"), parseInt(b.getAttribute("data-index"), 10) || 0); });
    });
    document.getElementById("gPrev").addEventListener("click", function () { gShow(gIdx - 1); });
    document.getElementById("gNext").addEventListener("click", function () { gShow(gIdx + 1); });
    document.getElementById("gClose").addEventListener("click", function () { gDlg.close(); });
    gDlg.addEventListener("click", function (e) { if (e.target === gDlg) gDlg.close(); });
    gDlg.addEventListener("close", function () { document.body.style.overflow = ""; gImg.src = ""; });
    gDlg.addEventListener("keydown", function (e) {
      if (e.key === "ArrowLeft") { gShow(gIdx - 1); e.preventDefault(); }
      else if (e.key === "ArrowRight") { gShow(gIdx + 1); e.preventDefault(); }
    });
    var sx = null, stage = document.getElementById("gStage");
    stage.addEventListener("touchstart", function (e) { sx = e.touches[0].clientX; }, { passive: true });
    stage.addEventListener("touchend", function (e) {
      if (sx === null) return;
      var dx = e.changedTouches[0].clientX - sx; sx = null;
      if (Math.abs(dx) > 40) gShow(gIdx + (dx < 0 ? 1 : -1));
    });
  }

  /* ---- franchise page: reuse the house photos ---- */
  document.querySelectorAll("img[data-gal]").forEach(function (im) {
    var parts = im.getAttribute("data-gal").split(":");
    var set = GALLERIES[parts[0]];
    if (set && set.imgs[+parts[1]]) im.src = set.imgs[+parts[1]];
  });

  /* a form handler exists only on the real hosts; anywhere else (this preview) the forms hand off to email honestly */
  var HAS_FORM_HANDLER = /(^|\.)maison-mathis\.com$|\.netlify\.app$/.test(location.hostname);

  /* ---- franchise enquiry: sent to the site's form handler (Netlify Forms), with an email fallback ---- */
  document.querySelectorAll("form.js-franchise-form").forEach(function (franchiseForm) {
    var TO = "info@creneauhospitality.com";
    franchiseForm.addEventListener("submit", function (e) {
      e.preventDefault();
      var btn = franchiseForm.querySelector('button[type="submit"]');
      var note = franchiseForm.querySelector(".fineprint");
      var fd = new FormData(franchiseForm);
      var val = function (k) { return String(fd.get(k) || "").trim(); };
      if (!HAS_FORM_HANDLER) {
        var body0 = ["Franchise pack request from the Maison Mathis website", "", "Name: " + val("name"), "Company: " + val("company"), "Email: " + val("email"), "Phone: " + val("phone"), "Market or territory: " + val("market")].join("\r\n");
        note.textContent = "This preview has no form handler, so your answers open in your email app instead: ";
        var fb0 = document.createElement("a"); fb0.href = "mailto:" + TO + "?subject=" + encodeURIComponent("Franchise pack request - " + val("name") + ", " + val("company") + ", " + val("market")) + "&body=" + encodeURIComponent(body0); fb0.textContent = "send by email"; note.appendChild(fb0); note.appendChild(document.createTextNode("."));
        fb0.focus();
        return;
      }
      btn.disabled = true; note.textContent = "Sending...";
      fetch("/", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams(fd).toString(),
        redirect: "manual"
      }).then(function (r) {
        /* success is a normal 200, or Netlify redirecting to the thank-you page */
        if (!(r.ok || r.type === "opaqueredirect")) { var err = new Error("status " + r.status); err.status = r.status; throw err; }
        window.location.href = franchiseForm.getAttribute("action") || "/franchise/thank-you/";
      }).catch(function (err) {
        console.error("Franchise form could not be sent:", err);
        btn.disabled = false;
        var body = [
          "Franchise pack request from the Maison Mathis website", "",
          "Name: " + val("name"), "Company: " + val("company"), "Email: " + val("email"),
          "Phone: " + val("phone"), "Market or territory: " + val("market")
        ].join("\r\n");
        var href = "mailto:" + TO + "?subject=" + encodeURIComponent("Franchise pack request - " + val("name") + ", " + val("company") + ", " + val("market")) + "&body=" + encodeURIComponent(body);
        note.textContent = "Sorry, that did not send" + (err && err.status ? " (error " + err.status + ")" : "") + ". Please try again, or ";
        var fb = document.createElement("a"); fb.href = href; fb.textContent = "email us directly";
        note.appendChild(fb); note.appendChild(document.createTextNode("."));
      });
    });
  });

  /* ---- buttons: the label gets its own span so the hover underline sits under the text ---- */
  document.querySelectorAll(".btn").forEach(function (b) {
    if (b.querySelector(".lbl") || b.classList.contains("wk-more")) return;
    var span = document.createElement("span"); span.className = "lbl";
    var nodes = Array.prototype.slice.call(b.childNodes).filter(function (n) { return !(n.nodeType === 1 && n.classList.contains("seal")); });
    nodes.forEach(function (n) { span.appendChild(n); });
    b.appendChild(span);
  });

  /* ---- menus as text: a jump index at the top of each sheet ---- */
  document.querySelectorAll(".menu-sheet").forEach(function (sheet, si) {
    var head = sheet.querySelector("header"); if (!head) return;
    var nav = document.createElement("nav"); nav.className = "ms-index"; nav.setAttribute("aria-label", "Sections of this menu");
    sheet.querySelectorAll(".ms-section").forEach(function (sec, i) {
      var h = sec.querySelector("h4"); if (!h) return;
      var id = "ms-" + sheet.getAttribute("data-menu") + "-" + i; sec.id = id;
      var a = document.createElement("a"); a.href = "#" + id;
      a.textContent = (h.firstChild && h.firstChild.nodeType === 3 ? h.firstChild.textContent : h.textContent).trim();
      a.addEventListener("click", function (e) { e.preventDefault(); sec.scrollIntoView({ block: "start" }); });
      nav.appendChild(a);
    });
    head.appendChild(nav);
  });

  /* ---- skip link: to the visible page, never a route change ---- */
  var skip = document.getElementById("skipLink");
  if (skip) skip.addEventListener("click", function (e) {
    e.preventDefault();
    var main = document.querySelector("main:not([hidden])");
    if (!main) return;
    main.setAttribute("tabindex", "-1"); main.focus({ preventScroll: true }); main.scrollIntoView();
  });

  /* ---- menu reader: zoom ---- */
  var rZoom = document.getElementById("rZoom");
  if (rZoom && rStage) rZoom.addEventListener("click", function () {
    var on = rStage.classList.toggle("zoomed");
    rZoom.setAttribute("aria-pressed", String(on));
    rZoom.textContent = on ? "Fit page" : "Zoom";
  });

  /* ---- dialogs: focus returns to the control that opened them ---- */
  [["promoDialog", ".wk-more"], ["galleryDialog", "[data-gallery]"]].forEach(function (pair) {
    var d = document.getElementById(pair[0]); if (!d) return;
    var opener = null;
    document.addEventListener("click", function (e) { var b = e.target.closest(pair[1]); if (b) opener = b; }, true);
    d.addEventListener("close", function () { if (opener && opener.focus) opener.focus(); });
  });

  /* ---- guest interest: prefill from the control, send to the form handler, email fallback ---- */
  document.querySelectorAll("[data-interest-house]").forEach(function (a) {
    a.addEventListener("click", function () {
      var h = document.getElementById("gi-house"), ev = document.getElementById("gi-event");
      if (h) h.value = a.getAttribute("data-interest-house");
      if (ev) ev.value = a.getAttribute("data-interest-event") || "";
    });
  });
  function interestSubject(house, event) {
    return (house === "Dubai South" || event) ? "Enquiry - " + house + (event ? " - " + event : "") : "Tell me when it opens - " + house;
  }
  var interestForm = document.getElementById("interestForm");
  if (interestForm) {
    var INTEREST_TO = "info@creneauhospitality.com"; /* recipient to be confirmed by the business */
    interestForm.addEventListener("submit", function (e) {
      e.preventDefault();
      var btn = interestForm.querySelector('button[type="submit"]'), note = document.getElementById("interestNote");
      var fd = new FormData(interestForm), val = function (k) { return String(fd.get(k) || "").trim(); };
      if (!HAS_FORM_HANDLER) {
        var body1 = ["Guest interest from the Maison Mathis website", "", "Name: " + val("name"), "Email: " + val("email"), "House: " + val("house"), "Event: " + (val("event") || "-")].join("\r\n");
        note.textContent = "This preview has no form handler, so your details open in your email app instead: ";
        var fb1 = document.createElement("a"); fb1.href = "mailto:" + INTEREST_TO + "?subject=" + encodeURIComponent(interestSubject(val("house"), val("event"))) + "&body=" + encodeURIComponent(body1); fb1.textContent = "send by email"; note.appendChild(fb1); note.appendChild(document.createTextNode("."));
        fb1.focus();
        return;
      }
      btn.disabled = true; note.textContent = "Sending...";
      fetch("/", { method: "POST", headers: { "Content-Type": "application/x-www-form-urlencoded" }, body: new URLSearchParams(fd).toString(), redirect: "manual" })
        .then(function (r) {
          if (!(r.ok || r.type === "opaqueredirect")) { var err = new Error("status " + r.status); err.status = r.status; throw err; }
          note.textContent = "Thank you, " + val("name") + ". We will write to " + val("email") + " about " + val("house") + (val("event") ? " and " + val("event") : "") + ".";
          interestForm.reset(); btn.disabled = false;
        })
        .catch(function (err) {
          btn.disabled = false;
          var body = ["Guest interest from the Maison Mathis website", "", "Name: " + val("name"), "Email: " + val("email"), "House: " + val("house"), "Event: " + (val("event") || "-")].join("\r\n");
          var href = "mailto:" + INTEREST_TO + "?subject=" + encodeURIComponent(interestSubject(val("house"), val("event"))) + "&body=" + encodeURIComponent(body);
          note.textContent = "Sorry, that did not send. Please try again, or ";
          var fb = document.createElement("a"); fb.href = href; fb.textContent = "email us directly"; note.appendChild(fb); note.appendChild(document.createTextNode("."));
        });
    });
  }

  /* ---- remember the last house a guest chose ---- */
  var HOUSE_LABEL = { ar: "Arabian Ranches", palm: "voco The Palm", hasselt: "Hasselt", emaar: "Dubai South" };
  document.querySelectorAll(".js-reserve").forEach(function (a) {
    a.addEventListener("click", function () { try { localStorage.setItem("mm-house", a.getAttribute("data-house")); } catch (e) {} });
  });
  try {
    var lastHouse = localStorage.getItem("mm-house");
    var lastCard = lastHouse && document.querySelector('.venue[data-house="' + lastHouse + '"]');
    if (lastCard && !lastCard.querySelector(".last-choice")) {
      var tag = document.createElement("p"); tag.className = "cue last-choice"; tag.textContent = "Your last choice";
      lastCard.insertBefore(tag, lastCard.querySelector("h3"));
    }
  } catch (e) {}

  /* ---- warm up the booking engines once the chooser is in view ---- */
  if ("IntersectionObserver" in window) {
    var warmed = false, bookSec = document.getElementById("locations");
    if (bookSec) new IntersectionObserver(function (entries, obs) {
      if (!entries.some(function (en) { return en.isIntersecting; }) || warmed) return;
      warmed = true; obs.disconnect();
      ["https://www.sevenrooms.com/explore/maisonmathisarabianranches/reservations/create/search/", "https://widget.servmeco.com/?oid=1564"].forEach(function (u) {
        var l = document.createElement("link"); l.rel = "prefetch"; l.href = u; l.as = "document"; document.head.appendChild(l);
      });
    }, { threshold: 0.1 }).observe(bookSec);
  }

  /* ---- images that share one embedded copy ---- */
  document.querySelectorAll("img[data-same]").forEach(function (im) {
    var src = document.getElementById(im.getAttribute("data-same"));
    if (src) im.src = src.src;
  });

  /* ---- mobile menu ---- */
  var burger = document.querySelector(".burger"), mobileMenu = document.getElementById("mobileMenu"), mmBack = document.querySelector(".mm-backdrop");
  if (burger && mobileMenu && mmBack) {
    var setMobileMenu = function (open) {
      mobileMenu.hidden = !open; mmBack.hidden = !open;
      burger.setAttribute("aria-expanded", String(open));
      burger.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
      document.body.style.overflow = open ? "hidden" : "";
      if (open) { var first = mobileMenu.querySelector("a"); if (first) first.focus(); }
      else if (document.activeElement && mobileMenu.contains(document.activeElement)) burger.focus();
    };
    burger.addEventListener("click", function () { setMobileMenu(mobileMenu.hidden); });
    mmBack.addEventListener("click", function () { setMobileMenu(false); });
    mobileMenu.addEventListener("click", function (e) { if (e.target.closest("a")) setMobileMenu(false); });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && !mobileMenu.hidden) { setMobileMenu(false); burger.focus(); }
    });
    window.matchMedia("(min-width: 861px)").addEventListener("change", function (e) { if (e.matches) setMobileMenu(false); });
  }

  /* ---- polish: header line once the page scrolls, gentle reveal of sections ---- */
  (function () {
    var hd = document.querySelector("header.site");
    if (hd) {
      var onScroll = function () { hd.classList.toggle("is-stuck", window.scrollY > 8); };
      window.addEventListener("scroll", onScroll, { passive: true }); onScroll();
    }
    if (!("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    var targets = document.querySelectorAll(
      ".band > .wrap > .sec-head, .picker-head, .venues, .loc, .week, .wk-cta, .fr-strip, .menu-wrap, .mn-book, .house-line, " +
      ".franchise .inner, .fr-split, .fr-interior, .ww-glance-grid, .ww-grid, .hs-visit-grid, .hs-photos, .hs-festive .wrap, .ww-cta .wrap");
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } });
    }, { threshold: 0.06 });
    targets.forEach(function (el, i) {
      if (el.closest("[hidden]")) { el.classList.add("in"); return; }
      var sib = el.parentElement ? Array.prototype.indexOf.call(el.parentElement.children, el) : 0;
      if (el.classList.contains("loc")) el.style.setProperty("--d", (sib % 3) * 0.09 + "s");
      el.classList.add("reveal"); io.observe(el);
    });
  })();
})();