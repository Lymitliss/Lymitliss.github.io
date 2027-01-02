---
layout: default
title: HF Radio
permalink: /hf-radio/
---

## HF Radio

<div class="station-card">
  <h3>Overview</h3>
  <p>
    HF radio is where long-distance communication, band conditions, and daily operating habits all come together.
    This page is a practical starting point for some of the most popular HF voice, digital, and net frequencies that
    operators commonly monitor in the US.
  </p>
  <p>
    Exact activity changes with band conditions, time of day, season, and solar conditions, but the frequencies below
    are a very solid working reference for general listening and operating.
  </p>
</div>

<section class="propagation">
  <div class="propagation-header">
    <h2>HF Propagation</h2>
    <div class="live-badge">LIVE CONDITIONS</div>
  </div>

  <div class="prop-summary" id="prop-summary">
    <div class="prop-summary-card">
      <span class="prop-summary-label">Estimated Best Band</span>
      <span class="prop-summary-value" id="best-band">Loading...</span>
    </div>
    <div class="prop-summary-card">
      <span class="prop-summary-label">Estimated HF Outlook</span>
      <span class="prop-summary-value" id="hf-outlook">Loading...</span>
    </div>
    <div class="prop-summary-card">
      <span class="prop-summary-label">Solar Snapshot</span>
      <span class="prop-summary-value" id="solar-snapshot">Loading...</span>
    </div>
  </div>

  <div class="propagation-widget">
    <img src="https://www.hamqsl.com/solar101vhf.php?t={{ site.time | date: '%s' }}" alt="HF Propagation Conditions">
    <p class="prop-last-updated" id="prop-last-updated">
      Loading current solar data...
    </p>
    <p class="prop-last-updated grayline-hint" id="grayline-hint">
      Calculating grayline hint...
    </p>
  </div>

  <div class="prop-grid smart-bands" id="smart-bands">

    <div class="prop-card band-card" data-band="10m">
      <div class="band-card-header">
        <h3>10m</h3>
        <span class="band-badge" id="badge-10m">Loading</span>
      </div>
      <p class="prop-note" id="note-10m">Evaluating current conditions...</p>
    </div>

    <div class="prop-card band-card" data-band="12m">
      <div class="band-card-header">
        <h3>12m</h3>
        <span class="band-badge" id="badge-12m">Loading</span>
      </div>
      <p class="prop-note" id="note-12m">Evaluating current conditions...</p>
    </div>

    <div class="prop-card band-card" data-band="15m">
      <div class="band-card-header">
        <h3>15m</h3>
        <span class="band-badge" id="badge-15m">Loading</span>
      </div>
      <p class="prop-note" id="note-15m">Evaluating current conditions...</p>
    </div>

    <div class="prop-card band-card" data-band="17m">
      <div class="band-card-header">
        <h3>17m</h3>
        <span class="band-badge" id="badge-17m">Loading</span>
      </div>
      <p class="prop-note" id="note-17m">Evaluating current conditions...</p>
    </div>

    <div class="prop-card band-card" data-band="20m">
      <div class="band-card-header">
        <h3>20m</h3>
        <span class="band-badge" id="badge-20m">Loading</span>
      </div>
      <p class="prop-note" id="note-20m">Evaluating current conditions...</p>
    </div>

    <div class="prop-card band-card" data-band="30m">
      <div class="band-card-header">
        <h3>30m</h3>
        <span class="band-badge" id="badge-30m">Loading</span>
      </div>
      <p class="prop-note" id="note-30m">Evaluating current conditions...</p>
    </div>

    <div class="prop-card band-card" data-band="40m">
      <div class="band-card-header">
        <h3>40m</h3>
        <span class="band-badge" id="badge-40m">Loading</span>
      </div>
      <p class="prop-note" id="note-40m">Evaluating current conditions...</p>
    </div>

    <div class="prop-card band-card" data-band="80m">
      <div class="band-card-header">
        <h3>80m</h3>
        <span class="band-badge" id="badge-80m">Loading</span>
      </div>
      <p class="prop-note" id="note-80m">Evaluating current conditions...</p>
    </div>

  </div>
