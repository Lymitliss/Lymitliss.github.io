---
layout: default
title: VHF/UHF Radio
permalink: /vhf-uhf-radio/
---

## VHF/UHF Radio

<section class="station-card">
  <h3>Overview</h3>

  <p>
    VHF and UHF amateur radio provide reliable local and regional
    communications throughout the Seattle metropolitan area and
    surrounding Pacific Northwest.
  </p>

  <p>
    The 2-meter (144–148 MHz), 1.25-meter (222–225 MHz), and
    70-centimeter (420–450 MHz) amateur radio bands support
    repeater communications, simplex contacts, emergency
    communications, digital modes, and satellite operations.
  </p>

  <p>
    Amateur radio operators can also communicate through the
    International Space Station (ISS), which carries an FM
    cross-band repeater and supports other amateur radio
    activities, including APRS packet communications and
    occasional astronaut contacts.
  </p>

  <p>
    This page provides live ISS orbital tracking, amateur
    radio operating information for the ISS, selected
    Seattle-area repeaters, and common regional simplex
    frequencies.
  </p>

  <ul class="station-list">
    <li><a href="#woof-iss-tracker">Live ISS Tracker</a></li>
    <li><a href="#woof-iss-radio">ISS Amateur Radio Operations</a></li>
    <li><a href="#local-repeaters">Local VHF/UHF Repeaters</a></li>
    <li><a href="#simplex-frequencies">Simplex Frequencies</a></li>
  </ul>
</section>

<link
  rel="stylesheet"
  href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css"
  integrity="sha256-p4NxAoJBhIIN+hmNHrzRCf9tD/miZyoHS5obTRR9BMY="
  crossorigin=""
>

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
    font-size: 0.78rem;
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
    font-size: 0.85rem;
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
    font-size: 0.82rem;
    color: #9ca3af;
  }

  #woof-iss-tracker .iss-marker {
    background: #58a6ff;
    border: 3px solid white;
    border-radius: 50%;
    box-shadow: 0 0 12px #58a6ff;
  }

  .woof-radio-table-wrap {
    width: 100%;
    overflow-x: auto;
    margin: 14px 0;
  }

  .woof-radio-table {
    width: 100%;
    border-collapse: collapse;
    font-size: 0.9rem;
  }

  .woof-radio-table th,
  .woof-radio-table td {
    padding: 10px 12px;
    text-align: left;
    border: 1px solid #30363d;
  }

  .woof-radio-table th {
    background: #161b22;
    color: #58a6ff;
    white-space: nowrap;
  }

  .woof-radio-table td {
    vertical-align: top;
  }

  .woof-radio-table tbody tr:nth-child(even) {
    background: rgba(255, 255, 255, 0.025);
  }

  .woof-radio-note {
    color: #9ca3af;
    font-size: 0.85rem;
  }

  .woof-radio-callout {
    padding: 12px 15px;
    margin: 15px 0;
    border-left: 3px solid #eab308;
    border-radius: 4px;
    background: rgba(234, 179, 8, 0.06);
  }

  @media (max-width: 600px) {
    #woof-iss-map {
      height: 340px;
    }

    .woof-radio-table {
      font-size: 0.82rem;
    }

    .woof-radio-table th,
    .woof-radio-table td {
      padding: 8px;
    }
  }
</style>

