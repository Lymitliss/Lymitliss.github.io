---
layout: default
title: VHF/UHF Radio
permalink: /vhf-uhf-radio/
---

## VHF/UHF Radio

<div class="station-card">
  <h3>Overview</h3>
  <p>
    This page collects some of the most popular Seattle-area voice repeaters that are useful for day-to-day
    listening and local operating. The focus here is practical analog voice coverage in and around Seattle,
    Shoreline, and the broader Puget Sound metro area.
  </p>
  <p>
    Repeaters and usage patterns can change over time, but the list below is a solid working starting point
    for local monitoring and programming.
  </p>
</div>

<link rel="stylesheet"
      href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css"
      integrity="sha256-p4NxAoJBhIIN+hmNHrzRCf9tD/miZyoHS5obTRR9BMY="
      crossorigin="">

<style>
  #woof-iss-tracker .iss-stats {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(135px, 1fr));
    gap: 10px;
    margin: 12px 0;
  }

  #woof-iss-tracker .iss-stat {
    padding: 12px;
    background: #0d1117;
    border: 1px solid #30363d;
    border-radius: 8px;
  }

  #woof-iss-tracker .iss-stat span {
    display: block;
    color: #9ca3af;
    font-size: .78rem;
  }

  #woof-iss-tracker .iss-stat strong {
    display: block;
    color: #58a6ff;
    font-size: 1.05rem;
    margin-top: 5px;
  }

  #woof-iss-map {
    width: 100%;
    height: 440px;
    background: #0d1117;
    border: 1px solid #30363d;
    border-radius: 8px;
    z-index: 0;
    isolation: isolate;
    box-sizing: border-box;
  }

  #woof-iss-tracker .iss-controls {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    align-items: center;
    margin: 12px 0;
  }

  #woof-iss-tracker .iss-controls button {
    background: #161b22;
    color: #e6edf3;
    border: 1px solid #30363d;
    border-radius: 6px;
    padding: 8px 14px;
    font: inherit;
    cursor: pointer;
  }

  #woof-iss-tracker .iss-controls button:hover {
    border-color: #58a6ff;
    color: #58a6ff;
  }

  #woof-iss-tracker .iss-legend {
    display: flex;
    flex-wrap: wrap;
    gap: 8px 20px;
    margin: 12px 0;
    font-size: .85rem;
  }

  #woof-iss-tracker .iss-sample {
    display: inline-block;
    width: 24px;
    vertical-align: middle;
    margin-right: 5px;
    border-top: 3px solid #58a6ff;
  }

  #woof-iss-tracker .iss-future {
    border-top-style: dashed;
  }

  #woof-iss-tracker .iss-footprint {
    border-top: 3px dotted #eab308;
  }

  #woof-iss-tracker .iss-status {
    font-size: .82rem;
    color: #9ca3af;
  }

  #woof-iss-tracker .iss-marker {
    background: #58a6ff;
    border: 3px solid white;
    border-radius: 50%;
    box-shadow: 0 0 12px #58a6ff;
  }

  #woof-iss-radio .iss-frequency-table {
    width: 100%;
    border-collapse: collapse;
    font-size: .95rem;
  }

  #woof-iss-radio .iss-frequency-table th {
    text-align: left;
    padding: 10px;
    border-bottom: 1px solid #30363d;
    color: #58a6ff;
    white-space: nowrap;
  }

  #woof-iss-radio .iss-frequency-table td {
    padding: 10px;
    border-bottom: 1px solid #1f2933;
    vertical-align: top;
  }

  #woof-iss-radio .iss-subtitle {
    color: #58a6ff;
    margin-top: 24px;
    margin-bottom: 10px;
  }

  #woof-iss-radio .iss-notice {
    border-left: 3px solid #eab308;
    background: rgba(234, 179, 8, .06);
    padding: 12px 15px;
    margin: 16px 0;
    border-radius: 4px;
  }

  @media (max-width: 600px) {
    #woof-iss-map {
      height: 340px;
    }
  }
</style>

