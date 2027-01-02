(function () {
  "use strict";

  function validInputs(flux, kp, rScale) {
    return (
      Number.isFinite(flux) &&
      flux > 0 &&
      Number.isFinite(kp) &&
      kp >= 0 &&
      kp <= 9 &&
      Number.isFinite(rScale) &&
      rScale >= 0 &&
      rScale <= 5
    );
  }

  function outlook(flux, kp, rScale) {
    if (!validInputs(flux, kp, rScale)) {
      return { label: "Unavailable", tone: "fair" };
    }

    if (kp >= 5 || rScale >= 2) {
      return { label: "Disturbed", tone: "poor" };
    }

    if (flux >= 130 && kp <= 3 && rScale === 0) {
      return { label: "Strong", tone: "good" };
    }

    if (flux < 100) {
      return {
        label: "Limited upper-band support",
        tone: "fair"
      };
    }

    return { label: "Mixed", tone: "fair" };
  }

  function solarElevation(date, latitude, longitude) {
    const year = date.getUTCFullYear();

    const yearLength = (
      Date.UTC(year + 1, 0, 1) -
      Date.UTC(year, 0, 1)
    ) / 86400000;

    const day = (
      Date.UTC(
        year,
        date.getUTCMonth(),
        date.getUTCDate()
      ) -
      Date.UTC(year, 0, 1)
    ) / 86400000 + 1;

    const hour =
      date.getUTCHours() +
      date.getUTCMinutes() / 60 +
      date.getUTCSeconds() / 3600;

    const gamma =
      (2 * Math.PI / yearLength) *
      (day - 1 + (hour - 12) / 24);

    const equationOfTime = 229.18 * (
      0.000075 +
      0.001868 * Math.cos(gamma) -
      0.032077 * Math.sin(gamma) -
      0.014615 * Math.cos(2 * gamma) -
      0.040849 * Math.sin(2 * gamma)
    );

    const declination =
      0.006918 -
      0.399912 * Math.cos(gamma) +
      0.070257 * Math.sin(gamma) -
      0.006758 * Math.cos(2 * gamma) +
      0.000907 * Math.sin(2 * gamma) -
      0.002697 * Math.cos(3 * gamma) +
      0.001480 * Math.sin(3 * gamma);

    const rad = Math.PI / 180;

    const solarMinutes =
      ((hour * 60 + equationOfTime +
        4 * longitude) % 1440 + 1440) % 1440;

    const hourAngle =
      (solarMinutes / 4 - 180) * rad;

    const sine =
      Math.sin(latitude * rad) *
      Math.sin(declination) +
      Math.cos(latitude * rad) *
      Math.cos(declination) *
      Math.cos(hourAngle);

    return Math.asin(
      Math.max(-1, Math.min(1, sine))
    ) / rad;
  }

  window.WoofRadioConditions = Object.freeze({
    validInputs,
    outlook,
    solarElevation
  });
})();