<section class="station-card" id="woof-iss-tracker">
  <h3>Live ISS Tracker</h3>

  <p>
    Follow the current position of the International Space
    Station, its recent orbital path, predicted trajectory,
    and estimated radio coverage footprint.
  </p>

  <div class="iss-stats">
    <div class="iss-stat">
      <span>Altitude</span>
      <strong id="woof-iss-altitude">—</strong>
    </div>

    <div class="iss-stat">
      <span>Orbital Speed</span>
      <strong id="woof-iss-speed">—</strong>
    </div>

    <div class="iss-stat">
      <span>Position</span>
      <strong id="woof-iss-position">—</strong>
    </div>

    <div class="iss-stat">
      <span>Seattle Elevation</span>
      <strong id="woof-iss-elevation">—</strong>
    </div>

    <div class="iss-stat">
      <span>Seattle Radio Horizon</span>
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

  <div
    id="woof-iss-map"
    aria-label="Interactive International Space Station tracking map"
  ></div>

  <div class="iss-legend">
    <span>
      <span class="iss-sample"></span>
      Recent path
    </span>

    <span>
      <span class="iss-sample iss-future"></span>
      Predicted path
    </span>

    <span>
      <span class="iss-sample iss-footprint"></span>
      Radio horizon
    </span>
  </div>

  <p
    id="woof-iss-status"
    class="iss-status"
    role="status"
  >
    Loading ISS orbital data...
  </p>

  <p class="iss-status">
    Orbital data: Where the ISS at? Updates every 15 seconds
    while viewing the tracker. Radio coverage is estimated
    and does not indicate whether the onboard amateur radio
    is active.
  </p>
</section>

<script
  src="https://unpkg.com/leaflet@1.9.4/dist/leaflet.js"
  integrity="sha256-20nQCchB9co0qIjJZRGuk2/Z9VM+kNiyxNV1lvTlZBo="
  crossorigin=""
></script>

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
      {
        padding: [8, 8],
        animate: false
      }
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
    color: "#ffffff",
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

        const adjusted =
          next[1] + (difference > 180 ? -360 : 360);

        const fraction =
          (boundary - previous[1]) /
          (adjusted - previous[1]);

        const latitude =
          previous[0] +
          fraction * (next[0] - previous[0]);

        line.push([latitude, boundary]);
        segments.push(line);

        line = [
          [latitude, -boundary],
          next
        ];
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
        Math.cos(lat1) * Math.sin(angularDistance) * Math.cos(b)
      );

      const lon2 = lon1 + Math.atan2(
        Math.sin(b) *
        Math.sin(angularDistance) *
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

    const cosine = Math.max(
      -1,
      Math.min(
        1,
        Math.sin(lat1) * Math.sin(lat2) +
        Math.cos(lat1) * Math.cos(lat2) * Math.cos(deltaLon)
      )
    );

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
    return (
      point &&
      Number.isFinite(point.timestamp) &&
      Number.isFinite(point.latitude) &&
      Number.isFinite(point.longitude) &&
      Number.isFinite(point.altitude) &&
      Number.isFinite(point.velocity) &&
      point.altitude > 0 &&
      Math.abs(point.latitude) <= 90 &&
      Math.abs(point.longitude) <= 180
    );
  }

  function pointCoordinates(point) {
    return [
      point.latitude,
      wrapLongitude(point.longitude)
    ];
  }

  function displayPositions(points, timestamp) {
    const current = points.find(
      point => point.timestamp === timestamp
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

    pastPath.setLatLngs(
      splitDateline(
        points
          .filter(point => point.timestamp <= timestamp)
          .map(pointCoordinates)
      )
    );

    futurePath.setLatLngs(
      splitDateline(
        points
          .filter(point => point.timestamp >= timestamp)
          .map(pointCoordinates)
      )
    );

    footprint.setLatLngs(
      splitDateline(
        horizonPoints(
          current.latitude,
          current.longitude,
          current.altitude
        )
      )
    );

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

    range.textContent =
      elevation > 0 ? "Above horizon" : "Below horizon";

    range.style.color =
      elevation > 0 ? "#22c55e" : "#9ca3af";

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

      if (
        !Array.isArray(data) ||
        data.length !== timestamps.length ||
        !data.every(validPosition)
      ) {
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
      {
        rootMargin: "100px"
      }
    );

    observer.observe(tracker);
  } else {
    inView = true;
    updateVisibility();
  }

})();
</script>

