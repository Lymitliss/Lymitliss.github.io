---
layout: default
title: ADS-B Aircraft Tracking
description: Live 1090 MHz ADS-B and 978 MHz UAT aircraft tracking from the WOØF receiving station in Shoreline, Washington.
permalink: /adsb/
---

# ADS-B Aircraft Tracking

Live aircraft tracking on **1090 MHz ADS-B** and **978 MHz UAT** from the WOØF receiving station in Shoreline, Washington.

<style>
  .adsb-mini-grid {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 12px;
    margin: 14px 0 18px;
  }

  .adsb-mini-card {
    min-width: 0;
    background: #161b22;
    border: 1px solid #30363d;
    border-radius: 9px;
    padding: 13px 16px;
  }

  .adsb-mini-title {
    color: #e6edf3;
    font-size: 1rem;
    font-weight: 700;
    margin-bottom: 5px;
  }

  .adsb-mini-reading {
    display: flex;
    align-items: baseline;
    gap: 10px;
  }

  .adsb-mini-count {
    color: #e6edf3;
    font-size: 2.1rem;
    font-weight: 700;
    line-height: 1.15;
    font-variant-numeric: tabular-nums;
  }

  .adsb-mini-label {
    color: #8b949e;
    font-size: 0.78rem;
  }

  .adsb-mini-footer {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 8px;
    flex-wrap: wrap;
    margin-top: 8px;
  }

  .adsb-mini-status {
    display: inline-flex;
    align-items: center;
    gap: 7px;
    color: #8b949e;
    font-size: 0.78rem;
  }

  .adsb-dot {
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: #8b949e;
    flex-shrink: 0;
  }

  .adsb-dot.online {
    background: #3fb950;
  }

  .adsb-dot.warning {
    background: #d29922;
  }

  .adsb-dot.offline {
    background: #f85149;
  }

  .adsb-mini-time {
    color: #8b949e;
    font-size: 0.7rem;
    margin-top: 5px;
  }

  .adsb-detail-button {
    color: #58a6ff;
    background: transparent;
    border: 0;
    padding: 2px 0;
    cursor: pointer;
    font: inherit;
    font-size: 0.78rem;
  }

  .adsb-detail-button:hover {
    text-decoration: underline;
  }

  .adsb-map-heading {
    display: flex;
    justify-content: space-between;
    align-items: center;
    flex-wrap: wrap;
    gap: 10px;
    margin: 12px 0;
  }

  .adsb-map-title {
    color: #58a6ff;
    font-size: 1.2rem;
    font-weight: 700;
  }

  .adsb-fullscreen {
    color: #58a6ff;
    font-size: 0.85rem;
    text-decoration: none;
  }

  .adsb-fullscreen:hover {
    text-decoration: underline;
  }

  .adsb-map-wrapper {
    border: 1px solid #30363d;
    border-radius: 9px;
    overflow: hidden;
    background: #0d1117;
  }

  .adsb-map-wrapper iframe {
    display: block;
    width: 100%;
    height: 750px;
    border: 0;
  }

  .adsb-details-panel {
    background: #161b22;
    border: 1px solid #30363d;
    border-radius: 9px;
    padding: 16px;
    margin-top: 16px;
    scroll-margin-top: 20px;
  }

  .adsb-details-panel[hidden],
  .adsb-table-wrap[hidden] {
    display: none !important;
  }

  .adsb-details-heading {
    color: #e6edf3;
    font-size: 1.05rem;
    font-weight: 700;
    margin-bottom: 10px;
  }

  .adsb-details-note {
    color: #8b949e;
    font-size: 0.85rem;
    margin-bottom: 10px;
  }

  .adsb-table-wrap {
    overflow-x: auto;
    max-width: 100%;
  }

  .adsb-aircraft-table {
    width: 100%;
    border-collapse: collapse;
    color: #e6edf3;
    font-size: 0.85rem;
    white-space: nowrap;
  }

  .adsb-aircraft-table th,
  .adsb-aircraft-table td {
    padding: 9px 10px;
    border-bottom: 1px solid #30363d;
    text-align: left;
  }

  .adsb-aircraft-table th {
    color: #8b949e;
    font-weight: 600;
  }

  .adsb-aircraft-table tr:last-child td {
    border-bottom: 0;
  }

  .adsb-small-note {
    color: #8b949e;
    font-size: 0.8rem;
    line-height: 1.5;
    margin: 12px 0 24px;
  }

  @media (max-width: 620px) {
    .adsb-mini-grid {
      grid-template-columns: 1fr;
      gap: 8px;
    }

    .adsb-mini-card {
      padding: 10px 13px;
    }

    .adsb-mini-count {
      font-size: 1.8rem;
    }

    .adsb-map-wrapper iframe {
      height: 620px;
    }
  }