<section class="station-card" id="woof-iss-tracker">
  <h3>Live ISS Tracker</h3>

  <p>
    Track the International Space Station and its estimated radio
    coverage footprint as it orbits Earth.
  </p>

  <div class="iss-stats">
    <div class="iss-stat">
      <span>Altitude</span>
      <strong id="woof-iss-altitude">—</strong>
    </div>

    <div class="iss-stat">
      <span>Orbital speed</span>
      <strong id="woof-iss-speed">—</strong>
    </div>

    <div class="iss-stat">
      <span>Position</span>
      <strong id="woof-iss-position">—</strong>
    </div>

    <div class="iss-stat">
      <span>Seattle elevation</span>
      <strong id="woof-iss-elevation">—</strong>
    </div>

    <div class="iss-stat">
      <span>Seattle radio horizon</span>
      <strong id="woof-iss-range">—</strong>
    </div>
  </div>

  <div class="iss-controls">
    <button type="button" id="woof-iss-world">
      World view
    </button>
    <button type="button" id="woof-iss-center">
      Locate ISS
    </button>
    <button type="button" id="woof-iss-seattle">
      Seattle
    </button>
  </div>

  <div id="woof-iss-map"
       aria-label="Interactive International Space Station tracking map">
  </div>

  <div class="iss-legend">
    <span>
      <span class="iss-sample"></span>Recent path
    </span>
    <span>
      <span class="iss-sample iss-future"></span>Predicted path
    </span>
    <span>
      <span class="iss-sample iss-footprint"></span>Radio horizon
    </span>
  </div>

  <p id="woof-iss-status" class="iss-status" role="status">
    Loading ISS orbital data...
  </p>

  <p class="iss-status">
    Orbital data: Where the ISS at?
    Updates every 15 seconds while viewing the tracker.
    Radio coverage is estimated and does not indicate
    whether the onboard amateur radio is active.
  </p>
</section>

<script src="https://unpkg.com/leaflet@1.9.4/dist/leaflet.js"
        integrity="sha256-20nQCchB9co0qIjJZRGuk2/Z9VM+kNiyxNV1lvTlZBo="
        crossorigin="">
</script>