<section class="station-card" id="woof-iss-passes">
  <h3>Upcoming ISS Passes — Seattle</h3>

  <p>Estimated passes above five degrees elevation over the Seattle area during the next 48 hours.</p>

  <div class="woof-radio-table-wrap">
    <table class="woof-radio-table">
      <thead>
        <tr>
          <th>Start (PT)</th>
          <th>Direction</th>
          <th>Peak elevation</th>
          <th>End (PT)</th>
        </tr>
      </thead>
      <tbody id="woof-iss-pass-rows">
        <tr><td colspan="4">Loading orbital elements...</td></tr>
      </tbody>
    </table>
  </div>

  <button type="button" id="woof-iss-pass-refresh">
    Refresh Pass Predictions
  </button>

  <p class="woof-radio-note" id="woof-iss-pass-status" role="status">
    Predictions are estimates and do not indicate ISS radio activity or account for nearby buildings and terrain.
  </p>
</section>

<script defer src="https://unpkg.com/satellite.js@5.0.0/dist/satellite.min.js"></script>
<script defer src="{{ '/assets/woof-iss-passes.js?v=1' | relative_url }}"></script>

<section class="station-card" id="woof-iss-radio">
  <h3>ISS Amateur Radio Operations</h3>

  <p>
    Amateur Radio on the International Space Station (ARISS)
    provides opportunities for licensed amateur radio operators
    to communicate through equipment aboard the ISS. Operators
    can make contacts with other ground stations through its
    FM repeater, exchange digital packet messages, and
    occasionally communicate directly with astronauts.
  </p>

  <p>
    The ISS orbits approximately 250 miles above Earth at
    roughly 17,500 miles per hour, completing an orbit about
    every 90 minutes. Its altitude allows radio coverage across
    a much larger geographic area than a typical terrestrial
    repeater.
  </p>

  <h4>ISS Amateur Radio Frequencies</h4>

  <div class="woof-radio-table-wrap">
    <table class="woof-radio-table">
      <thead>
        <tr>
          <th>Activity</th>
          <th>Receive (MHz)</th>
          <th>Transmit (MHz)</th>
          <th>TX Tone</th>
          <th>Mode</th>
        </tr>
      </thead>

      <tbody>
        <tr>
          <td><strong>FM Cross-Band Repeater</strong></td>
          <td>437.800</td>
          <td>145.990</td>
          <td>67.0 Hz</td>
          <td>FM Voice</td>
        </tr>

        <tr>
          <td>Astronaut Voice Contact — North America</td>
          <td>145.800</td>
          <td>144.490</td>
          <td>None</td>
          <td>FM Voice</td>
        </tr>

        <tr>
          <td>Astronaut / Educational Contact Monitoring</td>
          <td>145.800</td>
          <td>Receive Only</td>
          <td>None</td>
          <td>FM Voice</td>
        </tr>

        <tr>
          <td>VHF APRS / Packet</td>
          <td>145.825</td>
          <td>145.825</td>
          <td>None</td>
          <td>1200-baud Packet</td>
        </tr>

        <tr>
          <td>UHF APRS / Packet</td>
          <td>437.825</td>
          <td>437.825</td>
          <td>None</td>
          <td>1200-baud Packet</td>
        </tr>
      </tbody>
    </table>
  </div>

  <p class="woof-radio-note">
    Frequencies are listed from the perspective of a ground
    station. Actual operating modes and radio availability
    may change according to ARISS schedules, onboard testing,
    spacecraft operations, and crew activities.
  </p>

  <h4>Using the ISS FM Repeater</h4>

  <p>
    The ISS voice repeater receives transmissions on the
    2-meter band and retransmits them on the 70-centimeter
    band. Unlike a conventional terrestrial repeater, the
    transmit and receive frequencies are on different
    amateur radio bands.
  </p>

  <ul class="station-list">
    <li><strong>Transmit:</strong> 145.990 MHz FM</li>
    <li><strong>Receive:</strong> 437.800 MHz FM</li>
    <li><strong>Transmit CTCSS tone:</strong> 67.0 Hz</li>
    <li><strong>Typical equipment:</strong> Dual-band radio and antenna</li>
    <li><strong>ISS callsign:</strong> NA1SS</li>
  </ul>

  <p>
    A dual-band handheld radio operating at approximately
    five watts, particularly when paired with a directional
    satellite antenna, can be sufficient during favorable
    overhead passes. A full-duplex radio or separate
    receiver is preferred so you can monitor the downlink
    while transmitting.
  </p>

  <ol>
    <li>
      Use the ISS tracker or a satellite pass prediction
      application to determine when the station will be
      above your local horizon.
    </li>
    <li>
      Program the transmit frequency, receive frequency,
      and 67.0 Hz transmit tone.
    </li>
    <li>
      Point your antenna toward the ISS and listen for
      activity before transmitting.
    </li>
    <li>
      Adjust the receive frequency as needed to compensate
      for Doppler shift.
    </li>
    <li>
      Make short contacts using your callsign and grid
      square, allowing other operators time to use the
      repeater.
    </li>
  </ol>

  <h4>Doppler Shift Compensation</h4>

  <p>
    The ISS moves fast enough that its radio signals appear
    higher in frequency while approaching and lower in
    frequency while moving away. This effect is particularly
    noticeable on the 70-centimeter downlink.
  </p>

  <p>
    The following memory channels provide a practical
    starting point for manually compensating for Doppler
    shift during an FM repeater pass.
  </p>

  <div class="woof-radio-table-wrap">
    <table class="woof-radio-table">
      <thead>
        <tr>
          <th>Pass Stage</th>
          <th>Receive (MHz)</th>
          <th>Transmit (MHz)</th>
          <th>TX Tone</th>
        </tr>
      </thead>

      <tbody>
        <tr>
          <td>Approaching — Early Pass</td>
          <td>437.810</td>
          <td>145.990</td>
          <td>67.0 Hz</td>
        </tr>
        <tr>
          <td>Approaching</td>
          <td>437.805</td>
          <td>145.990</td>
          <td>67.0 Hz</td>
        </tr>
        <tr>
          <td>Closest Approach</td>
          <td>437.800</td>
          <td>145.990</td>
          <td>67.0 Hz</td>
        </tr>
        <tr>
          <td>Departing</td>
          <td>437.795</td>
          <td>145.990</td>
          <td>67.0 Hz</td>
        </tr>
        <tr>
          <td>Departing — Late Pass</td>
          <td>437.790</td>
          <td>145.990</td>
          <td>67.0 Hz</td>
        </tr>
      </tbody>
    </table>
  </div>

  <p class="woof-radio-note">
    These are approximate tuning steps. The 2-meter uplink
    also experiences a smaller Doppler shift. More advanced
    satellite radios and tracking software can compensate
    automatically on both bands.
  </p>

  <h4>Communicating Directly With Astronauts</h4>

  <p>
    Astronauts who hold amateur radio licenses occasionally
    make unscheduled contacts with amateur radio operators
    on Earth. Scheduled educational contacts also take place
    between the ISS and schools or other participating
    organizations.
  </p>

  <p>
    The typical astronaut voice downlink is 145.800 MHz,
    with a North American uplink of 144.490 MHz when that
    operating mode is in use. These contacts are separate
    from normal cross-band repeater operations.
  </p>

  <p>
    Scheduled educational contacts should be monitored
    without transmitting. Only attempt direct voice contact
    when the crew has invited amateur radio operators to
    participate.
  </p>

  <h4>APRS and Digital Packet Radio</h4>

  <p>
    When operating in packet mode, the ISS can act as an
    amateur radio digipeater, allowing ground stations to
    exchange short digital messages and position reports
    over a large geographic area.
  </p>

  <p>
    Operators can use an APRS-capable radio, packet modem,
    or compatible software to monitor or transmit packet
    data. The traditional VHF packet frequency is 145.825 MHz.
    ARISS also supports UHF packet operation on 437.825 MHz.
    Confirm the currently active mode before transmitting.
  </p>

  <div class="woof-radio-callout">
    <strong>Operating status:</strong> The ISS repeater and
    packet radios are not continuously available. Equipment
    may be turned off during spacecraft operations,
    spacewalks, maintenance, or testing. Check the current
    ARISS operating status before attempting a contact.
    The orbital tracker does not report radio availability.
  </div>