</style>

<div class="adsb-mini-grid">

  <section class="adsb-mini-card">
    <div class="adsb-mini-title">1090 MHz ADS-B</div>

    <div class="adsb-mini-reading">
      <strong class="adsb-mini-count" id="adsb-count-1090">—</strong>
      <span class="adsb-mini-label">Aircraft / 60 sec</span>
    </div>

    <div class="adsb-mini-footer">
      <span class="adsb-mini-status">
        <span class="adsb-dot" id="adsb-dot-1090"></span>
        <span id="adsb-status-1090">Connecting...</span>
      </span>

      <button type="button"
              class="adsb-detail-button"
              data-adsb-band="1090"
              aria-controls="adsb-details-1090"
              aria-expanded="false">
        Aircraft details ↓
      </button>
    </div>

    <div class="adsb-mini-time" id="adsb-time-1090">
      Waiting for data
    </div>
  </section>

  <section class="adsb-mini-card">
    <div class="adsb-mini-title">978 MHz UAT</div>

    <div class="adsb-mini-reading">
      <strong class="adsb-mini-count" id="adsb-count-978">—</strong>
      <span class="adsb-mini-label">Aircraft / 60 sec</span>
    </div>

    <div class="adsb-mini-footer">
      <span class="adsb-mini-status">
        <span class="adsb-dot" id="adsb-dot-978"></span>
        <span id="adsb-status-978">Connecting...</span>
      </span>

      <button type="button"
              class="adsb-detail-button"
              data-adsb-band="978"
              aria-controls="adsb-details-978"
              aria-expanded="false">
        Aircraft details ↓
      </button>
    </div>

    <div class="adsb-mini-time" id="adsb-time-978">
      Waiting for data
    </div>
  </section>

</div>


<!-- WOOF WORLDWIDE ACARS READER -->

<style>
  .woof-acars-reader {
    background: #161b22;
    border: 1px solid #30363d;
    border-left: 4px solid #58a6ff;
    border-radius: 8px;
    padding: 12px 15px;
    margin: 16px 0;
    min-width: 0;
  }

  .woof-acars-header,
  .woof-acars-footer {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    flex-wrap: wrap;
  }

  .woof-acars-title {
    color: #58a6ff;
    font-size: 1rem;
    font-weight: 700;
  }

  .woof-acars-title::before {
    content: "▸ ";
    color: #ffd54a;
  }

  .woof-acars-source,
  .woof-acars-original {
    color: #58a6ff;
    font-size: 0.75rem;
    text-decoration: none;
  }

  .woof-acars-message {
    color: #e6edf3;
    font-size: 0.86rem;
    line-height: 1.5;
    height: 3em;
    margin: 10px 0;
    overflow: hidden;
    overflow-wrap: anywhere;
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
  }

  .woof-acars-meta {
    color: #8b949e;
    font-size: 0.72rem;
    min-width: 0;
  }

  .woof-acars-controls {
    display: flex;
    align-items: center;
    gap: 5px;
  }

  .woof-acars-controls button {
    background: #21262d;
    border: 1px solid #30363d;
    border-radius: 5px;
    color: #e6edf3;
    font: inherit;
    font-size: 0.75rem;
    min-height: 32px;
    min-width: 32px;
    padding: 4px 9px;
    cursor: pointer;
  }

  .woof-acars-controls button:hover {
    border-color: #58a6ff;
    color: #58a6ff;
  }

  .woof-acars-controls button:focus-visible {
    outline: 2px solid #58a6ff;
    outline-offset: 2px;
  }

  .woof-acars-controls button:disabled {
    opacity: .4;
    cursor: default;
  }

  @media (max-width: 620px) {
    .woof-acars-reader {
      padding: 10px 12px;
    }

    .woof-acars-message {
      height: 4.5em;
      -webkit-line-clamp: 3;
    }

    .woof-acars-controls button {
      min-height: 36px;
      min-width: 36px;
    }
  }