</section>

<script src="{{ '/assets/woof-radio-conditions.js?v=1' | relative_url }}"></script>
<script src="{{ '/assets/propagation.js?v=2' | relative_url }}"></script>

<section class="station-card">
<h3>Popular HF Frequencies</h3>
<div style="overflow-x:auto;">
<table style="width:100%;border-collapse:collapse;font-size:0.9rem;">
<thead><tr>
<th style="padding:10px;text-align:left;border-bottom:1px solid #30363d;color:#58a6ff;">Band</th>
<th style="padding:10px;text-align:left;border-bottom:1px solid #30363d;color:#58a6ff;">Frequency (MHz)</th>
<th style="padding:10px;text-align:left;border-bottom:1px solid #30363d;color:#58a6ff;">Mode</th>
<th style="padding:10px;text-align:left;border-bottom:1px solid #30363d;color:#58a6ff;">Common use</th>
</tr></thead><tbody>
<tr>
<td style="padding:10px;border-bottom:1px solid #30363d;">160m</td>
<td style="padding:10px;border-bottom:1px solid #30363d;">1.900</td>
<td style="padding:10px;border-bottom:1px solid #30363d;">LSB</td>
<td style="padding:10px;border-bottom:1px solid #30363d;">Example nighttime voice activity</td>
</tr>
<tr>
<td style="padding:10px;border-bottom:1px solid #30363d;">80m</td>
<td style="padding:10px;border-bottom:1px solid #30363d;">3.885</td>
<td style="padding:10px;border-bottom:1px solid #30363d;">AM</td>
<td style="padding:10px;border-bottom:1px solid #30363d;">AM activity window</td>
</tr>
<tr>
<td style="padding:10px;border-bottom:1px solid #30363d;">80m</td>
<td style="padding:10px;border-bottom:1px solid #30363d;">3.985</td>
<td style="padding:10px;border-bottom:1px solid #30363d;">LSB</td>
<td style="padding:10px;border-bottom:1px solid #30363d;">Net and emergency-related activity</td>
</tr>
<tr>
<td style="padding:10px;border-bottom:1px solid #30363d;">40m</td>
<td style="padding:10px;border-bottom:1px solid #30363d;">7.175</td>
<td style="padding:10px;border-bottom:1px solid #30363d;">LSB</td>
<td style="padding:10px;border-bottom:1px solid #30363d;">General-class lower phone boundary; tune above edge</td>
</tr>
<tr>
<td style="padding:10px;border-bottom:1px solid #30363d;">40m</td>
<td style="padding:10px;border-bottom:1px solid #30363d;">7.240</td>
<td style="padding:10px;border-bottom:1px solid #30363d;">LSB</td>
<td style="padding:10px;border-bottom:1px solid #30363d;">Regional and net activity</td>
</tr>
<tr>
<td style="padding:10px;border-bottom:1px solid #30363d;">40m</td>
<td style="padding:10px;border-bottom:1px solid #30363d;">7.268</td>
<td style="padding:10px;border-bottom:1px solid #30363d;">LSB</td>
<td style="padding:10px;border-bottom:1px solid #30363d;">Hurricane Watch Net when activated</td>
</tr>
<tr>
<td style="padding:10px;border-bottom:1px solid #30363d;">20m</td>
<td style="padding:10px;border-bottom:1px solid #30363d;">14.200</td>
<td style="padding:10px;border-bottom:1px solid #30363d;">USB</td>
<td style="padding:10px;border-bottom:1px solid #30363d;">Advanced and Amateur Extra voice privileges</td>
</tr>
<tr>
<td style="padding:10px;border-bottom:1px solid #30363d;">20m</td>
<td style="padding:10px;border-bottom:1px solid #30363d;">14.230</td>
<td style="padding:10px;border-bottom:1px solid #30363d;">USB/SSTV</td>
<td style="padding:10px;border-bottom:1px solid #30363d;">SSTV calling activity</td>
</tr>
<tr>
<td style="padding:10px;border-bottom:1px solid #30363d;">20m</td>
<td style="padding:10px;border-bottom:1px solid #30363d;">14.286</td>
<td style="padding:10px;border-bottom:1px solid #30363d;">AM</td>
<td style="padding:10px;border-bottom:1px solid #30363d;">AM calling activity</td>
</tr>
<tr>
<td style="padding:10px;border-bottom:1px solid #30363d;">20m</td>
<td style="padding:10px;border-bottom:1px solid #30363d;">14.300</td>
<td style="padding:10px;border-bottom:1px solid #30363d;">USB</td>
<td style="padding:10px;border-bottom:1px solid #30363d;">Maritime Mobile Service Net</td>
</tr>
<tr>
<td style="padding:10px;border-bottom:1px solid #30363d;">20m</td>
<td style="padding:10px;border-bottom:1px solid #30363d;">14.325</td>
<td style="padding:10px;border-bottom:1px solid #30363d;">USB</td>
<td style="padding:10px;border-bottom:1px solid #30363d;">Hurricane Watch Net when activated</td>
</tr>
<tr>
<td style="padding:10px;border-bottom:1px solid #30363d;">17m</td>
<td style="padding:10px;border-bottom:1px solid #30363d;">18.130</td>
<td style="padding:10px;border-bottom:1px solid #30363d;">USB</td>
<td style="padding:10px;border-bottom:1px solid #30363d;">SSB activity</td>
</tr>
<tr>
<td style="padding:10px;border-bottom:1px solid #30363d;">15m</td>
<td style="padding:10px;border-bottom:1px solid #30363d;">21.300</td>
<td style="padding:10px;border-bottom:1px solid #30363d;">USB</td>
<td style="padding:10px;border-bottom:1px solid #30363d;">SSB activity</td>
</tr>
<tr>
<td style="padding:10px;border-bottom:1px solid #30363d;">12m</td>
<td style="padding:10px;border-bottom:1px solid #30363d;">24.950</td>
<td style="padding:10px;border-bottom:1px solid #30363d;">USB</td>
<td style="padding:10px;border-bottom:1px solid #30363d;">SSB activity</td>
</tr>
<tr>
<td style="padding:10px;border-bottom:1px solid #30363d;">10m</td>
<td style="padding:10px;border-bottom:1px solid #30363d;">28.400</td>
<td style="padding:10px;border-bottom:1px solid #30363d;">USB</td>
<td style="padding:10px;border-bottom:1px solid #30363d;">SSB activity</td>
</tr>
<tr>
<td style="padding:10px;border-bottom:1px solid #30363d;">10m</td>
<td style="padding:10px;border-bottom:1px solid #30363d;">29.600</td>
<td style="padding:10px;border-bottom:1px solid #30363d;">FM</td>
<td style="padding:10px;border-bottom:1px solid #30363d;">National FM simplex calling</td>
</tr>
</tbody></table></div>
<p>These frequencies are listening and operating references, not exclusive channel assignments. Observe your FCC license privileges, operating mode restrictions and occupied bandwidth before transmitting.</p>
<p>For example, 14.200 MHz voice operation is outside General-class phone privileges. General-class 20-meter phone privileges begin at 14.225 MHz.</p>
</section>

