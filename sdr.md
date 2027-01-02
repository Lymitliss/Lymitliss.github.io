---
layout: default
title: SDR
permalink: /sdr/
---

## OpenWebRX SDR Stream

<div class="station-card">
  <h3>Listen Live</h3>
  <p>
    My OpenWebRX SDR stream is available here:
  </p>
  <p>
    <a href="https://rx.wo0f.com/" target="_blank" rel="noopener" class="accent-link">
      Open Live SDR ↗
    </a>
  </p>
  <p>
    This receiver is based in Shoreline, Washington and is intended for general listening, experimentation, and regional RF monitoring.
  </p>
</div>

<div class="station-card">
  <h3>What You Can Listen For</h3>
  <ul class="station-list">
    <li><span class="station-label">HF:</span> Amateur radio voice, FT8, WSPR, and band activity across the configured HF profiles.</li>
    <li><span class="station-label">VHF / UHF:</span> Local simplex, repeaters, NOAA weather radio, marine channels, and regional utility activity depending on the selected profile.</li>
    <li><span class="station-label">Airband:</span> Sea-Tac area aviation frequencies including ATIS, tower, ground, and approach.</li>
    <li><span class="station-label">Mesh / ISM:</span> Meshtastic and Meshcore activity can be seen as bursts in the 900 MHz ISM range.</li>
  </ul>
</div>

<div class="station-card">
  <h3>Quick Tips</h3>
  <ul class="station-list">
    <li><span class="station-label">Bookmarks:</span> Use the bookmarks dropdown to jump to common HF, VHF, UHF, marine, NOAA, airband, and mesh frequencies.</li>
    <li><span class="station-label">Profiles:</span> Switch receiver profiles to move between HF, airband, 2m, 70cm, and 900 MHz mesh coverage.</li>
    <li><span class="station-label">Modes:</span> AM is used for airband, USB/LSB for HF voice and digital areas, and NFM for most VHF/UHF channels.</li>
    <li><span class="station-label">Waterfall:</span> Mesh activity will appear as short bursts or chirps rather than decodable audio in OpenWebRX.</li>
  </ul>
</div>

<div class="station-card">
  <h3>Feedback</h3>
  <p>
    If you check out the stream, let me know how it’s working and what you’re able to hear from your location.
  </p>
</div>

<section class="station-card">
  <h3>WOØF Receiving Equipment</h3>

  <ul class="station-list">
    <li><strong>Receiver:</strong> SDRplay RSP1B.</li>
    <li><strong>Hardware tuning range:</strong> Approximately 1 kHz–2 GHz.</li>
    <li><strong>Maximum visible bandwidth supported by hardware:</strong> Up to 10 MHz.</li>
    <li><strong>ADC:</strong> 14-bit architecture with operating resolution dependent on configuration.</li>
    <li><strong>Antenna:</strong> Diamond D3000N Super Discone.</li>
    <li><strong>Software:</strong> OpenWebRX on the WOØF M6 Linux server.</li>
  </ul>

  <p>The public receiver provides selected profiles. The hardware's full tuning range and maximum bandwidth are not necessarily available in every profile.</p>
</section>

<section class="station-card">
  <h3>Using OpenWebRX</h3>

  <ol>
    <li>Open the live receiver.</li>
    <li>Choose a receiver profile for the desired frequency range.</li>
    <li>Select a bookmarked frequency or tune manually.</li>
    <li>Choose a demodulation mode appropriate to the signal.</li>
    <li>Adjust the receive filter and squelch as necessary.</li>
  </ol>

  <p>The spectrum display shows signal strength across the selected bandwidth. The waterfall displays how signals change over time, with stronger signals generally appearing brighter.</p>

  <p>Receiver profiles may share a physical tuner. Available profile changes and controls depend on receiver configuration and other connected users.</p>
</section>

<section class="station-card">
  <h3>Receiving Modes</h3>

  <ul class="station-list">
    <li><strong>AM:</strong> Aviation and conventional AM broadcasts.</li>
    <li><strong>USB:</strong> Upper sideband amateur voice and digital modes.</li>
    <li><strong>LSB:</strong> Common lower-HF amateur voice operation.</li>
    <li><strong>FM / NFM:</strong> VHF/UHF voice, repeaters and utility signals, using suitable receive bandwidth.</li>
    <li><strong>CW:</strong> Morse code signals.</li>
    <li><strong>Digital decoders:</strong> Supported modes are available according to receiver configuration.</li>
  </ul>

  <p>LoRa transmissions appear as characteristic short chirps or bursts and are not generally decoded as ordinary voice audio.</p>

  <p>The WOØF public SDR is a receive-only service. It cannot transmit radio signals.</p>
</section>

<!-- WOOF_PHASE2_CONTENT -->

<section class="station-card">
  <h3>Related Pages</h3>
  <ul class="station-list">
    <li><a href="/hf-radio/">HF Radio</a></li>
    <li><a href="/vhf-uhf-radio/">VHF/UHF Radio</a></li>
    <li><a href="/weather/">Weather and Propagation</a></li>
    <li><a href="/station-information/">Station Information</a></li>
  </ul>
</section>