</section>

<section class="station-card" id="local-repeaters">
  <h3>Seattle-Area VHF/UHF Repeaters</h3>

  <p>
    Repeaters extend the coverage of handheld and mobile
    radios by receiving a signal on one frequency and
    retransmitting it on another, usually from an elevated
    antenna location.
  </p>

  <p>
    The following is a selection of analog FM-capable
    repeaters serving Seattle, Shoreline, and surrounding
    communities. Additional regional repeaters and digital
    systems are available throughout Western Washington.
  </p>

  <div class="woof-radio-table-wrap">
    <table class="woof-radio-table">
      <thead>
        <tr>
          <th>Output (MHz)</th>
          <th>Input (MHz)</th>
          <th>Offset</th>
          <th>TX Tone</th>
          <th>Callsign</th>
          <th>Location / Area</th>
          <th>Mode</th>
        </tr>
      </thead>

      <tbody>
        <tr>
          <td>145.130</td>
          <td>144.530</td>
          <td>-0.600</td>
          <td>103.5 Hz</td>
          <td>W7AW</td>
          <td>West Seattle</td>
          <td>FM</td>
        </tr>

        <tr>
          <td>146.900</td>
          <td>146.300</td>
          <td>-0.600</td>
          <td>103.5 Hz</td>
          <td>WW7MST</td>
          <td>Seattle / Beacon Hill</td>
          <td>FM</td>
        </tr>

        <tr>
          <td>146.960</td>
          <td>146.360</td>
          <td>-0.600</td>
          <td>103.5 Hz</td>
          <td>WW7PSR</td>
          <td>Puget Sound Repeater Group</td>
          <td>FM</td>
        </tr>

        <tr>
          <td>224.020</td>
          <td>222.420</td>
          <td>-1.600</td>
          <td>103.5 Hz</td>
          <td>W7AUX</td>
          <td>Shoreline ACS</td>
          <td>FM</td>
        </tr>

        <tr>
          <td>440.300</td>
          <td>445.300</td>
          <td>+5.000</td>
          <td>103.5 Hz</td>
          <td>W7AUX</td>
          <td>Shoreline ACS — Secondary</td>
          <td>FM</td>
        </tr>

        <tr>
          <td>441.800</td>
          <td>446.800</td>
          <td>+5.000</td>
          <td>141.3 Hz</td>
          <td>W7AW</td>
          <td>West Seattle</td>
          <td>FM</td>
        </tr>

        <tr>
          <td>442.825</td>
          <td>447.825</td>
          <td>+5.000</td>
          <td>103.5 Hz</td>
          <td>W7AUX</td>
          <td>Shoreline ACS — Primary</td>
          <td>FM / P25</td>
        </tr>

        <tr>
          <td>442.875</td>
          <td>447.875</td>
          <td>+5.000</td>
          <td>141.3 Hz</td>
          <td>W7ACS</td>
          <td>Seattle ACS</td>
          <td>FM</td>
        </tr>

        <tr>
          <td>443.025</td>
          <td>448.025</td>
          <td>+5.000</td>
          <td>123.0 Hz</td>
          <td>W7ACS</td>
          <td>Seattle ACS</td>
          <td>NFM</td>
        </tr>

        <tr>
          <td>443.200</td>
          <td>448.200</td>
          <td>+5.000</td>
          <td>141.3 Hz</td>
          <td>W7ACS</td>
          <td>Seattle / Westcrest</td>
          <td>FM</td>
        </tr>

        <tr>
          <td>443.475</td>
          <td>448.475</td>
          <td>+5.000</td>
          <td>141.3 Hz</td>
          <td>W7ACS</td>
          <td>Seattle / Magnolia</td>
          <td>FM</td>
        </tr>

        <tr>
          <td>443.550</td>
          <td>448.550</td>
          <td>+5.000</td>
          <td>103.5 Hz</td>
          <td>WW7MST</td>
          <td>Seattle</td>
          <td>FM</td>
        </tr>

        <tr>
          <td>443.650</td>
          <td>448.650</td>
          <td>+5.000</td>
          <td>141.3 Hz</td>
          <td>W7ACS</td>
          <td>Seattle / Roosevelt</td>
          <td>FM</td>
        </tr>

        <tr>
          <td>444.000</td>
          <td>449.000</td>
          <td>+5.000</td>
          <td>103.5 Hz</td>
          <td>K7SPG</td>
          <td>Seattle Area</td>
          <td>FM</td>
        </tr>

        <tr>
          <td>444.225</td>
          <td>449.225</td>
          <td>+5.000</td>
          <td>123.0 Hz</td>
          <td>KC7LFW</td>
          <td>West Seattle</td>
          <td>FM</td>
        </tr>

        <tr>
          <td>444.375</td>
          <td>449.375</td>
          <td>+5.000</td>
          <td>88.5 Hz</td>
          <td>AJ7JA</td>
          <td>Seattle Area</td>
          <td>FM</td>
        </tr>
      </tbody>
    </table>
  </div>

  <p class="woof-radio-note">
    Repeater information reviewed January 2027 using
    Western Washington Amateur Relay Association (WWARA)
    coordination records and local amateur radio organization
    listings. Frequencies, tones, callsigns, operating modes,
    and availability may change. This is not an exhaustive
    repeater directory.
  </p>

  <h4>Programming a Repeater</h4>

  <ul class="station-list">
    <li>
      <strong>Output frequency:</strong> The frequency
      your radio receives.
    </li>
    <li>
      <strong>Input frequency:</strong> The frequency
      your radio transmits.
    </li>
    <li>
      <strong>Offset:</strong> The difference between
      the repeater output and input frequencies.
    </li>
    <li>
      <strong>CTCSS / PL tone:</strong> A subaudible
      tone transmitted to access the repeater.
    </li>
    <li>
      <strong>FM / NFM:</strong> The appropriate
      operating mode and channel bandwidth.
    </li>
  </ul>

  <p>
    Receive tone squelch is generally optional unless
    specifically required by the system. Leaving receive
    tone squelch disabled can help you hear repeater
    identification and other activity.
  </p>