</style>

<div class="woof-acars-reader"
     role="region"
     aria-labelledby="woof-acars-title">

  <div class="woof-acars-header">
    <div class="woof-acars-title" id="woof-acars-title">
      ACARS Worldwide
    </div>

    <a class="woof-acars-source"
       href="https://acarsdrama.com/"
       target="_blank"
       rel="noopener noreferrer">
      ACARS Drama ↗
    </a>
  </div>

  <div class="woof-acars-message" id="woof-acars-message">
    Loading published worldwide messages…
  </div>

  <div class="woof-acars-footer">
    <div>
      <div class="woof-acars-meta" id="woof-acars-meta">
        Connecting to published feed
      </div>
      <a class="woof-acars-original"
         id="woof-acars-original"
         href="https://live.acarsdrama.com/@acarsdrama"
         target="_blank"
         rel="noopener noreferrer">
        Read original ↗
      </a>
    </div>

    <div class="woof-acars-controls">
      <button type="button" id="woof-acars-prev"
              aria-label="Previous ACARS message" disabled>‹</button>

      <button type="button" id="woof-acars-pause"
              aria-label="Pause message rotation">Pause</button>

      <button type="button" id="woof-acars-next"
              aria-label="Next ACARS message" disabled>›</button>
    </div>
  </div>

</div>