<section class="station-card">
<h3>60-Meter Band — Updated US Allocation</h3>
<p>US amateur radio privileges on 60 meters changed on February 13, 2026. General, Advanced and Amateur Extra operators have access on a secondary basis, subject to special power and emission restrictions.</p>
<ul class="station-list">
  <li><strong>Continuous allocation:</strong> 5.3515–5.3665 MHz.</li>
  <li><strong>Maximum power on the continuous allocation:</strong> 9.15 watts ERP.</li>
  <li><strong>Maximum emission bandwidth:</strong> 2.8 kHz.</li>
  <li><strong>Retained channel centers:</strong> 5.332, 5.348, 5.373 and 5.405 MHz.</li>
  <li><strong>Retained channel maximum power:</strong> 100 watts ERP.</li>
</ul>
<p>For USB operation on the four retained channels, the corresponding carrier or dial frequencies are 5.3305, 5.3465, 5.3715 and 5.4035 MHz. On the continuous allocation, the entire occupied emission must remain within the authorized spectrum.</p>
<p>Amateur stations must protect primary users, account for antenna gain when calculating ERP and follow the current FCC Part 97 rules.</p>
<p style="color:#9ca3af;font-size:0.85rem;">Reference: FCC 25-60 and ARRL 60-meter operating guidance, reviewed January 2027.</p>
</section>