</section>

<section class="station-card" id="simplex-frequencies">
  <h3>Simplex Frequencies</h3>

  <p>
    Simplex communications take place directly between
    radio stations on the same transmit and receive
    frequency, without relying on a repeater or other
    infrastructure.
  </p>

  <p>
    Simplex is particularly useful for local communications,
    outdoor activities, emergency preparedness, and
    determining the direct radio coverage between stations.
  </p>

  <div class="woof-radio-table-wrap">
    <table class="woof-radio-table">
      <thead>
        <tr>
          <th>Frequency (MHz)</th>
          <th>Band</th>
          <th>Common Use</th>
        </tr>
      </thead>

      <tbody>
        <tr>
          <td><strong>146.520</strong></td>
          <td>2 Meter</td>
          <td>National FM Simplex Calling</td>
        </tr>

        <tr>
          <td>146.540</td>
          <td>2 Meter</td>
          <td>Regional FM Simplex</td>
        </tr>

        <tr>
          <td>146.560</td>
          <td>2 Meter</td>
          <td>Regional FM Simplex</td>
        </tr>

        <tr>
          <td>146.580</td>
          <td>2 Meter</td>
          <td>Regional FM Simplex</td>
        </tr>

        <tr>
          <td><strong>223.500</strong></td>
          <td>1.25 Meter</td>
          <td>National FM Simplex Calling</td>
        </tr>

        <tr>
          <td><strong>446.000</strong></td>
          <td>70 Centimeter</td>
          <td>National FM Simplex Calling</td>
        </tr>
      </tbody>
    </table>
  </div>

  <p>
    For standard simplex operation, configure your radio
    with no repeater offset and no transmit tone unless
    a participating group has agreed to use one.
  </p>

  <p>
    Listen before transmitting and move extended
    conversations away from national calling frequencies
    when appropriate. Always follow the applicable
    regional band plan and avoid transmitting on
    coordinated repeater input frequencies.
  </p>

  <p class="woof-radio-note">
    Frequency selections reflect the Western Washington
    regional band plan. Other simplex frequencies are
    available, but channel assignments and spacing may
    differ in other regions.
  </p>
