(function () {
  "use strict";

  const section = document.getElementById("woof-iss-passes");
  const rows = document.getElementById("woof-iss-pass-rows");
  const status = document.getElementById("woof-iss-pass-status");
  const button = document.getElementById("woof-iss-pass-refresh");

  if (!section || !rows || !status || !button) return;

  const API =
    "https://api.wheretheiss.at/v1/satellites/25544/tles";

  const RAD = Math.PI / 180;
  const minimumElevation = 5;
  const step = 30000;

  const observer = {
    latitude: 47.6062 * RAD,
    longitude: -122.3321 * RAD,
    height: 0.05
  };

  const formatter = new Intl.DateTimeFormat("en-US", {
    timeZone: "America/Los_Angeles",
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
    timeZoneName: "short"
  });

  let busy = false;
  let lastSuccess = 0;
  let inView = false;

  function direction(azimuth) {
    const names = [
      "N", "NE", "E", "SE",
      "S", "SW", "W", "NW"
    ];

    return names[
      Math.round(((azimuth + 360) % 360) / 45) % 8
    ];
  }

  function look(satrec, timestamp) {
    const date = new Date(timestamp);
    const state = satellite.propagate(satrec, date);

    if (!state || !state.position ||
        typeof state.position !== "object") {
      throw new Error("Orbit propagation unavailable.");
    }

    const gmst = satellite.gstime(date);

    const ecf = satellite.eciToEcf(
      state.position,
      gmst
    );

    const angles = satellite.ecfToLookAngles(
      observer,
      ecf
    );

    const elevation = angles.elevation / RAD;
    const azimuth = angles.azimuth / RAD;

    if (
      !Number.isFinite(elevation) ||
      !Number.isFinite(azimuth)
    ) {
      throw new Error("Invalid orbital prediction.");
    }

    return {
      elevation,
      azimuth
    };
  }

  function crossing(satrec, earlier, later, rising) {
    let a = earlier;
    let b = later;

    while (b - a > 1000) {
      const mid = Math.floor((a + b) / 2);

      const above =
        look(satrec, mid).elevation >= minimumElevation;

      if (above === rising) {
        b = mid;
      } else {
        a = mid;
      }
    }

    return Math.round((a + b) / 2);
  }

  function calculatePasses(satrec) {
    const now = Date.now();
    const end = now + 48 * 60 * 60 * 1000;
    const passes = [];

    let current = null;
    let previous = look(satrec, now);

    if (previous.elevation >= minimumElevation) {
      current = {
        start: now,
        startAzimuth: previous.azimuth,
        peak: previous.elevation,
        inProgress: true
      };
    }

    for (
      let t = now + step;
      t <= end && passes.length < 6;
      t += step
    ) {
      const point = look(satrec, t);

      if (
        !current &&
        point.elevation >= minimumElevation &&
        previous.elevation < minimumElevation
      ) {
        const start = crossing(satrec, t - step, t, true);

        current = {
          start,
          startAzimuth: look(satrec, start).azimuth,
          peak: point.elevation,
          inProgress: false
        };
      }

      if (current) {
        current.peak = Math.max(
          current.peak,
          point.elevation
        );

        if (point.elevation < minimumElevation) {
          current.end = crossing(
            satrec,
            t - step,
            t,
            false
          );

          current.endAzimuth = look(
            satrec,
            current.end
          ).azimuth;

          passes.push(current);
          current = null;
        }
      }

      previous = point;
    }

    return passes;
  }

  function showMessage(message) {
    rows.replaceChildren();

    const tr = document.createElement("tr");
    const td = document.createElement("td");

    td.colSpan = 4;
    td.textContent = message;

    tr.appendChild(td);
    rows.appendChild(tr);
  }

  function render(passes) {
    rows.replaceChildren();

    if (!passes.length) {
      showMessage("No qualifying passes found in the next 48 hours.");
      return;
    }

    for (const pass of passes) {
      const values = [
        pass.inProgress
          ? "In progress"
          : formatter.format(new Date(pass.start)),

        direction(pass.startAzimuth) +
          " – " +
          direction(pass.endAzimuth),

        pass.peak.toFixed(0) + "°",

        formatter.format(new Date(pass.end))
      ];

      const tr = document.createElement("tr");

      for (const value of values) {
        const td = document.createElement("td");
        td.textContent = value;
        tr.appendChild(td);
      }

      rows.appendChild(tr);
    }
  }

  async function refresh(force = false) {
    if (busy || document.hidden || !inView) return;

    if (!force && Date.now() - lastSuccess < 1800000) {
      return;
    }

    if (typeof satellite === "undefined") {
      showMessage("Satellite prediction library unavailable.");
      status.textContent = "The live ISS map is unaffected.";
      return;
    }

    busy = true;
    button.disabled = true;

    const controller = new AbortController();

    const timeout = setTimeout(
      () => controller.abort(),
      10000
    );

    try {
      const response = await fetch(API, {
        signal: controller.signal,
        cache: "no-store"
      });

      if (!response.ok) {
        throw new Error("Orbital data request failed.");
      }

      const data = await response.json();

      if (
        typeof data.line1 !== "string" ||
        typeof data.line2 !== "string"
      ) {
        throw new Error("Invalid orbital elements.");
      }

      if (
        Number.isFinite(Number(data.tle_timestamp)) &&
        Date.now() - Number(data.tle_timestamp) * 1000 >
          7 * 86400000
      ) {
        throw new Error("Orbital elements are stale.");
      }

      const satrec = satellite.twoline2satrec(
        data.line1,
        data.line2
      );

      render(calculatePasses(satrec));

      lastSuccess = Date.now();

      status.textContent =
        "Estimated geometric visibility above 5°. " +
        "Updated " +
        formatter.format(new Date(lastSuccess)) +
        ". Predictions do not indicate radio availability.";

    } catch (error) {
      if (!lastSuccess) {
        showMessage("Pass predictions temporarily unavailable.");
      }

      status.textContent =
        error.message +
        " The live ISS map is unaffected.";

    } finally {
      clearTimeout(timeout);
      busy = false;
      button.disabled = false;
    }
  }

  button.addEventListener("click", () => refresh(true));

  document.addEventListener("visibilitychange", () => {
    if (!document.hidden) refresh();
  });

  if ("IntersectionObserver" in window) {
    const visibilityObserver = new IntersectionObserver(
      entries => {
        inView = entries[0].isIntersecting;
        if (inView) refresh();
      },
      { rootMargin: "100px" }
    );

    visibilityObserver.observe(section);
  } else {
    inView = true;
    refresh();
  }

  setInterval(() => {
    if (inView && !document.hidden) refresh();
  }, 1800000);
})();