<div class="station-card">
  <h3>Popular Nets</h3>
  <ul class="station-list">
    <li>
      <span class="station-label">Maritime Mobile Service Net:</span>
      Operates on <strong>14.300 MHz USB</strong>, supporting maritime communications and emergency traffic. Other international emergency centers of activity are separate frequencies and are not alternate operating frequencies for this net.
    </li>
    <li>
      <span class="station-label">Hurricane Watch Net:</span>
      Uses <strong>14.325 MHz USB by day</strong> and <strong>7.268 MHz LSB by night</strong> when activated
      for tropical weather support.
    </li>
    <li>
      <span class="station-label">3905 Century Club:</span>
      A long-running awards and ragchew/net organization with activity across 20m, 40m, 75/80m, and 160m.
      Exact schedules vary, so the club’s published schedule is the best reference.
    </li>
    <li>
      <span class="station-label">General regional nets:</span>
      On 40m and 80m, many informal and regional nets gather in the lower and middle phone portions of the bands,
      especially in the evenings.
    </li>
  </ul>
</div>

<section class="station-card">
<h3>Shortwave Utility and Numbers-Station Monitoring</h3>
<p>Shortwave listeners may encounter a wide range of non-amateur signals. Numbers stations, recurring military communications and other utility services are distinct signal categories.</p>
<p>HFGCS emergency action message traffic is military utility communication, not a conventional numbers station.</p><div style="overflow-x:auto;">
<table style="width:100%;border-collapse:collapse;font-size:0.9rem;">
<thead><tr>
<th style="padding:10px;text-align:left;border-bottom:1px solid #30363d;color:#58a6ff;">Frequency (kHz)</th>
<th style="padding:10px;text-align:left;border-bottom:1px solid #30363d;color:#58a6ff;">Signal</th>
<th style="padding:10px;text-align:left;border-bottom:1px solid #30363d;color:#58a6ff;">Mode</th>
</tr></thead><tbody>
<tr>
<td style="padding:10px;border-bottom:1px solid #30363d;">4625</td>
<td style="padding:10px;border-bottom:1px solid #30363d;">UVB-76 / The Buzzer</td>
<td style="padding:10px;border-bottom:1px solid #30363d;">USB monitoring</td>
</tr>
<tr>
<td style="padding:10px;border-bottom:1px solid #30363d;">4724</td>
<td style="padding:10px;border-bottom:1px solid #30363d;">HFGCS utility traffic</td>
<td style="padding:10px;border-bottom:1px solid #30363d;">USB</td>
</tr>
<tr>
<td style="padding:10px;border-bottom:1px solid #30363d;">8992</td>
<td style="padding:10px;border-bottom:1px solid #30363d;">HFGCS utility traffic</td>
<td style="padding:10px;border-bottom:1px solid #30363d;">USB</td>
</tr>
<tr>
<td style="padding:10px;border-bottom:1px solid #30363d;">11175</td>
<td style="padding:10px;border-bottom:1px solid #30363d;">HFGCS utility traffic</td>
<td style="padding:10px;border-bottom:1px solid #30363d;">USB</td>
</tr>
<tr>
<td style="padding:10px;border-bottom:1px solid #30363d;">13200</td>
<td style="padding:10px;border-bottom:1px solid #30363d;">HFGCS utility traffic</td>
<td style="padding:10px;border-bottom:1px solid #30363d;">USB</td>
</tr>
<tr>
<td style="padding:10px;border-bottom:1px solid #30363d;">15016</td>
<td style="padding:10px;border-bottom:1px solid #30363d;">HFGCS utility traffic</td>
<td style="padding:10px;border-bottom:1px solid #30363d;">USB</td>
</tr>
</tbody></table></div><p>These are receive-only monitoring references. They are not amateur radio transmitting frequencies.</p>
</section>

