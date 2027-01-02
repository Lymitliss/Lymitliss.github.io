---
layout: default
title: Drone Remote ID Monitoring
permalink: /drone-tracking/
---

## Drone Remote ID Monitoring

<section class="station-card">
  <h3>Live Drone Tracker</h3>

  <p>The WOØF Drone Tracker monitors compatible Remote ID broadcasts from aircraft within reception range of the local receiving station.</p>

  <div class="woof-related-links">
    <a href="https://drone.wo0f.com/">Open Live Drone Tracker</a>
  </div>
</section>

<section class="station-card">
  <h3>What Is Remote ID?</h3>

  <p>Remote ID provides identification and location information from compatible drones through radio broadcasts.</p>

  <p>Standard Remote ID aircraft can broadcast identification, aircraft location, velocity and control-station information. Separate broadcast modules provide identification, aircraft information and takeoff-location information.</p>

  <p>These transmissions use compatible wireless technologies, including Wi-Fi and Bluetooth. Remote ID is different from normal aircraft ADS-B transmissions.</p>
</section>

<section class="station-card">
  <h3>WOØF Receiving Infrastructure</h3>

  <ul class="station-list">
    <li>Dedicated Bluetooth Low Energy receiving hardware.</li>
    <li>Dedicated Wi-Fi monitoring hardware.</li>
    <li>DroneAware reception and processing software.</li>
    <li>Centralized M6 server with visualization and historical records.</li>
  </ul>

  <p>The public interface shows received aircraft records, reception information, available flight tracks and historical sessions. The public history display currently retains records for up to 90 days.</p>
</section>

<section class="station-card">
  <h3>Understanding the Data</h3>

  <ul class="station-list">
    <li><strong>Live record:</strong> A recently received aircraft transmission.</li>
    <li><strong>Historical record:</strong> A previously recorded observation session.</li>
    <li><strong>Height above takeoff:</strong> Height relative to a reported takeoff reference.</li>
    <li><strong>Geodetic altitude:</strong> Altitude relative to the geodetic reference system, not necessarily height above the local terrain.</li>
    <li><strong>Aircraft identification:</strong> May reflect an advertised identifier or a manufacturer/model association with varying confidence.</li>
    <li><strong>Signal strength:</strong> Indicates the received signal level, not an exact distance measurement.</li>
  </ul>
</section>

<section class="station-card">
  <h3>Reception Limitations</h3>

  <p>Remote ID coverage depends on transmitter compatibility, radio propagation, receiver placement, antenna performance and local interference.</p>

  <p>The absence of a detection does not establish that no drone is present. A received transmission does not independently establish aircraft ownership, flight legality, operating authorization or airspace compliance.</p>

  <p>The tracker is intended for informational and radio experimentation purposes, not aircraft navigation, enforcement or safety-critical decision-making.</p>
</section>

<section class="station-card">
  <h3>Related Pages</h3>

  <ul class="station-list">
    <li><a href="/adsb/">ADS-B Aircraft Tracking</a></li>
    <li><a href="/station-information/">Station Information</a></li>
    <li><a href="/projects/">Projects</a></li>
  </ul>
</section>