<script>
(function () {
  "use strict";

  const FEED = "https://live.acarsdrama.com/@acarsdrama.rss";
  const SOURCE = "https://live.acarsdrama.com/@acarsdrama";
  const REFRESH_MS = 30000;
  const ROTATE_MS = 10000;

  const message = document.getElementById("woof-acars-message");
  const meta = document.getElementById("woof-acars-meta");
  const original = document.getElementById("woof-acars-original");
  const prev = document.getElementById("woof-acars-prev");
  const next = document.getElementById("woof-acars-next");
  const pause = document.getElementById("woof-acars-pause");

  let items = [];
  let index = 0;
  let updating = false;
  let stale = false;
  let lastAttempt = 0;
  let lastSuccess = 0;
  let held = null;
  let newWhilePaused = false;
  let rotation = null;

  let playing = !window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  function plainText(html) {
    const template = document.createElement("template");
    template.innerHTML = html;

    template.content.querySelectorAll(
      "script,style,iframe,object,embed,img,svg,video,audio"
    ).forEach(el => el.remove());

    template.content.querySelectorAll(
      "br,p,div,li"
    ).forEach(el => el.append(" "));

    return template.content.textContent
      .replace(/\s+/g, " ")
      .trim()
      .slice(0, 400);
  }

  function safeLink(value) {
    try {
      const url = new URL(value);

      if (
        url.protocol === "https:" &&
        ["live.acarsdrama.com", "acarsdrama.com"]
          .includes(url.hostname)
      ) {
        return url.href;
      }
    } catch (_) {}

    return SOURCE;
  }

  function render() {
    prev.disabled = items.length < 2 && !held;
    next.disabled = items.length < 2 && !held;

    if (!items.length) return;

    const item = held || items[index];

    // Published content is rendered strictly as text.
    message.textContent = item.text;
    original.href = item.link;

    const date = new Date(item.date);
    const stamp = Number.isFinite(date.getTime())
      ? date.toLocaleString("en-US", {
          timeZone: "America/Los_Angeles",
          month: "short",
          day: "numeric",
          hour: "numeric",
          minute: "2-digit"
        }) + " PT"
      : "Published message";

    const updated = lastSuccess
      ? " · Last updated " + new Date(lastSuccess).toLocaleTimeString("en-US", {
          timeZone: "America/Los_Angeles",
          hour: "numeric",
          minute: "2-digit",
          second: "2-digit"
        }) + " PT"
      : "";

    meta.textContent =
      stamp + " · " +
      (held ? "Paused (older message)" : (index + 1) + " / " + items.length) +
      updated +
      (stale ? " · Feed unavailable; showing cached data" : "");
  }

  function move(amount) {
    if (!items.length) return;

    if (held) {
      held = null;
      index = amount > 0 ? 0 : items.length - 1;
    } else {
      index = (index + amount + items.length) % items.length;
    }
    render();
  }

  function configureRotation() {
    clearInterval(rotation);

    pause.textContent = playing ? "Pause" : "Play";
    pause.setAttribute(
      "aria-label",
      playing ? "Pause message rotation" : "Resume message rotation"
    );

    if (playing) {
      rotation = setInterval(function () {
        if (!document.hidden) move(1);
      }, ROTATE_MS);
    }
  }

  async function refresh() {
    if (document.hidden || updating) return;

    updating = true;
    lastAttempt = Date.now();

    const controller = new AbortController();
    const timeout = setTimeout(
      () => controller.abort(), 10000
    );

    try {
      const response = await fetch(FEED, {
        credentials: "omit",
        cache: "no-cache",
        referrerPolicy: "no-referrer",
        signal: controller.signal
      });

      if (!response.ok) {
        throw new Error("Feed unavailable");
      }

      const text = await response.text();

      if (text.length > 1000000) {
        throw new Error("Unexpected feed size");
      }

      const xml = new DOMParser()
        .parseFromString(text, "application/xml");

      if (xml.querySelector("parsererror")) {
        throw new Error("Invalid RSS feed");
      }

      const incoming = Array.from(
        xml.querySelectorAll("channel > item")
      ).slice(0, 20).map(function (item) {
        return {
          id: item.querySelector("guid")?.textContent || "",
          text: plainText(
            item.querySelector("description")?.textContent || ""
          ),
          date: item.querySelector("pubDate")?.textContent || "",
          link: safeLink(
            item.querySelector("link")?.textContent || ""
          )
        };
      }).filter(item => item.text);

      if (!incoming.length) {
        throw new Error("No published messages available");
      }

      const previous = held || items[index];
      const hasNew = incoming[0].id !== items[0]?.id;

      if (!playing && previous && hasNew) {
        newWhilePaused = true;
      }

      items = incoming;
      const retained = items.findIndex(
        item => previous && previous.id && item.id === previous.id
      );

      if (playing && hasNew) {
        held = null;
        index = 0;
        configureRotation();
      } else if (retained >= 0) {
        held = null;
        index = retained;
      } else if (!playing && previous) {
        held = previous;
        index = 0;
      } else {
        held = null;
        index = 0;
      }

      lastSuccess = Date.now();
      stale = false;
      render();

    } catch (error) {
      stale = true;

      if (items.length) {
        render();
      } else {
        message.textContent =
          "Published ACARS messages temporarily unavailable.";
        meta.textContent = "Retrying automatically";
      }

    } finally {
      clearTimeout(timeout);
      updating = false;
    }
  }

  prev.addEventListener("click", () => move(-1));
  next.addEventListener("click", () => move(1));

  pause.addEventListener("click", function () {
    playing = !playing;
    if (playing && (held || newWhilePaused)) {
      held = null;
      newWhilePaused = false;
      index = 0;
      render();
    }
    configureRotation();
  });

  document.addEventListener("visibilitychange", function () {
    if (!document.hidden &&
        Date.now() - lastAttempt >= REFRESH_MS) {
      refresh();
    }
  });

  configureRotation();
  refresh();
  setInterval(refresh, REFRESH_MS);
})();
</script>

<!-- END WOOF WORLDWIDE ACARS READER -->

<div class="adsb-map-heading">
  <span class="adsb-map-title">Live Aircraft Map</span>
  <nav class="woof-related-links" aria-label="Aircraft tracking tools">
    <a class="adsb-fullscreen"
       href="https://adsb.wo0f.com/"
       target="_blank"
       rel="noopener">
      Open Full-Screen Map ↗
    </a>
    <a href="https://drone.wo0f.com/">Drone Tracker</a>
    <a href="https://adsb.wo0f.com/graphs1090/">Performance Graphs</a>
  </nav>
</div>

<div class="adsb-map-wrapper">
  <iframe
    src="https://adsb.wo0f.com/"
    title="WOØF Live ADS-B Aircraft Map"
    loading="lazy"
    allowfullscreen>
  </iframe>
</div>

<div class="adsb-small-note">
  Live aircraft counts refresh every 5 seconds while the page is visible.
  Green indicates an available data feed; zero aircraft does not necessarily
  mean the receiver is offline. The embedded map shows aircraft positions,
  flight paths, and reception coverage.
</div>

<!-- AIRCRAFT DETAIL PANELS BELOW THE MAP -->