<script>
(function () {
  "use strict";

  const get = id => document.getElementById(id);

  const tracker = get("woof-iss-tracker");
  const status = get("woof-iss-status");

  if (!tracker || tracker.dataset.initialized) return;

  if (typeof L === "undefined") {
    status.textContent = "Map library unavailable.";
    return;
  }

  tracker.dataset.initialized = "true";

  const SEATTLE = [47.6062, -122.3321];
  const EARTH_RADIUS = 6371;
  const KM_TO_MI = 0.621371;
  const RAD = Math.PI / 180;
  const DEG = 180 / Math.PI;
  const REFRESH_MS = 15000;

  let currentPosition = null;
  let timer = null;
  let busy = false;
  let inView = false;
  let lastRequest = 0;
  let lastUpdate = null;

  const map = L.map("woof-iss-map", {
    scrollWheelZoom: false,
    zoomSnap: 0.25,
    minZoom: 0,
    maxZoom: 10,
    maxBounds: [[-85, -180], [85, 180]],
    maxBoundsViscosity: 0.8
  }).setView([0, 0], 1);

  L.tileLayer(
    "https://tile.openstreetmap.org/{z}/{x}/{y}.png",
    {
      maxZoom: 19,
      noWrap: true,
      attribution:
        '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
    }
  ).addTo(map);

  function worldView() {
    map.fitBounds(
      [[-70, -180], [70, 180]],
      { padding: [8, 8], animate: false }
    );
  }

  worldView();

  const pastPath = L.polyline([], {
    color: "#58a6ff",
    weight: 3,
    opacity: 0.9
  }).addTo(map);

  const futurePath = L.polyline([], {
    color: "#58a6ff",
    weight: 3,
    dashArray: "8 7",
    opacity: 0.9
  }).addTo(map);

  const footprint = L.polyline([], {
    color: "#eab308",
    weight: 2,
    dashArray: "3 7",
    opacity: 0.95
  }).addTo(map);

  L.circleMarker(SEATTLE, {
    radius: 5,
    color: "#fff",
    weight: 2,
    fillColor: "#22c55e",
    fillOpacity: 1
  }).addTo(map).bindTooltip("Seattle", {
    direction: "top"
  });

  const issMarker = L.marker([0, 0], {
    icon: L.divIcon({
      className: "iss-marker",
      iconSize: [16, 16],
      iconAnchor: [8, 8]
    }),
    interactive: true
  });

  issMarker.bindTooltip("ISS", {
    direction: "top",
    permanent: true
  });

  function wrapLongitude(lon) {
    return ((lon + 540) % 360) - 180;
  }

  function splitDateline(points) {
    if (!points.length) return [];

    const segments = [];
    let line = [points[0]];

    for (let i = 1; i < points.length; i++) {
      const previous = points[i - 1];
      const next = points[i];
      const difference = next[1] - previous[1];

      if (Math.abs(difference) > 180) {
        const boundary = difference > 180 ? -180 : 180;

        const adjusted = next[1] +
          (difference > 180 ? -360 : 360);

        const fraction = (boundary - previous[1]) /
          (adjusted - previous[1]);

        const latitude = previous[0] +
          fraction * (next[0] - previous[0]);

        line.push([latitude, boundary]);
        segments.push(line);
        line = [[latitude, -boundary], next];

      } else {
        line.push(next);
      }
    }

    segments.push(line);
    return segments;
  }

  function horizonPoints(latitude, longitude, altitude) {
    const angularDistance = Math.acos(
      EARTH_RADIUS / (EARTH_RADIUS + altitude)
    );

    const lat1 = latitude * RAD;
    const lon1 = longitude * RAD;
    const points = [];

    for (let bearing = 0; bearing <= 360; bearing += 4) {
      const b = bearing * RAD;

      const lat2 = Math.asin(
        Math.sin(lat1) * Math.cos(angularDistance) +
        Math.cos(lat1) * Math.sin(angularDistance) *
        Math.cos(b)
      );

      const lon2 = lon1 + Math.atan2(
        Math.sin(b) * Math.sin(angularDistance) *
        Math.cos(lat1),
        Math.cos(angularDistance) -
        Math.sin(lat1) * Math.sin(lat2)
      );

      points.push([
        lat2 * DEG,
        wrapLongitude(lon2 * DEG)
      ]);
    }

    return points;
  }

  function calculateElevation(latitude, longitude, altitude) {
    const lat1 = SEATTLE[0] * RAD;
    const lat2 = latitude * RAD;
    const deltaLon = (longitude - SEATTLE[1]) * RAD;

    const cosine = Math.max(-1, Math.min(1,
      Math.sin(lat1) * Math.sin(lat2) +
      Math.cos(lat1) * Math.cos(lat2) * Math.cos(deltaLon)
    ));

    const angle = Math.acos(cosine);
    const satelliteRadius = EARTH_RADIUS + altitude;

    return Math.atan2(
      satelliteRadius * Math.cos(angle) - EARTH_RADIUS,
      satelliteRadius * Math.sin(angle)
    ) * DEG;
  }

  function formatTime(timestamp) {
    return new Date(timestamp * 1000).toLocaleTimeString(
      "en-US",
      {
        timeZone: "America/Los_Angeles",
        hour: "numeric",
        minute: "2-digit",
        second: "2-digit",
        timeZoneName: "short"
      }
    );
  }

  function validPosition(point) {
    return point &&
      Number.isFinite(point.timestamp) &&
      Number.isFinite(point.latitude) &&
      Number.isFinite(point.longitude) &&
      Number.isFinite(point.altitude) &&
      Number.isFinite(point.velocity) &&
      point.altitude > 0 &&
      Math.abs(point.latitude) <= 90 &&
      Math.abs(point.longitude) <= 180;
  }

  function pointCoordinates(point) {
    return [
      point.latitude,
      wrapLongitude(point.longitude)
    ];
  }

  function displayPositions(points, timestamp) {
    const current = points.find(
      p => p.timestamp === timestamp
    );

    if (!current) {
      throw new Error("Current orbital position missing");
    }

    const position = pointCoordinates(current);

    currentPosition = position;

    issMarker.setLatLng(position);

    if (!map.hasLayer(issMarker)) {
      issMarker.addTo(map);
    }

    pastPath.setLatLngs(splitDateline(
      points
        .filter(p => p.timestamp <= timestamp)
        .map(pointCoordinates)
    ));

    futurePath.setLatLngs(splitDateline(
      points
        .filter(p => p.timestamp >= timestamp)
        .map(pointCoordinates)
    ));

    footprint.setLatLngs(splitDateline(
      horizonPoints(
        current.latitude,
        current.longitude,
        current.altitude
      )
    ));

    const elevation = calculateElevation(
      current.latitude,
      current.longitude,
      current.altitude
    );

    get("woof-iss-altitude").textContent =
      (current.altitude * KM_TO_MI).toFixed(1) + " mi";

    get("woof-iss-speed").textContent =
      Math.round(current.velocity * KM_TO_MI)
        .toLocaleString("en-US") + " mph";

    get("woof-iss-position").textContent =
      current.latitude.toFixed(2) + "°, " +
      current.longitude.toFixed(2) + "°";

    get("woof-iss-elevation").textContent =
      elevation.toFixed(1) + "°";

    const range = get("woof-iss-range");

    range.textContent = elevation > 0
      ? "Above horizon"
      : "Below horizon";

    range.style.color = elevation > 0
      ? "#22c55e"
      : "#9ca3af";

    lastUpdate = timestamp;

    status.textContent =
      "Last updated: " + formatTime(timestamp);
  }

  function isActive() {
    return inView && !document.hidden;
  }

  function schedule(delay) {
    clearTimeout(timer);

    if (isActive()) {
      timer = setTimeout(update, delay);
    }
  }

  async function update() {
    if (!isActive() || busy) return;

    busy = true;
    lastRequest = Date.now();

    const controller = new AbortController();

    const timeout = setTimeout(
      () => controller.abort(),
      10000
    );

    try {
      const now = Math.floor(Date.now() / 1000);

      const timestamps = [
        -20, -15, -10, -5, 0, 5, 10, 15, 20
      ].map(minutes => now + minutes * 60);

      const url =
        "https://api.wheretheiss.at/v1/satellites/25544/positions" +
        "?units=kilometers&timestamps=" +
        timestamps.join(",");

      const response = await fetch(url, {
        signal: controller.signal,
        cache: "no-store"
      });

      if (!response.ok) {
        throw new Error("HTTP " + response.status);
      }

      const data = await response.json();

      if (!Array.isArray(data) ||
          data.length !== timestamps.length ||
          !data.every(validPosition)) {
        throw new Error("Invalid ISS orbital data");
      }

      data.sort((a, b) => a.timestamp - b.timestamp);

      displayPositions(data, now);

    } catch (error) {
      status.textContent = lastUpdate
        ? "Update unavailable. Last known position: " +
          formatTime(lastUpdate)
        : "ISS orbital data temporarily unavailable. Retrying...";

    } finally {
      clearTimeout(timeout);
      busy = false;
      schedule(REFRESH_MS);
    }
  }

  function updateVisibility() {
    clearTimeout(timer);

    if (isActive() && !busy) {
      map.invalidateSize({ pan: false });

      const elapsed = Date.now() - lastRequest;

      schedule(
        Math.max(0, REFRESH_MS - elapsed)
      );
    }
  }

  get("woof-iss-world").addEventListener(
    "click",
    worldView
  );

  get("woof-iss-center").addEventListener(
    "click",
    function () {
      if (currentPosition) {
        map.setView(currentPosition, 4);
      }
    }
  );

  get("woof-iss-seattle").addEventListener(
    "click",
    function () {
      map.setView(SEATTLE, 5);
    }
  );

  document.addEventListener(
    "visibilitychange",
    updateVisibility
  );

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      entries => {
        inView = entries[0].isIntersecting;
        updateVisibility();
      },
      { rootMargin: "100px" }
    );

    observer.observe(tracker);

  } else {
    inView = true;
    updateVisibility();
  }
})();
</script>