<section class="station-card">
<h3>Popular Digital Mode Frequencies</h3>
<div style="overflow-x:auto;">
<table style="width:100%;border-collapse:collapse;font-size:0.9rem;">
<thead><tr>
<th style="padding:10px;text-align:left;border-bottom:1px solid #30363d;color:#58a6ff;">Band</th>
<th style="padding:10px;text-align:left;border-bottom:1px solid #30363d;color:#58a6ff;">FT8 (MHz)</th>
<th style="padding:10px;text-align:left;border-bottom:1px solid #30363d;color:#58a6ff;">FT4 (MHz)</th>
<th style="padding:10px;text-align:left;border-bottom:1px solid #30363d;color:#58a6ff;">JS8Call (MHz)</th>
<th style="padding:10px;text-align:left;border-bottom:1px solid #30363d;color:#58a6ff;">WSPR (MHz)</th>
</tr></thead><tbody>
<tr>
<td style="padding:10px;border-bottom:1px solid #30363d;">160m</td>
<td style="padding:10px;border-bottom:1px solid #30363d;">1.840</td>
<td style="padding:10px;border-bottom:1px solid #30363d;">—</td>
<td style="padding:10px;border-bottom:1px solid #30363d;">1.842</td>
<td style="padding:10px;border-bottom:1px solid #30363d;">1.8366</td>
</tr>
<tr>
<td style="padding:10px;border-bottom:1px solid #30363d;">80m</td>
<td style="padding:10px;border-bottom:1px solid #30363d;">3.573</td>
<td style="padding:10px;border-bottom:1px solid #30363d;">3.575</td>
<td style="padding:10px;border-bottom:1px solid #30363d;">3.578</td>
<td style="padding:10px;border-bottom:1px solid #30363d;">3.5686</td>
</tr>
<tr>
<td style="padding:10px;border-bottom:1px solid #30363d;">40m</td>
<td style="padding:10px;border-bottom:1px solid #30363d;">7.074</td>
<td style="padding:10px;border-bottom:1px solid #30363d;">7.0475</td>
<td style="padding:10px;border-bottom:1px solid #30363d;">7.078</td>
<td style="padding:10px;border-bottom:1px solid #30363d;">7.0386</td>
</tr>
<tr>
<td style="padding:10px;border-bottom:1px solid #30363d;">30m</td>
<td style="padding:10px;border-bottom:1px solid #30363d;">10.136</td>
<td style="padding:10px;border-bottom:1px solid #30363d;">10.140</td>
<td style="padding:10px;border-bottom:1px solid #30363d;">10.130</td>
<td style="padding:10px;border-bottom:1px solid #30363d;">10.1387</td>
</tr>
<tr>
<td style="padding:10px;border-bottom:1px solid #30363d;">20m</td>
<td style="padding:10px;border-bottom:1px solid #30363d;">14.074</td>
<td style="padding:10px;border-bottom:1px solid #30363d;">14.080</td>
<td style="padding:10px;border-bottom:1px solid #30363d;">14.078</td>
<td style="padding:10px;border-bottom:1px solid #30363d;">14.0956</td>
</tr>
<tr>
<td style="padding:10px;border-bottom:1px solid #30363d;">17m</td>
<td style="padding:10px;border-bottom:1px solid #30363d;">18.100</td>
<td style="padding:10px;border-bottom:1px solid #30363d;">18.104</td>
<td style="padding:10px;border-bottom:1px solid #30363d;">18.104</td>
<td style="padding:10px;border-bottom:1px solid #30363d;">18.1046</td>
</tr>
<tr>
<td style="padding:10px;border-bottom:1px solid #30363d;">15m</td>
<td style="padding:10px;border-bottom:1px solid #30363d;">21.074</td>
<td style="padding:10px;border-bottom:1px solid #30363d;">21.140</td>
<td style="padding:10px;border-bottom:1px solid #30363d;">21.078</td>
<td style="padding:10px;border-bottom:1px solid #30363d;">21.0946</td>
</tr>
<tr>
<td style="padding:10px;border-bottom:1px solid #30363d;">12m</td>
<td style="padding:10px;border-bottom:1px solid #30363d;">24.915</td>
<td style="padding:10px;border-bottom:1px solid #30363d;">24.919</td>
<td style="padding:10px;border-bottom:1px solid #30363d;">24.922</td>
<td style="padding:10px;border-bottom:1px solid #30363d;">24.9246</td>
</tr>
<tr>
<td style="padding:10px;border-bottom:1px solid #30363d;">10m</td>
<td style="padding:10px;border-bottom:1px solid #30363d;">28.074</td>
<td style="padding:10px;border-bottom:1px solid #30363d;">28.180</td>
<td style="padding:10px;border-bottom:1px solid #30363d;">28.078</td>
<td style="padding:10px;border-bottom:1px solid #30363d;">28.1246</td>
</tr>
<tr>
<td style="padding:10px;border-bottom:1px solid #30363d;">6m</td>
<td style="padding:10px;border-bottom:1px solid #30363d;">50.313</td>
<td style="padding:10px;border-bottom:1px solid #30363d;">50.318</td>
<td style="padding:10px;border-bottom:1px solid #30363d;">50.318</td>
<td style="padding:10px;border-bottom:1px solid #30363d;">50.293</td>
</tr>
</tbody></table></div>
<p>These are common software dial-frequency references. Settings and regional conventions may change. Some modes share activity segments, so listen first and avoid interfering with existing signals.</p>
<ul class="station-list">
  <li><strong>FT8:</strong> Structured weak-signal contacts using synchronized transmission periods.</li>
  <li><strong>FT4:</strong> Faster structured weak-signal contacts.</li>
  <li><strong>JS8Call:</strong> Keyboard messaging and weak-signal conversations.</li>
  <li><strong>WSPR:</strong> Propagation testing through low-power beacon reports.</li>