<section class="adsb-details-panel"
         id="adsb-details-1090"
         hidden>

  <div class="adsb-details-heading">
    1090 MHz — Live Aircraft Details
  </div>

  <div class="adsb-details-note" id="adsb-note-1090">
    Waiting for aircraft data...
  </div>

  <div class="adsb-table-wrap" id="adsb-table-wrap-1090" hidden>
    <table class="adsb-aircraft-table">
      <thead>
        <tr>
          <th>Flight</th>
          <th>Aircraft</th>
          <th>Altitude (ft)</th>
          <th>Speed (kt)</th>
          <th>Last Seen (s)</th>
        </tr>
      </thead>
      <tbody id="adsb-rows-1090"></tbody>
    </table>
  </div>
</section>

<section class="adsb-details-panel"
         id="adsb-details-978"
         hidden>

  <div class="adsb-details-heading">
    978 MHz UAT — Live Aircraft Details
  </div>

  <div class="adsb-details-note" id="adsb-note-978">
    Waiting for aircraft data...
  </div>

  <div class="adsb-table-wrap" id="adsb-table-wrap-978" hidden>
    <table class="adsb-aircraft-table">
      <thead>
        <tr>
          <th>Flight</th>
          <th>Aircraft</th>
          <th>Altitude (ft)</th>
          <th>Speed (kt)</th>
          <th>Last Seen (s)</th>
        </tr>
      </thead>
      <tbody id="adsb-rows-978"></tbody>
    </table>
  </div>
</section>

## About the Receiving Station

The WOØF ADS-B receiving station is located in **Shoreline, Washington**, monitoring aircraft across the greater Seattle and Puget Sound region.

- **1090 MHz:** ADS-B and Mode S
- **978 MHz:** Universal Access Transceiver (UAT)
- **Software:** readsb, dump978 and tar1090
- **Server:** Ubuntu Linux
- **Public access:** Cloudflare Tunnel over HTTPS
- **External feeds:** FlightAware and ADS-B Exchange

Aircraft visibility depends on altitude, antenna coverage, terrain, and radio propagation.

*Aircraft tracking data is provided for informational and radio experimentation purposes.*