<section class="station-card" id="woof-iss-radio">
  <h3>Amateur Radio on the International Space Station</h3>

  <p>
    The International Space Station carries amateur radio equipment
    through the ARISS (Amateur Radio on the International Space Station)
    program. Its Kenwood dual-band radios support 2-meter and
    70-centimeter operations, including FM voice, a cross-band
    repeater, APRS packet communications, and occasional special events.
  </p>

  <p>
    Licensed amateur radio operators can communicate with other
    ground stations through the ISS repeater when it is operational.
    Astronauts occasionally make direct voice contacts with amateurs
    during their personal time.
  </p>

  <h4 class="iss-subtitle">ISS Amateur Radio Frequencies</h4>

  <div style="overflow-x:auto;">
    <table class="iss-frequency-table">
      <thead>
        <tr>
          <th>Operation</th>
          <th>Transmit (MHz)</th>
          <th>Receive (MHz)</th>
          <th>Mode / Tone</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><strong>Cross-band voice repeater</strong></td>
          <td>145.990</td>
          <td>437.800</td>
          <td>FM / 67.0 Hz TX tone</td>
        </tr>
        <tr>
          <td>Direct crew contact (North America)</td>
          <td>144.490</td>
          <td>145.800</td>
          <td>FM</td>
        </tr>
        <tr>
          <td>VHF APRS / packet</td>
          <td>145.825</td>
          <td>145.825</td>
          <td>1200 baud packet</td>
        </tr>
        <tr>
          <td>UHF APRS / packet</td>
          <td>437.825</td>
          <td>437.825</td>
          <td>Packet / APRS</td>
        </tr>
        <tr>
          <td>Educational crew contacts</td>
          <td>Receive only</td>
          <td>145.800</td>
          <td>FM</td>
        </tr>
      </tbody>
    </table>
  </div>

  <div class="iss-notice">
    <strong>Important:</strong>
    ISS radio modes and availability change. Spacewalks, docking,
    undocking, educational contacts and other station activities
    may temporarily interrupt amateur radio operations.
    Check the latest ARISS station status and listen before transmitting.
    The live map indicates orbital position, not radio availability.
  </div>

  <h4 class="iss-subtitle">Using the ISS FM Repeater</h4>

  <p>
    The ISS cross-band repeater works much like a terrestrial FM
    repeater, except that it travels overhead at approximately
    17,000 mph. It receives your transmission on 2 meters and
    retransmits it on 70 centimeters, allowing communication
    between amateur stations located within its radio footprint.
  </p>

  <ol class="station-list">
    <li>
      <strong>Program your radio:</strong>
      Transmit on 145.990 MHz with a 67.0 Hz CTCSS tone
      and receive on 437.800 MHz. Select FM mode.
      Your radio must support separate transmit and receive
      frequencies on different bands.
    </li>
    <li>
      <strong>Watch the tracker:</strong>
      Wait until the ISS approaches your location and rises above
      your local horizon. Higher-elevation passes generally provide
      better reception than low passes.
    </li>
    <li>
      <strong>Listen first:</strong>
      Confirm that the repeater is operating and that you can hear
      other stations or the repeater's downlink before transmitting.
    </li>
    <li>
      <strong>Make a brief call:</strong>
      Use your amateur radio callsign and Maidenhead grid locator.
      Wait for another station to respond before calling again.
    </li>
    <li>
      <strong>Keep contacts short:</strong>
      Exchange callsigns and grid locators, then leave room for
      other operators during the limited pass.
    </li>
  </ol>

  <p>
    Full-duplex operation is preferred because it allows you to
    hear your own retransmitted signal while transmitting.
    This helps confirm that you are successfully reaching the ISS
    rather than unintentionally interfering with other users.
  </p>

  <h4 class="iss-subtitle">Doppler Shift and Radio Programming</h4>

  <p>
    The ISS moves quickly enough that its received frequency changes
    noticeably throughout a pass. The effect is especially significant
    on the 70-centimeter downlink. As the station approaches,
    the received frequency is higher than nominal. As it moves away,
    the received frequency becomes lower.
  </p>

  <p>
    A convenient starting point is to program five memories with the
    same 2-meter transmit frequency and progressively lower
    70-centimeter receive frequencies.
  </p>

  <div style="overflow-x:auto;">
    <table class="iss-frequency-table">
      <thead>
        <tr>
          <th>Memory / Pass Stage</th>
          <th>TX (MHz)</th>
          <th>RX (MHz)</th>
          <th>TX Tone</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>ISS 1 — Approaching</td>
          <td>145.990</td>
          <td>437.810</td>
          <td>67.0 Hz</td>
        </tr>
        <tr>
          <td>ISS 2 — Approaching</td>
          <td>145.990</td>
          <td>437.805</td>
          <td>67.0 Hz</td>
        </tr>
        <tr>
          <td>ISS 3 — Near closest approach</td>
          <td>145.990</td>
          <td>437.800</td>
          <td>67.0 Hz</td>
        </tr>
        <tr>
          <td>ISS 4 — Departing</td>
          <td>145.990</td>
          <td>437.795</td>
          <td>67.0 Hz</td>
        </tr>
        <tr>
          <td>ISS 5 — Departing</td>
          <td>145.990</td>
          <td>437.790</td>
          <td>67.0 Hz</td>
        </tr>
      </tbody>
    </table>
  </div>

  <p>
    These are approximate manual Doppler settings. Change memories
    as necessary to maintain clear reception. More advanced satellite
    radios and tracking software can automatically correct both
    transmit and receive frequencies throughout the pass.
  </p>

  <h4 class="iss-subtitle">Talking Directly to Astronauts</h4>

  <p>
    Direct voice contact is different from using the cross-band
    repeater. In North America, the traditional 2-meter crew-contact
    frequencies are 144.490 MHz for ground-to-ISS transmissions
    and 145.800 MHz for receiving the ISS.
  </p>

  <p>
    Astronaut contacts are uncommon and depend on the crew's
    schedule and selected radio mode. If a crew member is actively
    inviting general contacts, licensed amateurs can respond using
    the appropriate uplink. Crew members may also participate in
    conversations through the cross-band repeater.
  </p>

  <p>
    Scheduled educational contacts should be monitored without
    transmitting. Common ISS amateur radio callsigns include NA1SS
    and RS0ISS.
  </p>

  <h4 class="iss-subtitle">APRS and Digital Packet Radio</h4>

  <p>
    The ISS can also operate as a packet digipeater, allowing
    compatible amateur radio stations to relay digital messages.
    The traditional VHF packet channel is 145.825 MHz simplex.
    UHF packet operation is also supported on 437.825 MHz.
  </p>

  <p>
    As of the December 22, 2026 ARISS equipment status report,
    the Zvezda module radio was configured for UHF APRS operation
    on 437.825 MHz during equipment testing. Confirm the currently
    active packet frequency and radio availability before operating.
  </p>

  <h4 class="iss-subtitle">Recommended Equipment</h4>

  <ul class="station-list">
    <li>
      <span class="station-label">Radio:</span>
      A dual-band 2m/70cm FM transceiver capable of cross-band
      split-frequency operation. Full duplex or two separate radios
      is preferable.
    </li>
    <li>
      <span class="station-label">Antenna:</span>
      A handheld dual-band Yagi is a good starting point.
      Outdoor omnidirectional antennas may also work on favorable passes.
    </li>
    <li>
      <span class="station-label">Transmit power:</span>
      Start with low power. A 5-watt handheld and directional
      antenna can be sufficient for many passes.
    </li>
    <li>
      <span class="station-label">Location:</span>
      An open area with minimal buildings, trees and other
      obstructions between you and the ISS.
    </li>
    <li>
      <span class="station-label">Tracking:</span>
      Use the map above to see the station's position, estimated
      footprint and elevation relative to Seattle.
    </li>
  </ul>

  <h4 class="iss-subtitle">Good Satellite Operating Practices</h4>

  <ul class="station-list">
    <li>Listen before transmitting.</li>
    <li>Do not transmit if you cannot hear the repeater.</li>
    <li>Use the minimum power necessary for reliable communication.</li>
    <li>Do not transmit on the voice downlink frequencies.</li>
    <li>Keep transmissions brief and allow other stations to make contacts.</li>
    <li>Transmit only within your amateur radio license privileges.</li>
  </ul>

  <p>
    Frequency and operating information is based on ARISS and
    AMSAT guidance reviewed in January 2027.
  </p>
