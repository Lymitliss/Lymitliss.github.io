---
layout: default
title: Station Information
permalink: /station-information/
---

## Station Information

<section class="station-card">
  <h3>Station Overview</h3>
  <p>The WOØF station is located in Shoreline, Washington, serving the Seattle metropolitan area and surrounding Puget Sound region.</p>
  <ul class="station-list">
    <li><strong>Grid square:</strong> CN87ur</li>
    <li><strong>Activities:</strong> Amateur radio, GMRS, LoRa mesh, amateur IP networking, SDR and RF monitoring.</li>
    <li><strong>Operating modes:</strong> FM, AM, SSB, CW, digital voice and digital data.</li>
  </ul>
</section>

<section class="station-card">
  <h3>Primary Transceiver — Yaesu FT-991A</h3>
  <p>The FT-991A is an all-mode amateur radio transceiver covering HF, 6 meters, 2 meters and 70 centimeters.</p>
  <ul class="station-list">
    <li>HF and 6 meters: up to 100 watts.</li>
    <li>2 meters and 70 centimeters: up to 50 watts.</li>
    <li>SSB, AM, FM, CW and C4FM System Fusion.</li>
    <li>Integrated spectrum display and USB computer interface.</li>
    <li>Supports computer-assisted digital operation and radio control.</li>
  </ul>
  <p>Actual operating power depends on mode, antenna, license privileges and applicable band restrictions.</p>
</section>

<section class="station-card">
  <h3>Transmitting Antennas</h3>

  <h4>Comet GP-9</h4>
  <p>Dual-band outdoor vertical for 2-meter and 70-centimeter communications, including simplex and local repeaters.</p>

  <h4>Comet CHA-250HD</h4>
  <p>Broadband vertical covering approximately 3.5–57 MHz for transmitting, with receive coverage extending beyond that range. Its broadband matching design provides flexibility where a full-size resonant antenna is impractical.</p>

  <h4>EAntenna Moxon Yagi</h4>
  <p>Directional antenna used for HF experimentation. A Moxon design provides directional gain and front-to-back rejection in a compact arrangement.</p>
</section>

<section class="station-card">
  <h3>Software-Defined Radio</h3>
  <ul class="station-list">
    <li><strong>Receiver:</strong> SDRplay RSP1B.</li>
    <li><strong>Antenna:</strong> Diamond D3000N Super Discone.</li>
    <li><strong>Software:</strong> OpenWebRX.</li>
    <li><strong>Host:</strong> Centralized Ubuntu Linux server.</li>
  </ul>
  <p>The discone provides broadband reception for VHF, UHF, aviation, weather, utility and other regional signals. The public receiver is configured for selected frequency profiles.</p>
  <div class="woof-related-links">
    <a href="/sdr/">SDR Information</a>
    <a href="https://rx.wo0f.com/">Live SDR</a>
  </div>
</section>

<section class="station-card">
  <h3>MeshCore and LoRa Infrastructure</h3>
  <p>The station operates distributed MeshCore repeaters and observer infrastructure, together with a centralized packet collection, decoding and analysis platform.</p>
  <ul class="station-list">
    <li>Ridgecrest, Greenwood, Lynnwood and Bremerton observer locations.</li>
    <li>Additional community-contributed MQTT observers.</li>
    <li>Packet decoding, duplicate reception grouping and RF path analysis.</li>
    <li>Historical channel activity, FCC callsign analysis and geographic mapping.</li>
  </ul>
  <div class="woof-related-links">
    <a href="/mesh-radio/">Mesh Radio</a>
    <a href="https://analyzer.wo0f.com/">MeshCore Analyzer</a>
    <a href="https://live.wo0f.com/">MeshCore Map</a>
    <a href="https://analyzer.wo0f.com/intelligence">Mesh Intelligence</a>
  </div>
</section>

<section class="station-card">
  <h3>Amateur Radio IP Networking</h3>
  <ul class="station-list">
    <li><strong>AREDN:</strong> 900 MHz HaLow and 2.4 GHz equipment, including device-to-device networking and an authorized mesh tunnel.</li>
    <li><strong>900 MHz node:</strong> H7608 HaLow platform.</li>
    <li><strong>2.4 GHz node:</strong> TP-Link CPE210.</li>
    <li><strong>HamWAN:</strong> High-speed amateur radio IP networking and the regional Puget Sound Data Ring.</li>
  </ul>
  <p>AREDN and HamWAN provide IP network connectivity and are distinct from low-bandwidth LoRa text messaging networks.</p>
  <div class="woof-related-links">
    <a href="/mesh-radio/#aredn">AREDN</a>
    <a href="/mesh-radio/#hamwan">HamWAN</a>
  </div>
</section>

<section class="station-card">
  <h3>Aircraft and Remote ID Reception</h3>
  <ul class="station-list">
    <li><strong>1090 MHz:</strong> Dedicated RTL-SDR V4 receiver and external antenna.</li>
    <li><strong>978 MHz:</strong> Dedicated Nooelec SDR receiver for UAT aircraft signals.</li>
    <li><strong>Remote ID:</strong> Dedicated Bluetooth and Wi-Fi receiving equipment.</li>
    <li><strong>Software:</strong> readsb, dump978, tar1090 and DroneAware.</li>
  </ul>
  <div class="woof-related-links">
    <a href="/adsb/">ADS-B</a>
    <a href="/drone-tracking/">Drone Tracking Information</a>
    <a href="https://drone.wo0f.com/">Live Drone Tracker</a>
  </div>
</section>

<section class="station-card">
  <h3>Station Computing Infrastructure</h3>
  <p>The WOØF M6 server runs Ubuntu Linux and provides centralized hosting for the radio monitoring systems, MQTT services, data processing, historical storage and public dashboards.</p>
  <p>Distributed Raspberry Pi observer stations contribute radio receptions over network connections. Data collection continues independently of whether visitors are viewing the website.</p>
</section>

<p style="color:#9ca3af;font-size:0.85rem;">Station information reviewed January 2027.</p>