<script>
(function () {
  "use strict";

  const BASE = "https://adsb.wo0f.com";
  const REFRESH_MS = 5000;
  const MAX_SEEN = 60;
  const MAX_AGE = 120;

  let updating = false;

  const latest = {
    "1090": null,
    "978": null
  };

  const bands = ["1090", "978"];

  function el(id) {
    return document.getElementById(id);
  }

  function setCard(band, count, status, state, success) {
    el("adsb-count-" + band).textContent =
      count === null ? "—" : count;

    el("adsb-status-" + band).textContent = status;

    el("adsb-dot-" + band).className =
      "adsb-dot " + state;

    el("adsb-time-" + band).textContent = success
      ? "Updated " + new Date().toLocaleTimeString("en-US", { timeZone: "America/Los_Angeles", timeZoneName: "short" })
      : "Unable to update";
  }

  function formatNumber(value) {
    if (value === null ||
        value === undefined ||
        value === "") return "—";

    const n = Number(value);

    return Number.isFinite(n)
      ? Math.round(n).toLocaleString()
      : "—";
  }

  function formatAltitude(a) {
    const altitude = a.alt_baro ?? a.alt_geom;

    if (altitude === "ground") return "Ground";

    return formatNumber(altitude);
  }

  function setList(band, aircraft, message) {
    latest[band] = { aircraft, message };
    renderList(band);
  }

  function renderList(band) {
    const panel = el("adsb-details-" + band);

    if (panel.hidden) return;

    const note = el("adsb-note-" + band);
    const wrap = el("adsb-table-wrap-" + band);
    const body = el("adsb-rows-" + band);
    const data = latest[band];

    body.replaceChildren();

    if (!data) {
      note.textContent = "Waiting for aircraft data...";
      wrap.hidden = true;
      return;
    }

    if (!data.aircraft) {
      note.textContent =
        data.message || "Aircraft feed unavailable.";
      wrap.hidden = true;
      return;
    }

    if (data.aircraft.length === 0) {
      note.textContent =
        "No aircraft received in the last 60 seconds.";
      wrap.hidden = true;
      return;
    }

    note.textContent =
      data.aircraft.length +
      " aircraft received in the last 60 seconds.";

    wrap.hidden = false;

    const sorted = [...data.aircraft].sort((a, b) =>
      String(a.flight || a.hex || "").localeCompare(
        String(b.flight || b.hex || "")
      )
    );

    for (const a of sorted) {
      const row = document.createElement("tr");

      const values = [
        String(a.flight || "").trim() ||
          String(a.hex || "Unknown"),
        a.t || "—",
        formatAltitude(a),
        formatNumber(a.gs),
        formatNumber(a.seen)
      ];

      for (const value of values) {
        const td = document.createElement("td");
        td.textContent = value;
        row.appendChild(td);
      }

      body.appendChild(row);
    }
  }

  function setupDetailButtons() {
    document.querySelectorAll(
      "[data-adsb-band]"
    ).forEach(button => {

      button.addEventListener("click", () => {
        const band = button.dataset.adsbBand;
        const panel = el("adsb-details-" + band);
        const opening = panel.hidden;

        // Keep only one aircraft detail panel open.
        for (const otherBand of bands) {
          el("adsb-details-" + otherBand).hidden = true;
        }

        document.querySelectorAll(
          "[data-adsb-band]"
        ).forEach(b => {
          b.setAttribute("aria-expanded", "false");
          b.textContent = "Aircraft details ↓";
        });

        if (opening) {
          panel.hidden = false;
          button.setAttribute("aria-expanded", "true");
          button.textContent = "Hide aircraft details ↑";

          renderList(band);

          panel.scrollIntoView({
            behavior: "smooth",
            block: "start"
          });
        }
      });
    });
  }

  async function getAircraft(path) {
    const controller = new AbortController();

    const timeout = setTimeout(
      () => controller.abort(), 7000
    );

    try {
      const response = await fetch(BASE + path, {
        cache: "no-store",
        mode: "cors",
        signal: controller.signal
      });

      if (!response.ok) {
        throw new Error("HTTP " + response.status);
      }

      const data = await response.json();

      if (!Array.isArray(data.aircraft)) {
        throw new Error("Invalid aircraft data");
      }

      const feedTime = Number(data.now);

      if (
        !Number.isFinite(feedTime) ||
        Math.abs(Date.now() / 1000 - feedTime) > MAX_AGE
      ) {
        throw new Error("Stale aircraft data");
      }

      return data.aircraft.filter(a =>
        a &&
        (a.seen === undefined ||
         Number(a.seen) <= MAX_SEEN)
      );

    } finally {
      clearTimeout(timeout);
    }
  }

  async function refreshCounts() {
    if (document.hidden || updating) return;

    updating = true;

    try {
      const [main, uat] = await Promise.allSettled([
        getAircraft("/data/aircraft.json"),
        getAircraft("/woof-uat/aircraft.json")
      ]);

      // 978 MHz independent aircraft count.
      if (uat.status === "fulfilled") {
        const count = uat.value.length;

        setCard(
          "978",
          count,
          count > 0 ? "Live aircraft" : "Feed online",
          "online",
          true
        );

        setList("978", uat.value, "");

      } else {
        setCard(
          "978", null,
          "Feed unavailable",
          "offline", false
        );

        setList(
          "978", null,
          "978 MHz data feed unavailable or stale."
        );
      }

      // Subtract merged UAT aircraft from readsb
      // to preserve independent 1090 MHz counts.
      if (
        main.status === "fulfilled" &&
        uat.status === "fulfilled"
      ) {
        const uatHex = new Set(
          uat.value
            .map(a => String(a.hex || "").toLowerCase())
            .filter(Boolean)
        );

        const aircraft1090 = main.value.filter(a =>
          !uatHex.has(String(a.hex || "").toLowerCase()) &&
          !String(a.type || "").toLowerCase().startsWith("uat")
        );

        const count = aircraft1090.length;

        setCard(
          "1090",
          count,
          count > 0 ? "Live aircraft" : "Feed online",
          "online",
          true
        );

        setList("1090", aircraft1090, "");

      } else if (main.status === "fulfilled") {
        setCard(
          "1090", null,
          "Waiting for UAT",
          "warning", false
        );

        setList(
          "1090", null,
          "Waiting for UAT data to prevent double-counting."
        );

      } else {
        setCard(
          "1090", null,
          "Feed unavailable",
          "offline", false
        );

        setList(
          "1090", null,
          "1090 MHz data feed unavailable or stale."
        );
      }

    } finally {
      updating = false;
    }
  }

  function start() {
    setupDetailButtons();

    refreshCounts();

    setInterval(refreshCounts, REFRESH_MS);

    document.addEventListener(
      "visibilitychange",
      refreshCounts
    );
  }

  if (document.readyState === "loading") {
    document.addEventListener(
      "DOMContentLoaded",
      start,
      { once: true }
    );
  } else {
    start();
  }
})();
</script>