</section>

<div class="station-card">
  <h3>Seattle / Puget Sound Voice Repeaters</h3>
  <div style="overflow-x: auto;">
    <table style="width: 100%; border-collapse: collapse; font-size: 0.95rem;">
      <thead>
        <tr>
          <th style="text-align: left; padding: 10px; border-bottom: 1px solid #1f2933; color: #58a6ff;">Output</th>
          <th style="text-align: left; padding: 10px; border-bottom: 1px solid #1f2933; color: #58a6ff;">Band</th>
          <th style="text-align: left; padding: 10px; border-bottom: 1px solid #1f2933; color: #58a6ff;">Tone</th>
          <th style="text-align: left; padding: 10px; border-bottom: 1px solid #1f2933; color: #58a6ff;">Call</th>
          <th style="text-align: left; padding: 10px; border-bottom: 1px solid #1f2933; color: #58a6ff;">Location</th>
          <th style="text-align: left; padding: 10px; border-bottom: 1px solid #1f2933; color: #58a6ff;">Notes</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td style="padding: 10px; border-bottom: 1px solid #1f2933;">146.960</td>
          <td style="padding: 10px; border-bottom: 1px solid #1f2933;">2m</td>
          <td style="padding: 10px; border-bottom: 1px solid #1f2933;">103.5</td>
          <td style="padding: 10px; border-bottom: 1px solid #1f2933;">WW7PSR</td>
          <td style="padding: 10px; border-bottom: 1px solid #1f2933;">Seattle / Capitol Hill</td>
          <td style="padding: 10px; border-bottom: 1px solid #1f2933;">One of the best-known Seattle-area voice repeaters.</td>
        </tr>
        <tr>
          <td style="padding: 10px; border-bottom: 1px solid #1f2933;">146.900</td>
          <td style="padding: 10px; border-bottom: 1px solid #1f2933;">2m</td>
          <td style="padding: 10px; border-bottom: 1px solid #1f2933;">103.5</td>
          <td style="padding: 10px; border-bottom: 1px solid #1f2933;">WW7MST</td>
          <td style="padding: 10px; border-bottom: 1px solid #1f2933;">Seattle / Beacon Hill</td>
          <td style="padding: 10px; border-bottom: 1px solid #1f2933;">Common local voice machine with good city coverage.</td>
        </tr>
        <tr>
          <td style="padding: 10px; border-bottom: 1px solid #1f2933;">145.130</td>
          <td style="padding: 10px; border-bottom: 1px solid #1f2933;">2m</td>
          <td style="padding: 10px; border-bottom: 1px solid #1f2933;">103.5</td>
          <td style="padding: 10px; border-bottom: 1px solid #1f2933;">W7AW</td>
          <td style="padding: 10px; border-bottom: 1px solid #1f2933;">Seattle</td>
          <td style="padding: 10px; border-bottom: 1px solid #1f2933;">West Seattle Amateur Radio Club repeater.</td>
        </tr>
        <tr>
          <td style="padding: 10px; border-bottom: 1px solid #1f2933;">441.800</td>
          <td style="padding: 10px; border-bottom: 1px solid #1f2933;">70cm</td>
          <td style="padding: 10px; border-bottom: 1px solid #1f2933;">141.3</td>
          <td style="padding: 10px; border-bottom: 1px solid #1f2933;">W7AW</td>
          <td style="padding: 10px; border-bottom: 1px solid #1f2933;">Seattle / Myrtle Reservoir Park</td>
          <td style="padding: 10px; border-bottom: 1px solid #1f2933;">Well-known local 70cm voice repeater.</td>
        </tr>
        <tr>
          <td style="padding: 10px; border-bottom: 1px solid #1f2933;">442.875</td>
          <td style="padding: 10px; border-bottom: 1px solid #1f2933;">70cm</td>
          <td style="padding: 10px; border-bottom: 1px solid #1f2933;">141.3</td>
          <td style="padding: 10px; border-bottom: 1px solid #1f2933;">W7ACS</td>
          <td style="padding: 10px; border-bottom: 1px solid #1f2933;">Seattle / Capitol Hill</td>
          <td style="padding: 10px; border-bottom: 1px solid #1f2933;">Common Seattle voice repeater; often a good one to have programmed.</td>
        </tr>
        <tr>
          <td style="padding: 10px; border-bottom: 1px solid #1f2933;">443.000</td>
          <td style="padding: 10px; border-bottom: 1px solid #1f2933;">70cm</td>
          <td style="padding: 10px; border-bottom: 1px solid #1f2933;">156.7</td>
          <td style="padding: 10px; border-bottom: 1px solid #1f2933;">W7ACS</td>
          <td style="padding: 10px; border-bottom: 1px solid #1f2933;">Seattle</td>
          <td style="padding: 10px; border-bottom: 1px solid #1f2933;">Another useful local voice machine.</td>
        </tr>
        <tr>
          <td style="padding: 10px; border-bottom: 1px solid #1f2933;">443.200</td>
          <td style="padding: 10px; border-bottom: 1px solid #1f2933;">70cm</td>
          <td style="padding: 10px; border-bottom: 1px solid #1f2933;">141.3</td>
          <td style="padding: 10px; border-bottom: 1px solid #1f2933;">W7ACS</td>
          <td style="padding: 10px; border-bottom: 1px solid #1f2933;">Seattle / Westcrest Park</td>
          <td style="padding: 10px; border-bottom: 1px solid #1f2933;">Good local coverage repeater for the south/west side.</td>
        </tr>
        <tr>
          <td style="padding: 10px; border-bottom: 1px solid #1f2933;">443.475</td>
          <td style="padding: 10px; border-bottom: 1px solid #1f2933;">70cm</td>
          <td style="padding: 10px; border-bottom: 1px solid #1f2933;">141.3</td>
          <td style="padding: 10px; border-bottom: 1px solid #1f2933;">W7ACS</td>
          <td style="padding: 10px; border-bottom: 1px solid #1f2933;">Seattle</td>
          <td style="padding: 10px; border-bottom: 1px solid #1f2933;">Common local voice machine with linked capabilities listed in directories.</td>
        </tr>
        <tr>
          <td style="padding: 10px; border-bottom: 1px solid #1f2933;">443.550</td>
          <td style="padding: 10px; border-bottom: 1px solid #1f2933;">70cm</td>
          <td style="padding: 10px; border-bottom: 1px solid #1f2933;">103.5</td>
          <td style="padding: 10px; border-bottom: 1px solid #1f2933;">WW7MST</td>
          <td style="padding: 10px; border-bottom: 1px solid #1f2933;">Seattle / Beacon Hill</td>
          <td style="padding: 10px; border-bottom: 1px solid #1f2933;">Another strong Seattle-area voice option.</td>
        </tr>
        <tr>
          <td style="padding: 10px; border-bottom: 1px solid #1f2933;">443.650</td>
          <td style="padding: 10px; border-bottom: 1px solid #1f2933;">70cm</td>
          <td style="padding: 10px; border-bottom: 1px solid #1f2933;">141.3</td>
          <td style="padding: 10px; border-bottom: 1px solid #1f2933;">W7ACS</td>
          <td style="padding: 10px; border-bottom: 1px solid #1f2933;">Seattle / Roosevelt Hill</td>
          <td style="padding: 10px; border-bottom: 1px solid #1f2933;">Useful north Seattle voice machine.</td>
        </tr>
        <tr>
          <td style="padding: 10px; border-bottom: 1px solid #1f2933;">444.000</td>
          <td style="padding: 10px; border-bottom: 1px solid #1f2933;">70cm</td>
          <td style="padding: 10px; border-bottom: 1px solid #1f2933;">103.5</td>
          <td style="padding: 10px; border-bottom: 1px solid #1f2933;">K7SPG</td>
          <td style="padding: 10px; border-bottom: 1px solid #1f2933;">Seattle</td>
          <td style="padding: 10px; border-bottom: 1px solid #1f2933;">Widely programmed local machine.</td>
        </tr>
        <tr>
          <td style="padding: 10px; border-bottom: 1px solid #1f2933;">444.225</td>
          <td style="padding: 10px; border-bottom: 1px solid #1f2933;">70cm</td>
          <td style="padding: 10px; border-bottom: 1px solid #1f2933;">123.0</td>
          <td style="padding: 10px; border-bottom: 1px solid #1f2933;">KB7WCE</td>
          <td style="padding: 10px; border-bottom: 1px solid #1f2933;">Seattle</td>
          <td style="padding: 10px; border-bottom: 1px solid #1f2933;">Another practical local voice option.</td>
        </tr>
        <tr>
          <td style="padding: 10px;">444.375</td>
          <td style="padding: 10px;">70cm</td>
          <td style="padding: 10px;">88.5</td>
          <td style="padding: 10px;">AJ7JA</td>
          <td style="padding: 10px;">Seattle / Capitol Hill</td>
          <td style="padding: 10px;">Regularly listed among Seattle-area open voice repeaters.</td>
        </tr>
      </tbody>
    </table>
  </div>