</section>

<section class="station-card" id="six-meter-radio">
  <h3>6-Meter Radio</h3>

  <p>The 6-meter amateur band spans 50–54 MHz in the United States. It supports local FM, repeaters, weak-signal SSB, CW and digital operation.</p>

  <p>Occasional sporadic-E and other propagation mechanisms can produce unusually long-distance contacts, giving 6 meters its nickname, the Magic Band.</p>

  <ul class="station-list">
    <li><strong>50.125 MHz:</strong> SSB calling frequency.</li>
    <li><strong>50.313 MHz:</strong> Common FT8 activity.</li>
    <li><strong>52.525 MHz:</strong> National FM simplex reference.</li>
    <li><strong>52.870 MHz:</strong> Puget Sound Repeater Group, WW7PSR.</li>
    <li><strong>Repeater input:</strong> 51.170 MHz.</li>
    <li><strong>Offset:</strong> -1.700 MHz.</li>
    <li><strong>TX tone:</strong> 103.5 Hz.</li>
  </ul>

  <p>Follow the Western Washington regional band plan when selecting local frequencies.</p>
</section>

<section class="station-card" id="digital-voice">
  <h3>Digital Voice and Networked Repeaters</h3>

  <h4>C4FM System Fusion</h4>
  <p>Yaesu System Fusion uses C4FM digital modulation. Compatible radios can support digital voice, callsign information and other features.</p>

  <h4>WIRES-X</h4>
  <p>WIRES-X connects compatible stations and repeaters through an Internet-connected network using nodes and rooms. System Fusion is the radio modulation system; WIRES-X is the associated network service.</p>

  <h4>DMR</h4>
  <p>Digital Mobile Radio uses two time slots on a compatible 12.5 kHz channel. Color codes, time slots and talkgroups must match the selected system. Amateur networks can connect talkgroups across different repeaters.</p>

  <h4>D-STAR</h4>
  <p>D-STAR provides digital amateur voice and data communications, including callsign routing and compatible networked reflectors.</p>

  <h4>AllStar and EchoLink</h4>
  <p>These systems connect amateur radio stations and repeaters through IP networks. A compatible local analog FM repeater may provide access without requiring a digital voice radio.</p>

  <p>Digital voice systems are not automatically interoperable. Always match the repeater's supported mode and access settings.</p>
