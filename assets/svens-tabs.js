// The Svens — page tabs under the masthead.
// Added 2026-11-24 at J'ance's direction; REBUILT 2026-12-05 at his
// direction into TWO lines under the masthead, framed by the masthead's
// rules (thick line, businesses, thin line, writers, thick line):
//   LINE ONE (the businesses): MAGAZINE · JJ&CO TRUST BRAND · THE SPORTSBOOK
//   LINE TWO (the writers): J'ANCE NUTT · SUKI SHINODA · ANA · LUCI
// The writer row comes from the bylines inside the writings themselves:
// every distinct writer named in a byline across the 117 published
// stories gets a tab, in his order (J'ance Nutt, Suki Shinoda, Ana,
// Luci, then any other byline writer in first-appearance order). As of
// the 2026-12-05 rebuild the bylines name only those four writers.
// Standing rule: when a NEW writer appears in a byline, add their tab
// here, make their blank portfolio page from portfolio-template.html,
// and file their writing into it.
// She is "Ana" now, not "Ana Luci" — the ANA tab points at her
// portfolio page. ALL CAPS, one line across on mobile too — no stacking.
// Lives outside the React bundle (same pattern as svens-nav.js).
// Placement: the masthead is the LARGEST "The Svens" heading near the
// TOP of the page — a footer/colophon "The Svens" must never win, or
// the bars land at the bottom.
(function () {
  "use strict";

  var BIZ_TABS = [
    { label: "MAGAZINE", href: "/" },
    { label: "JJ&CO TRUST BRAND", href: "/jjncotrustbrand/" },
    { label: "THE SPORTSBOOK", href: "/sportsbook/" }
  ];

  var WRITER_TABS = [
    { label: "J'ANCE NUTT", href: "/jancenutt/" },
    { label: "SUKI SHINODA", href: "/suki/" },
    { label: "ANA", href: "/analuci/portfolio/" },
    { label: "LUCI", href: "/luci/" }
  ];

  var css = [
    ".svens-tabs{",
    "  display:flex; flex-wrap:nowrap; width:100%; box-sizing:border-box;",
    "  border-top:3px double #111; border-bottom:1.5px solid #111;",
    "  background:#fbfaf7; margin:0; padding:0;",
    "  font-family:'Libre Franklin', Arial, sans-serif;",
    "  position:relative; z-index:60;",
    "}",
    ".svens-tabs-writers{",
    "  border-top:none; border-bottom:3px double #111;",
    "}",
    ".svens-tabs a{",
    "  flex:1 1 0; min-width:0; text-align:center; padding:10px 2px;",
    "  color:#111; text-decoration:none;",
    "  font-size:13px; font-weight:600;",
    "  letter-spacing:.1em; text-transform:uppercase;",
    "  border-right:1px solid #ccc; white-space:nowrap;",
    "}",
    ".svens-tabs a:last-child{ border-right:none; }",
    ".svens-tabs a:hover{ background:#111; color:#fff; }",
    "@media (max-width:640px){",
    "  .svens-tabs a{ font-size:clamp(7px, 2vw, 10px); letter-spacing:0; padding:8px 0; }",
    "}"
  ].join("\n");

  function buildBar(tabs, extraClass, ariaLabel) {
    var bar = document.createElement("nav");
    bar.className = "svens-tabs" + (extraClass ? " " + extraClass : "");
    bar.setAttribute("aria-label", ariaLabel);
    tabs.forEach(function (t) {
      var a = document.createElement("a");
      a.href = t.href;
      a.textContent = t.label;
      bar.appendChild(a);
    });
    return bar;
  }

  function findMastheadBlock() {
    var nodes = document.querySelectorAll("h1, h2, h3, header *, a, div, span");
    var best = null, bestScore = -1;
    for (var i = 0; i < nodes.length; i++) {
      var el = nodes[i];
      if (!el.textContent || el.textContent.trim() !== "The Svens") continue;
      if (el.children.length > 0) continue; // the heading itself, not a wrapper
      var rect = el.getBoundingClientRect();
      var top = rect.top + window.scrollY;
      if (top > 900) continue; // footer/colophon copies sit far down the page
      var size = parseFloat(window.getComputedStyle(el).fontSize) || 0;
      var score = size * 1000 - top;
      if (score > bestScore) { bestScore = score; best = el; }
    }
    if (!best) return null;
    var block = best;
    while (
      block.parentElement &&
      block.parentElement !== document.body &&
      block.parentElement.id !== "root" &&
      block.parentElement.children.length <= 3
    ) {
      block = block.parentElement;
    }
    return block;
  }

  function inject() {
    if (document.querySelector(".svens-tabs")) return true;
    var block = findMastheadBlock();
    if (!block || !block.parentElement) return false;
    if (!document.getElementById("svens-tabs-style")) {
      var style = document.createElement("style");
      style.id = "svens-tabs-style";
      style.textContent = css;
      document.head.appendChild(style);
    }
    var biz = buildBar(BIZ_TABS, "", "The Svens businesses");
    var writers = buildBar(WRITER_TABS, "svens-tabs-writers", "The Svens writers");
    block.parentElement.insertBefore(writers, block.nextSibling);
    block.parentElement.insertBefore(biz, writers);
    return true;
  }

  var tries = 0;
  var timer = setInterval(function () {
    tries++;
    if (inject() || tries > 40) clearInterval(timer);
  }, 250);

  var observer = new MutationObserver(function () { inject(); });
  window.addEventListener("hashchange", function () {
    setTimeout(inject, 300);
  });
  if (document.body) {
    observer.observe(document.body, { childList: true, subtree: true });
    setTimeout(function () { observer.disconnect(); }, 15000);
  }
})();