</div>

<div class="station-card">
  <h3>Simplex Favorites</h3>
  <ul class="station-list">
    <li><span class="station-label">146.520:</span> 2m national calling frequency.</li>
    <li><span class="station-label">146.550:</span> Common regional simplex usage.</li>
    <li><span class="station-label">146.580:</span> Another useful local simplex channel.</li>
    <li><span class="station-label">446.000:</span> 70cm national calling frequency.</li>
    <li><span class="station-label">446.500:</span> Common local 70cm simplex frequency.</li>
  </ul>
</div>

<div class="station-card">
  <h3>Programming Notes</h3>
  <ul class="station-list">
    <li><span class="station-label">Start simple:</span> Program the 2m calling frequency, a few core 2m repeaters, and a few 70cm repeaters first.</li>
    <li><span class="station-label">Tone matters:</span> Most of these machines require the listed CTCSS tone to key up cleanly.</li>
    <li><span class="station-label">Activity varies:</span> Some repeaters are busy daily, while others are more net- or event-driven.</li>
    <li><span class="station-label">Best practice:</span> Listen first, learn local usage patterns, and then decide which machines deserve prime memory slots in your radio.</li>
  </ul>
</div>

<!-- WOOF_PHASE2_CONTENT -->

<section class="station-card">
  <h3>Related Pages</h3>
  <ul class="station-list">
    <li><a href="/station-information/">Station Information</a></li>
    <li><a href="/sdr/">SDR and Live Listening</a></li>
    <li><a href="/mesh-radio/">Mesh Radio</a></li>
  </ul>
</section>
