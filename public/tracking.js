/*! DigitalyMarket + M. Abubakar measurement layer, contract v1.1.0
 * One file, served by both sites. Set data-property="DyM" or "MA" on the script tag.
 * - Nothing is requested from Google or Meta until the visitor allows it.
 * - Google Tag Manager needs analytics consent. The Meta Pixel needs marketing consent,
 *   and runs only on the live DyM site.
 * - The choice is stored once on .digitalymarket.com, so it carries across both sites.
 * - Never push names, emails, phone numbers, form answers or mailto addresses.
 */
(function (w, d) {
  "use strict";
  if (w.dymTrack) return;
  var tag = d.currentScript;
  var PROPERTY = (tag && tag.getAttribute("data-property")) || "DyM";
  var GTM_ID = "GTM-KKPZ3XL5";
  var PIXEL_ID = "1791505495459296";
  var VERSION = "1.1.0";
  var COOKIE = "dym_consent";
  var MAX_AGE = 60 * 60 * 24 * 180;
  var ROOT = "digitalymarket.com";
  var onSite = location.hostname === ROOT || location.hostname.slice(-(ROOT.length + 1)) === "." + ROOT;
  var ALLOWED = ["page_type", "cta_text", "cta_location", "contact_method", "lead_type", "service_name", "form_name", "event_id", "error_type", "destination_property"];

  w.dataLayer = w.dataLayer || [];
  function gtag() { w.dataLayer.push(arguments); }
  w.gtag = w.gtag || gtag;

  /* ---------- consent ---------- */
  function read() {
    var m = d.cookie.match(new RegExp("(?:^|; )" + COOKIE + "=v1\\.a([01])\\.m([01])(?:;|$)"));
    return m ? { analytics: m[1] === "1", marketing: m[2] === "1" } : null;
  }
  function domainPart() { return onSite ? "; domain=." + ROOT : ""; }
  function save(c) {
    d.cookie = COOKIE + "=v1.a" + (c.analytics ? 1 : 0) + ".m" + (c.marketing ? 1 : 0) +
      "; path=/; max-age=" + MAX_AGE + "; SameSite=Lax" + domainPart() + (location.protocol === "https:" ? "; Secure" : "");
  }
  function signals(c) {
    var a = c && c.analytics ? "granted" : "denied", m = c && c.marketing ? "granted" : "denied";
    return { analytics_storage: a, ad_storage: m, ad_user_data: m, ad_personalization: m };
  }
  function clearCookies() {
    d.cookie.split("; ").forEach(function (p) {
      var n = p.split("=")[0];
      if (!/^(_ga|_gid|_gat|_gcl|_fbp|_fbc|_clck|_clsk)/.test(n)) return;
      ["", "; domain=" + location.hostname, "; domain=." + ROOT].forEach(function (dom) {
        d.cookie = n + "=; path=/; max-age=0" + dom;
      });
    });
  }
  var consent = read(), loaded = false;
  gtag("consent", "default", signals(null));

  function loadGtm() {
    if (loaded) return;
    loaded = true;
    w.dataLayer.push({ "gtm.start": Date.now(), event: "gtm.js" });
    var s = d.createElement("script");
    s.async = true;
    s.src = "https://www.googletagmanager.com/gtm.js?id=" + GTM_ID;
    d.head.appendChild(s);
  }
  /* Meta Pixel. Kept here, not in GTM, so the tag and the wording of the cookie box always ship together. */
  var pixelOn = false;
  var PIXEL_EVENTS = { generate_lead: "Lead", contact_click: "Contact" };
  function loadPixel() {
    if (pixelOn || PROPERTY !== "DyM" || location.hostname.replace(/^www\./, "") !== ROOT) return;
    pixelOn = true;
    if (!w.fbq) {
      var q = w.fbq = function () { q.callMethod ? q.callMethod.apply(q, arguments) : q.queue.push(arguments); };
      if (!w._fbq) w._fbq = q;
      q.push = q; q.loaded = true; q.version = "2.0"; q.queue = [];
      var s = d.createElement("script");
      s.async = true;
      s.src = "https://connect.facebook.net/en_US/fbevents.js";
      d.head.appendChild(s);
    }
    w.fbq("set", "autoConfig", false, PIXEL_ID); // no automatic collection of button clicks or page data
    w.fbq("init", PIXEL_ID);
    w.fbq("track", "PageView"); // later page changes are counted by the pixel itself
  }
  function trackPixel(name, o) {
    if (!pixelOn || !PIXEL_EVENTS[name]) return;
    var p = {};
    if (o.service_name) p.content_name = o.service_name;
    if (o.lead_type) p.content_category = o.lead_type;
    w.fbq("track", PIXEL_EVENTS[name], p, o.event_id ? { eventID: o.event_id } : undefined);
  }
  function apply(c) {
    gtag("consent", "update", signals(c));
    if (c.analytics) loadGtm(); // GTM holds Google Analytics tags only
    if (c.marketing) loadPixel();
  }
  function choose(c) {
    var before = consent;
    consent = c;
    save(c);
    closeBanner();
    var withdrew = before && ((before.analytics && !c.analytics) || (before.marketing && !c.marketing));
    if (withdrew) {
      gtag("consent", "update", signals(c));
      clearCookies();
      location.reload(); // unloads tags that are already running
      return;
    }
    if (!c.analytics && !c.marketing) clearCookies(); // also removes cookies set before this banner existed
    apply(c);
  }

  /* ---------- events ---------- */
  function pageType() {
    var p = location.pathname.replace(/\/+$/, "") || "/";
    if (p === "/") return "home";
    var first = p.split("/")[1], deep = p.split("/").length > 2;
    var map = {
      services: deep ? "service_detail" : "service_index", work: deep ? "case_study" : "work_index",
      insights: deep ? "article" : "article_index", industries: deep ? "industry_detail" : "industry_index",
      perspectives: "article_index", recruiters: "recruiters", about: "about", founder: "founder",
      contact: "contact", privacy: "legal"
    };
    return Object.prototype.hasOwnProperty.call(map, first) ? map[first] : "other";
  }
  var sent = {};
  function track(name, params) {
    // Actions taken without consent are dropped, never queued for later.
    if (!consent || !(consent.analytics || consent.marketing)) return false;
    var o = { event: name, website_property: PROPERTY, contract_version: VERSION, page_type: pageType() };
    // GTM remembers earlier values, so every known parameter is reset on each push.
    ALLOWED.forEach(function (k) { if (k !== "page_type") o[k] = undefined; });
    Object.keys(params || {}).forEach(function (k) {
      if (ALLOWED.indexOf(k) < 0 || params[k] == null || params[k] === "") return;
      var v = String(params[k]).slice(0, 100);
      if (/[^\s@]+@[^\s@]+\.[^\s@]+/.test(v)) return; // refuse anything that looks like an email
      o[k] = v;
    });
    if (o.event_id) {
      if (sent[name + o.event_id]) return false;
      sent[name + o.event_id] = 1;
    }
    w.dataLayer.push(o);
    trackPixel(name, o);
    return true;
  }

  function region(el) {
    if (el.closest("header, nav")) return "header";
    if (el.closest("footer")) return "footer";
    return "body";
  }
  function leadType(href) {
    var s = "";
    try { s = decodeURIComponent((href.split("subject=")[1] || "").split("&")[0]).toLowerCase(); } catch (e) { /* malformed */ }
    if (s.indexOf("advisory") >= 0) return "advisory";
    if (s.indexOf("role") >= 0 || s.indexOf("cv") >= 0) return "recruiter";
    if (s.indexOf("workshop") >= 0) return "workshop";
    if (s.indexOf("project") >= 0) return "project";
    return "general";
  }
  d.addEventListener("click", function (e) {
    var a = e.target && e.target.closest ? e.target.closest("a[href], [data-cookie-settings]") : null;
    if (!a) return;
    if (a.hasAttribute("data-cookie-settings")) { e.preventDefault(); openBanner(true); return; }
    var href = a.getAttribute("href") || "";
    var text = (a.textContent || "").trim().replace(/\s+/g, " ").slice(0, 60);
    if (/^mailto:/i.test(href)) {
      track("contact_click", { contact_method: "email", lead_type: leadType(href), cta_location: region(a) });
      return;
    }
    if (/^tel:/i.test(href)) { track("contact_click", { contact_method: "phone", cta_location: region(a) }); return; }
    if (href === "#inquire" || /\/start$/.test(href) || a.hasAttribute("data-inquiry")) {
      track("cta_click", { cta_text: text, cta_location: region(a) });
      return;
    }
    if (/^https?:/i.test(href)) {
      var h = "";
      try { h = new URL(href).hostname.replace(/^www\./, ""); } catch (err) { return; }
      if (h === location.hostname.replace(/^www\./, "")) return;
      if (h === ROOT) track("property_switch", { destination_property: "DyM", cta_location: region(a) });
      else if (h === "mabubakar." + ROOT) track("property_switch", { destination_property: "MA", cta_location: region(a) });
      else if (h === "wa.me") track("contact_click", { contact_method: "whatsapp", cta_location: region(a) });
      else if (/(^|\.)linkedin\.com$/.test(h)) track("contact_click", { contact_method: "linkedin", cta_location: region(a) });
    }
  }, true);

  /* ---------- banner ---------- */
  var box = null, opener = null;
  function closeBanner() {
    if (!box) return;
    box.remove(); box = null;
    if (opener && opener.focus) opener.focus();
    opener = null;
  }
  function openBanner(manage) {
    if (box) { if (!manage) return; closeBanner(); }
    if (manage) opener = d.activeElement;
    var c = consent || { analytics: false, marketing: false };
    box = d.createElement("div");
    box.id = "dym-consent";
    box.setAttribute("role", "dialog");
    box.setAttribute("aria-label", "Cookie choices");
    box.innerHTML =
      "<style>body[data-scroll-locked] #dym-consent{display:none}#dym-consent{position:fixed;z-index:2147483000;left:16px;right:16px;bottom:16px;max-width:520px;margin:0 auto 0 0;box-sizing:border-box;padding:20px;border-radius:14px;background:#fff;color:#14213D;border:1px solid #d5dae5;box-shadow:0 12px 40px rgba(20,33,61,.22);font:400 15px/1.5 system-ui,sans-serif}" +
      "#dym-consent p{margin:0 0 14px;color:inherit;font:inherit}#dym-consent a{color:#1d4ed8;text-decoration:underline}" +
      "#dym-consent label{display:flex;gap:10px;align-items:flex-start;margin:0 0 10px;color:inherit;font:inherit}#dym-consent input{margin-top:4px;width:16px;height:16px}" +
      "#dym-consent .b{display:flex;flex-wrap:wrap;gap:8px}#dym-consent button{flex:1 1 120px;min-height:44px;padding:0 14px;border-radius:9px;border:1px solid #14213D;background:#fff;color:#14213D;font:600 14px/1 system-ui,sans-serif;cursor:pointer}" +
      "#dym-consent button.p{background:#14213D;color:#fff}#dym-consent :focus-visible{outline:3px solid #3355FF;outline-offset:2px}</style>" +
      "<p>We'd like to use cookies to see which pages are useful (Google Analytics) and whether our ads work (Meta). They stay off unless you allow them. Your choice covers digitalymarket.com and mabubakar.digitalymarket.com. <a href=\"https://digitalymarket.com/privacy\">Privacy policy</a></p>" +
      (manage
        ? "<label><input type=\"checkbox\" data-k=\"analytics\"" + (c.analytics ? " checked" : "") + "><span><b>Analytics.</b> Page views and clicks, through Google Analytics.</span></label>" +
          "<label><input type=\"checkbox\" data-k=\"marketing\"" + (c.marketing ? " checked" : "") + "><span><b>Marketing.</b> Measuring our Facebook and Instagram ads and choosing who sees them, through the Meta Pixel on digitalymarket.com.</span></label>" +
          "<div class=\"b\"><button type=\"button\" data-c=\"none\">Reject all</button><button type=\"button\" data-c=\"save\">Save choices</button></div>"
        : "<div class=\"b\"><button type=\"button\" data-c=\"none\">Reject all</button><button type=\"button\" data-c=\"all\">Accept all</button><button type=\"button\" data-c=\"manage\">Choose</button></div>");
    box.addEventListener("click", function (e) {
      var b = e.target.closest ? e.target.closest("button") : null;
      if (!b) return;
      var k = b.getAttribute("data-c");
      if (k === "manage") return openBanner(true);
      if (k === "none") return choose({ analytics: false, marketing: false });
      if (k === "all") return choose({ analytics: true, marketing: true });
      choose({ analytics: box.querySelector("[data-k=analytics]").checked, marketing: box.querySelector("[data-k=marketing]").checked });
    });
    d.body.appendChild(box);
    if (manage) box.querySelector("input").focus();
  }
  function settingsLink() {
    if (d.querySelector("[data-cookie-settings]")) return;
    var host = d.querySelector("footer") || d.body, b = d.createElement("button");
    b.type = "button"; b.setAttribute("data-cookie-settings", ""); b.textContent = "Cookie settings";
    b.style.cssText = "display:block;margin:12px auto;padding:10px;background:none;border:0;color:inherit;font:400 14px/1.4 system-ui,sans-serif;text-decoration:underline;cursor:pointer";
    host.appendChild(b);
  }

  w.dymTrack = { track: track, openSettings: function () { openBanner(true); }, consent: function () { return consent; }, version: VERSION };
  if (consent) apply(consent);
  function ready() { setTimeout(function () { settingsLink(); if (!consent) openBanner(false); }, 300); }
  if (d.readyState === "complete") ready(); else w.addEventListener("load", ready);
})(window, document);