<section class="station-card">
  <h3>Understanding Aircraft Transmissions</h3>

  <ul class="station-list">
    <li><strong>1090 MHz ADS-B Extended Squitter:</strong> Aircraft broadcast identification, position, altitude, velocity and other information using compatible equipment.</li>
    <li><strong>978 MHz UAT:</strong> An alternative ADS-B technology used in the United States, particularly by aircraft operating below Class A airspace.</li>
    <li><strong>Mode S:</strong> Aircraft transponder signaling that may provide identification and other data without an independently broadcast ADS-B position.</li>
    <li><strong>MLAT:</strong> Multilateration estimates aircraft positions using coordinated reception timing from multiple receivers.</li>
    <li><strong>ADS-R:</strong> Rebroadcast of ADS-B information between supported data links.</li>
    <li><strong>TIS-B:</strong> Traffic information broadcast to equipped aircraft.</li>
    <li><strong>FIS-B:</strong> Flight information and weather services carried on UAT.</li>
  </ul>
</section>

<section class="station-card">
  <h3>Receiving Equipment</h3>

  <ul class="station-list">
    <li><strong>1090 MHz:</strong> Dedicated RTL-SDR V4 receiver with an external antenna.</li>
    <li><strong>978 MHz:</strong> Separate Nooelec SDR receiver and antenna.</li>
    <li><strong>Host:</strong> Ubuntu Linux M6 server.</li>
    <li><strong>Decoders:</strong> readsb and dump978.</li>
    <li><strong>Visualization:</strong> tar1090 and receiver-performance graphs.</li>
  </ul>

  <p>Using dedicated receivers allows the two frequencies to be monitored simultaneously, without repeatedly switching a single tuner between them.</p>
</section>

<section class="station-card">
  <h3>Interpreting Aircraft and Reception Data</h3>

  <ul class="station-list">
    <li><strong>Altitude:</strong> May represent reported barometric or geometric altitude, depending on the message and display.</li>
    <li><strong>Squawk:</strong> A transponder code associated with aircraft operations.</li>
    <li><strong>RSSI:</strong> Relative received signal strength at the receiving station.</li>
    <li><strong>Message rate:</strong> Successfully received messages per unit of time.</li>
    <li><strong>Coverage:</strong> Depends on antenna position, terrain, aircraft altitude, interference and receiver sensitivity.</li>
  </ul>

  <p>One aircraft may transmit multiple messages. Aircraft counts and message counts are therefore different measurements. Zero aircraft on a functioning receiver does not indicate equipment failure.</p>

  <p>The performance graphs provide historical insight into receiver activity and station performance.</p>
</section>

<section class="station-card">
  <h3>ACARS and Remote ID</h3>

  <p>ACARS is an aviation communications system. The worldwide ACARS panel on this page is a separately attributed public third-party feed, not a record of ACARS messages received by the local WOØF SDR station.</p>

  <p>Drone Remote ID is a separate technology using identification broadcasts over compatible Wi-Fi and Bluetooth transports. Drone detections do not come from the conventional 1090 MHz or 978 MHz aircraft receivers.</p>

  <div class="woof-related-links">
    <a href="/drone-tracking/">Drone Remote ID Information</a>
    <a href="https://drone.wo0f.com/">Live Drone Tracker</a>
  </div>

  <p>These displays are provided for educational radio monitoring and are not certified aviation navigation or safety systems.</p>
</section>

<!-- WOOF_PHASE2_CONTENT -->

<section class="station-card">
  <h3>Aircraft Tracking and Receiver Performance</h3>
  <div class="woof-related-links">
    <a href="https://adsb.wo0f.com/">ADS-B Aircraft Tracker</a>
    <a href="https://adsb.wo0f.com/graphs1090/">Performance Graphs</a>
    <a href="https://drone.wo0f.com/">Drone Tracker</a>
    <a href="/station-information/">Station Information</a>
  </div>
</section>