</section>

<section class="station-card" id="terrestrial-aprs">
  <h3>Terrestrial APRS</h3>

  <p>The Automatic Packet Reporting System supports position reports, telemetry, short messages and other amateur radio data.</p>

  <ul class="station-list">
    <li><strong>North American terrestrial APRS:</strong> 144.390 MHz.</li>
    <li><strong>Typical RF mode:</strong> 1200-baud AFSK packet over FM.</li>
    <li><strong>Digipeaters:</strong> Retransmit compatible packets.</li>
    <li><strong>Internet gateways:</strong> Forward appropriate traffic between RF and APRS network services.</li>
  </ul>

  <p>Terrestrial APRS is separate from the ISS packet frequencies. Configure paths and reporting intervals responsibly to reduce unnecessary shared-channel traffic.</p>
</section>

<section class="station-card">
  <h3>Other Amateur Radio Satellites</h3>

  <p>The ISS is only one of many amateur radio spacecraft. Other satellites may support FM repeaters, linear SSB/CW transponders, packet data or telemetry beacons.</p>

  <p>Satellite operating frequencies and health can change over time. Confirm current operating information and orbital elements before attempting a contact.</p>

  <p>A directional antenna, accurate pass prediction and full-duplex monitoring are particularly useful for satellite operation.</p>
</section>

<!-- WOOF_PHASE2_CONTENT -->

<section class="station-card">
  <h3>Related Pages</h3>

  <ul class="station-list">
    <li>
      <a href="/station-information/">Station Information</a>
    </li>

    <li>
      <a href="/sdr/">SDR and Live Listening</a>
    </li>

    <li>
      <a href="/mesh-radio/">Mesh Radio</a>
    </li>
  </ul>
</section>
