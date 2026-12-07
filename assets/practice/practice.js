/*
 * Random practice problem page.
 *
 * Reads the problems straight from the topic pages that PreTeXt builds, so the
 * PreTeXt source stays the only place problems and solutions are written.
 * Topics are found from the site's table of contents; if that fails, the
 * FALLBACK_PAGES list below is used instead.
 *
 * Every <exercise> in a topic page becomes one possible random problem.
 * Solutions are PreTeXt's own collapsible <details> elements, so they work
 * here without extra code.
 */
(function () {
  "use strict";

  // This page lives in external/practice/, two folders below the site root.
  var SITE_ROOT = new URL("../../", window.location.href);

  // Used only if the table of contents can't be read.
  var FALLBACK_PAGES = [
    "sec-integration-techniques.html",
    "sec-limits-improper.html",
    "sec-applications.html",
    "sec-sequences.html",
    "sec-series.html",
    "sec-power-series.html",
    "sec-parametric-polar.html"
  ];

  var topics = [];        // [{ key, title, url }]
  var problems = [];      // [{ id, topicKey, label, node, pageUrl }]
  var byId = {};
  var bags = {};          // per-topic shuffled queues, so problems don't repeat until all are seen
  var currentId = null;

  var els = {};

  document.addEventListener("DOMContentLoaded", init);

  function init() {
    els.select = document.getElementById("topic-select");
    els.button = document.getElementById("new-problem");
    els.form = document.getElementById("practice-controls");
    els.status = document.getElementById("practice-status");
    els.area = document.getElementById("problem-area");
    els.meta = document.getElementById("problem-meta");
    els.macros = document.getElementById("latex-macros");

    els.form.addEventListener("submit", function (e) {
      e.preventDefault();
      showRandom();
    });
    els.select.addEventListener("change", function () {
      showRandom();
    });
    window.addEventListener("hashchange", function () {
      var id = idFromHash();
      if (id && id !== currentId && byId[id]) show(byId[id]);
    });

    loadEverything()
      .then(function () {
        if (!problems.length) throw new Error("No problems were found on the topic pages.");
        fillTopicMenu();
        els.select.disabled = false;
        els.button.disabled = false;
        setStatus("");
        // ?topic=sec-series starts with that topic selected (used by the links on each topic page).
        var wanted = new URLSearchParams(window.location.search).get("topic");
        if (wanted && topics.some(function (t) { return t.key === wanted; })) els.select.value = wanted;
        var id = idFromHash();
        if (id && byId[id]) show(byId[id]);
        else showRandom();
      })
      .catch(function (err) {
        console.error(err);
        setStatus(
          "Sorry, the problems could not be loaded. " +
          "If you opened this file directly from your computer, view it through a web server instead " +
          "(for example with “pretext view web”).",
          true
        );
      });
  }

  // ---------- Loading ----------

  function fetchDoc(url) {
    return fetch(url).then(function (r) {
      if (!r.ok) throw new Error("HTTP " + r.status + " for " + url);
      return r.text();
    }).then(function (html) {
      return new DOMParser().parseFromString(html, "text/html");
    });
  }

  // Find the topic pages from the table of contents of the site's front page.
  function discoverTopics() {
    return fetchDoc(new URL("index.html", SITE_ROOT))
      .then(function (doc) {
        // PreTeXt's index.html is a redirect to the front page.
        var refresh = doc.querySelector('meta[http-equiv="refresh" i]');
        var target = "index.html";
        if (refresh) {
          var m = /url\s*=\s*'?([^']+)'?/i.exec(refresh.getAttribute("content") || "");
          if (m) target = m[1];
        }
        var frontUrl = new URL(target, SITE_ROOT);
        return fetchDoc(frontUrl).then(function (front) { return { front: front, frontUrl: frontUrl }; });
      })
      .then(function (res) {
        var links = res.front.querySelectorAll(
          "#ptx-toc li.toc-section > .toc-title-box > a, #ptx-toc li.toc-chapter > .toc-title-box > a"
        );
        var seen = {};
        var list = [];
        Array.prototype.forEach.call(links, function (a) {
          var url = new URL(a.getAttribute("href"), res.frontUrl);
          url.hash = "";
          if (seen[url.href]) return;
          seen[url.href] = true;
          var titleEl = a.querySelector(".title");
          list.push({ url: url, title: (titleEl ? titleEl.textContent : a.textContent).trim() });
        });
        if (!list.length) throw new Error("No topics in the table of contents.");
        return list;
      })
      .catch(function (err) {
        console.warn("Using the fallback topic list:", err);
        return FALLBACK_PAGES.map(function (p) { return { url: new URL(p, SITE_ROOT), title: null }; });
      });
  }

  function loadEverything() {
    return discoverTopics().then(function (list) {
      return Promise.all(list.map(function (t) {
        return fetchDoc(t.url).then(
          function (doc) { return { info: t, doc: doc }; },
          function (err) { console.warn("Skipping " + t.url.href, err); return null; }
        );
      }));
    }).then(function (pages) {
      var macrosCopied = false;
      pages.forEach(function (page) {
        if (!page) return;
        var doc = page.doc;
        var key = page.info.url.pathname.split("/").pop().replace(/\.html$/, "");
        var title = page.info.title || headingText(doc) || key;

        if (!macrosCopied) {
          var mac = doc.getElementById("latex-macros");
          if (mac) {
            els.macros.textContent = mac.textContent;
            macrosCopied = true;
          }
          // PreTeXt defines list markers such as (a), (b), (c) in a <style> block on each page.
          Array.prototype.forEach.call(doc.querySelectorAll("head style"), function (st) {
            if (/@counter-style/.test(st.textContent)) {
              var copy = document.createElement("style");
              copy.textContent = st.textContent;
              document.head.appendChild(copy);
            }
          });
        }

        var found = doc.querySelectorAll("#ptx-content article.exercise[id]");
        if (!found.length) return;
        topics.push({ key: key, title: title, url: page.info.url });

        Array.prototype.forEach.call(found, function (art) {
          fixUrls(art, page.info.url);
          var codenumber = art.querySelector(".heading .codenumber");
          var p = {
            id: art.id,
            topicKey: key,
            label: codenumber ? codenumber.textContent.trim() : "",
            node: document.importNode(art, true),
            pageUrl: page.info.url
          };
          problems.push(p);
          byId[p.id] = p;
        });
      });
    });
  }

  function headingText(doc) {
    var h = doc.querySelector("#ptx-content section > h2 .title, #ptx-content h2 .title");
    return h ? h.textContent.trim() : null;
  }

  // Links and images in a topic page are relative to that page; make them absolute.
  function fixUrls(root, base) {
    Array.prototype.forEach.call(root.querySelectorAll("[src]"), function (el) {
      el.setAttribute("src", new URL(el.getAttribute("src"), base).href);
    });
    Array.prototype.forEach.call(root.querySelectorAll("a[href]"), function (el) {
      var href = el.getAttribute("href");
      if (href && !/^(javascript|mailto):/i.test(href)) el.setAttribute("href", new URL(href, base).href);
    });
  }

  // ---------- Choosing and showing ----------

  function fillTopicMenu() {
    topics.forEach(function (t) {
      var count = problems.filter(function (p) { return p.topicKey === t.key; }).length;
      var opt = document.createElement("option");
      opt.value = t.key;
      opt.textContent = t.title + " (" + count + ")";
      els.select.appendChild(opt);
    });
    els.select.options[0].textContent = "All topics (" + problems.length + ")";
  }

  function pool(topicKey) {
    return topicKey === "all"
      ? problems
      : problems.filter(function (p) { return p.topicKey === topicKey; });
  }

  function shuffle(a) {
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var tmp = a[i]; a[i] = a[j]; a[j] = tmp;
    }
    return a;
  }

  function nextFrom(topicKey) {
    var list = pool(topicKey);
    if (!list.length) return null;
    var bag = bags[topicKey];
    if (!bag || !bag.length) {
      bag = bags[topicKey] = shuffle(list.slice());
      // Don't start a fresh round with the problem that is on screen now.
      if (bag.length > 1 && bag[bag.length - 1].id === currentId) {
        bag.unshift(bag.pop());
      }
    }
    return bag.pop();
  }

  function showRandom() {
    var p = nextFrom(els.select.value);
    if (p) show(p);
  }

  function show(p) {
    currentId = p.id;
    // A linked problem from another topic switches the menu back to "All topics".
    if (els.select.value !== "all" && els.select.value !== p.topicKey) els.select.value = "all";

    if (window.MathJax && MathJax.typesetClear) {
      try { MathJax.typesetClear([els.area]); } catch (e) { /* not ready yet */ }
    }

    var node = p.node.cloneNode(true);
    node.removeAttribute("id"); // keep ids unique if the same problem is shown again
    Array.prototype.forEach.call(node.querySelectorAll("details"), function (d) { d.open = false; });

    els.area.innerHTML = "";
    els.area.appendChild(node);

    var topic = topics.filter(function (t) { return t.key === p.topicKey; })[0];
    els.meta.innerHTML = "";
    els.meta.appendChild(document.createTextNode("Topic: " + (topic ? topic.title : p.topicKey) + " · "));
    var link = document.createElement("a");
    link.href = new URL("#" + p.id, p.pageUrl).href;
    link.textContent = "See this problem in the full problem set";
    els.meta.appendChild(link);
    els.meta.hidden = false;

    if (history.replaceState) history.replaceState(null, "", "#" + p.id);

    typeset();
  }

  // ---------- Math ----------

  var macrosDone = null;

  function typeset() {
    if (!window.MathJax || !MathJax.startup || !MathJax.startup.promise) {
      // MathJax hasn't loaded yet; try again shortly.
      setTimeout(typeset, 150);
      return;
    }
    MathJax.startup.promise = MathJax.startup.promise.then(function () {
      if (!macrosDone) macrosDone = MathJax.typesetPromise([els.macros]);
      return macrosDone;
    }).then(function () {
      return MathJax.typesetPromise([els.area]);
    }).catch(function (err) {
      console.error("MathJax error:", err);
    });
  }

  // ---------- Helpers ----------

  function idFromHash() {
    var h = decodeURIComponent((window.location.hash || "").replace(/^#/, ""));
    return h || null;
  }

  function setStatus(msg, isError) {
    els.status.textContent = msg;
    els.status.classList.toggle("error", !!isError);
    els.status.hidden = !msg;
  }
})();