</ul>
<p>Use accurate computer time synchronization and suitable radio audio levels. Follow your license privileges, permitted modes, bandwidth limits and current band plans. For 30 meters, do not transmit voice.</p>
</section>

<div class="station-card">
  <h3>Operating Notes</h3>
  <ul class="station-list">
    <li><span class="station-label">20m:</span> Often the best all-around daytime voice and DX band.</li>
    <li><span class="station-label">40m:</span> Excellent for regional coverage and evening/night operation.</li>
    <li><span class="station-label">80m:</span> Strong local and regional nighttime band.</li>
    <li><span class="station-label">15m / 10m:</span> Highly dependent on solar conditions, but can be excellent when open.</li>
    <li><span class="station-label">Digital activity:</span> FT8 and WSPR are often the easiest way to confirm whether a band is truly open.</li>
    <li><span class="station-label">Best practice:</span> Treat these frequencies as starting points, then tune around them to find real activity.</li>
  </ul>
</div>

<section class="station-card">
<h3>CW — Continuous Wave</h3>
<div style="overflow-x:auto;">
<table style="width:100%;border-collapse:collapse;font-size:0.9rem;">
<thead><tr>
<th style="padding:10px;text-align:left;border-bottom:1px solid #30363d;color:#58a6ff;">Band</th>
<th style="padding:10px;text-align:left;border-bottom:1px solid #30363d;color:#58a6ff;">Example CW activity (MHz)</th>
</tr></thead><tbody>
<tr>
<td style="padding:10px;border-bottom:1px solid #30363d;">160m</td>
<td style="padding:10px;border-bottom:1px solid #30363d;">1.820</td>
</tr>
<tr>
<td style="padding:10px;border-bottom:1px solid #30363d;">80m</td>
<td style="padding:10px;border-bottom:1px solid #30363d;">3.550</td>
</tr>
<tr>
<td style="padding:10px;border-bottom:1px solid #30363d;">40m</td>
<td style="padding:10px;border-bottom:1px solid #30363d;">7.030</td>
</tr>
<tr>
<td style="padding:10px;border-bottom:1px solid #30363d;">30m</td>
<td style="padding:10px;border-bottom:1px solid #30363d;">10.116</td>
</tr>
<tr>
<td style="padding:10px;border-bottom:1px solid #30363d;">20m</td>
<td style="padding:10px;border-bottom:1px solid #30363d;">14.050</td>
</tr>
<tr>
<td style="padding:10px;border-bottom:1px solid #30363d;">17m</td>
<td style="padding:10px;border-bottom:1px solid #30363d;">18.086</td>
</tr>
<tr>
<td style="padding:10px;border-bottom:1px solid #30363d;">15m</td>
<td style="padding:10px;border-bottom:1px solid #30363d;">21.050</td>
</tr>
<tr>
<td style="padding:10px;border-bottom:1px solid #30363d;">12m</td>
<td style="padding:10px;border-bottom:1px solid #30363d;">24.906</td>
</tr>
<tr>
<td style="padding:10px;border-bottom:1px solid #30363d;">10m</td>
<td style="padding:10px;border-bottom:1px solid #30363d;">28.050</td>
</tr>
</tbody></table></div><p>CW provides narrow-bandwidth communications and is especially effective under weak-signal conditions. These are examples of activity areas, not exclusive calling channels. Check class-specific privileges before transmitting.</p>
</section>
<section class="station-card">
  <h3>Understanding HF Propagation</h3>
  <ul class="station-list">
    <li><strong>DX:</strong> Long-distance communication supported by ionospheric propagation.</li>
    <li><strong>NVIS:</strong> Near-vertical-incidence skywave operation for regional coverage, often on lower HF bands.</li>
    <li><strong>Grayline:</strong> Propagation opportunities near the transition between daylight and darkness.</li>
    <li><strong>Solar flux (SFI):</strong> An indicator of solar activity that can influence ionospheric ionization and upper-HF support.</li>
    <li><strong>Sunspot number:</strong> Another indicator of solar-cycle activity.</li>
    <li><strong>Kp:</strong> Planetary geomagnetic disturbance indicator; elevated values can degrade some HF paths.</li>
    <li><strong>NOAA R scale:</strong> Solar-flare-related radio blackout severity, particularly relevant to the sunlit hemisphere.</li>
  </ul>
  <p>The propagation dashboard provides heuristic estimates, not confirmed band openings. Antennas, noise, distance, season, local time and the destination's daylight conditions all matter.</p>
</section>

<section class="station-card">
  <h3>Parks on the Air and Summits on the Air</h3>
  <p>POTA and SOTA encourage portable amateur radio operation from designated parks and qualifying summits.</p>
  <p>Operators commonly use SSB, CW and digital modes to make contacts using portable radios, batteries and temporary antennas.</p>
  <p>Follow the applicable program rules, land access requirements, license privileges and good operating practices.</p>
</section>

<!-- WOOF_PHASE2_CONTENT -->

<section class="station-card">
  <h3>Related Pages</h3>
  <ul class="station-list">
    <li><a href="/weather/">Weather and Propagation</a></li>
    <li><a href="/sdr/">SDR and Live Listening</a></li>
    <li><a href="/station-information/">Station Information</a></li>
  </ul>
</section>
