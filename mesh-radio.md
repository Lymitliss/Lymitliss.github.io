---
layout: default
title: Mesh Radio
permalink: /mesh-radio/
---

## Mesh Radio

<nav class="woof-related-links" aria-label="MeshCore tools">
  <a href="https://analyzer.wo0f.com/">MeshCore Analyzer</a>
  <a href="https://live.wo0f.com/">MeshCore Map</a>
  <a href="https://analyzer.wo0f.com/intelligence">Mesh Intelligence</a>
</nav>

<div class="station-card">
  <h3 class="mesh-title">Overview</h3>
  <p>
    Mesh radio is one of the most interesting parts of the station right now. Both
    <strong>Meshtastic</strong> and <strong>MeshCore</strong> use LoRa hardware to build off-grid,
    multi-hop text communication networks, but they differ in philosophy, defaults, and how
    people typically use them.
  </p>
  <p>
    In the Puget Sound area, both protocols are active and worth experimenting with. Meshtastic
    has a broad hardware and software ecosystem, while MeshCore emphasizes directed messaging,
    dedicated repeaters, and routing-focused deployments. Although many of the same radios
    support either firmware, the two protocols are not directly interoperable.
  </p>
</div>

<div class="station-card">
  <h3 class="mesh-title">Quick Comparison</h3>
  <div style="overflow-x: auto;">
    <table style="width: 100%; border-collapse: collapse; font-size: 0.95rem;">
      <thead>
        <tr>
          <th style="text-align: left; padding: 10px; border-bottom: 1px solid #1f2933; color: #58a6ff;">Category</th>
          <th style="text-align: left; padding: 10px; border-bottom: 1px solid #1f2933; color: #58a6ff;">Meshtastic</th>
          <th style="text-align: left; padding: 10px; border-bottom: 1px solid #1f2933; color: #58a6ff;">MeshCore</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td style="padding: 10px; border-bottom: 1px solid #1f2933;"><strong>General focus</strong></td>
          <td style="padding: 10px; border-bottom: 1px solid #1f2933;">Broad public mesh ecosystem, easy onboarding, mapping, telemetry, and flexible channels.</td>
          <td style="padding: 10px; border-bottom: 1px solid #1f2933;">Secure off-grid messaging, signed adverts, selective forwarding, and repeater-oriented experimentation.</td>
        </tr>
        <tr>
          <td style="padding: 10px; border-bottom: 1px solid #1f2933;"><strong>Puget Sound mesh frequency</strong></td>
          <td style="padding: 10px; border-bottom: 1px solid #1f2933;">906.875 MHz (LongFast)</td>
          <td style="padding: 10px; border-bottom: 1px solid #1f2933;">910.525 MHz (MeshCore)</td>
        </tr>
        <tr>
          <td style="padding: 10px; border-bottom: 1px solid #1f2933;"><strong>Ease of entry</strong></td>
          <td style="padding: 10px; border-bottom: 1px solid #1f2933;">Usually easier for beginners because of strong app and hardware support.</td>
          <td style="padding: 10px; border-bottom: 1px solid #1f2933;">A little more specialized, but very attractive if you want the MeshCore feature set and community.</td>
        </tr>
        <tr>
          <td style="padding: 10px; border-bottom: 1px solid #1f2933;"><strong>Hardware ecosystem</strong></td>
          <td style="padding: 10px; border-bottom: 1px solid #1f2933;">Very broad: RAK, Heltec, LilyGO, and more.</td>
          <td style="padding: 10px; border-bottom: 1px solid #1f2933;">Growing support across several strong boards and dedicated node platforms.</td>
        </tr>
        <tr>
          <td style="padding: 10px; border-bottom: 1px solid #1f2933;"><strong>Typical use</strong></td>
          <td style="padding: 10px; border-bottom: 1px solid #1f2933;">Public community mesh, sensors, travel nodes, portable use, and broad experimentation.</td>
          <td style="padding: 10px; border-bottom: 1px solid #1f2933;">Secure messaging, repeater builds, fixed installations, and routing-focused experimentation.</td>
        </tr>
        <tr>
          <td style="padding: 10px;"><strong>Best answer for many people</strong></td>
          <td style="padding: 10px;">Great starting point and still useful long-term.</td>
          <td style="padding: 10px;">Excellent second protocol to explore, and for some operators it may become the main one.</td>
        </tr>
      </tbody>
    </table>
  </div>
</div>

<div class="station-card">
  <h3 class="mesh-title">Meshtastic vs MeshCore</h3>
  <ul class="station-list">
    <li>
      <span class="station-label">Meshtastic:</span>
      Larger ecosystem, broad device support, mature phone apps, telemetry support, maps, channels,
      and optional MQTT/internet bridging. It is often the easier entry point for new users.
    </li>
    <li>
      <span class="station-label">MeshCore:</span>
      Off-grid direct and group messaging, signed node adverts, dedicated repeater and room-server roles,
      and companion apps across mobile, desktop, and web.
    </li>
    <li>
      <span class="station-label">Routing:</span>
      Meshtastic generally uses managed flooding with a configurable hop limit. MeshCore uses flooding
      to discover routes and can use learned or manually specified repeater paths for direct routing.
      MeshCore companions, repeaters, and room servers serve different roles.
    </li>
    <li>
      <span class="station-label">Best fit for Meshtastic:</span>
      General-purpose local mesh, quick onboarding, sensors, mapping, and large public community use.
    </li>
    <li>
      <span class="station-label">Best fit for MeshCore:</span>
      Focused off-grid communication, secure messaging, repeater-centric builds, and experimentation
      with a different routing model.
    </li>
    <li>
      <span class="station-label">Common ground:</span>
      Both run on 915 MHz-class LoRa hardware in the US, both benefit heavily from good antennas
      and placement, and both can be observed on a receiver as short bursts rather than normal voice audio.
    </li>
  </ul>
</div>

<div class="station-card">
  <h3 class="mesh-title">US and Puget Sound Radio Settings</h3>
  <ul class="station-list">
    <li>
      <span class="station-label">Meshtastic (Puget Sound LongFast):</span>
      Region <strong>US</strong>, modem preset <strong>LONG_FAST</strong>, frequency slot <strong>20</strong>,
      center frequency <strong>906.875 MHz</strong>, bandwidth <strong>250 kHz</strong>,
      spreading factor <strong>11</strong>, and coding rate <strong>4/5</strong>.
    </li>
    <li>
      <span class="station-label">Meshtastic firmware default:</span>
      Beginning with the 2.8 firmware series, selecting the US region on the radio itself during
      initial setup can select <strong>Long Turbo</strong> (908.750 MHz, slot 14) instead of
      LongFast. Existing configurations are not automatically switched. Match your local mesh's
      settings rather than assuming that the firmware default is the local standard.
    </li>
    <li>
      <span class="station-label">MeshCore (Puget Sound):</span>
      Frequency <strong>910.525 MHz</strong>, bandwidth <strong>62.5 kHz</strong>,
      spreading factor <strong>7</strong>, and coding rate <strong>4/5</strong> (shown as 5 in MeshCore).
      These are the common USA settings, formerly listed as USA/Canada (Recommended).
      Newer apps have separate USA and Canada presets with the same RF parameters.
      The <a class="accent-link" href="https://meshcore.ca/">Canada preset</a> defaults
      to 3-byte path hashes; check your local network's recommendation before changing yours.
    </li>
    <li>
      <span class="station-label">Important:</span>
      Mesh settings can vary by local group. Match the region, RF settings, and appropriate channel
      configuration for the network you want to join.
    </li>
  </ul>
  <p>
    Local configuration:
    <a class="accent-link" href="https://pugetmesh.org/meshtastic/config/">Puget Mesh Meshtastic settings</a>
    &middot;
    <a class="accent-link" href="https://pugetmesh.org/meshcore/">Puget Mesh MeshCore settings</a>.
    For changes to Meshtastic defaults, see
    <a class="accent-link" href="https://meshtastic.org/blog/finding-your-local-mesh/">Meshtastic's guide to finding your local mesh</a>.
  </p>
</div>

<div class="station-card">
  <h3 class="mesh-title">MeshCore: 1-, 2-, and 3-Byte Path Hashes</h3>
  <p>
    MeshCore identifies each repeater in a packet's routing path using a short prefix of
    its public key. Longer path hashes make it easier to distinguish repeaters whose shorter
    prefixes match, but add bytes to each hop and can increase airtime. The following are the documented
    maximum flood path lengths; actual routes may be shorter.
  </p>
  <ul class="station-list">
    <li>
      <span class="station-label">1 byte (2 hex digits):</span>
      256 possible prefixes, up to 64 hops. Choose this for the best compatibility with older
      repeaters, the smallest path overhead, or when very long routes are needed.
      Duplicate prefixes are more common in larger networks.
    </li>
    <li>
      <span class="station-label">2 bytes (4 hex digits):</span>
      65,536 possible prefixes, up to 32 hops. A good middle ground for updated meshes:
      fewer ambiguous repeater identities while retaining more hop capacity than 3-byte mode.
    </li>
    <li>
      <span class="station-label">3 bytes (6 hex digits):</span>
      16,777,216 possible prefixes, up to 21 hops. Useful in dense or interconnected meshes
      where distinguishing repeaters matters most and normal routes fit within that limit.
      This is especially helpful for route tracing, live maps, and network analysis.
    </li>
  </ul>
  <p>
    <strong>Compatibility:</strong> Repeaters must run MeshCore firmware 1.14 or newer to
    forward multibyte packets; older repeaters silently drop them. The sender selects the
    path hash size. A repeater's <code>path.hash.mode</code> setting (0, 1, or 2) controls
    its own adverts, not which supported packet sizes it forwards. Companions can select
    their message path hash size in the app settings. Check your local mesh before switching.
  </p>
  <p>
    Longer path hashes reduce identity ambiguity, not RF interference, and do not increase
    transmitter range or encryption strength. For more information, see the
    <a class="accent-link" href="https://docs.meshcore.io/faq/">MeshCore FAQ</a> and
    <a class="accent-link" href="https://docs.meshcore.io/cli_commands/">MeshCore CLI reference</a>.
  </p>
</div>

<div class="station-card">
  <h3 class="mesh-title">Popular Meshtastic Nodes</h3>
  <ul class="station-list">
    <li>
      <span class="station-label">RAK WisBlock / WisMesh:</span>
      Popular for low-power and solar-friendly builds, especially fixed or outdoor nodes.
    </li>
    <li>
      <span class="station-label">LILYGO T-Beam:</span>
      One of the classic Meshtastic choices, often used for GPS/mobile builds.
    </li>
    <li>
      <span class="station-label">LILYGO T-Echo:</span>
      Popular handheld-style node with integrated user interface appeal.
    </li>
    <li>
      <span class="station-label">Heltec WiFi LoRa 32 V3:</span>
      Common starter board with display, Wi-Fi, BLE, and broad community use.
    </li>
    <li>
      <span class="station-label">Heltec T114 / Mesh Node T114:</span>
      Attractive for low-power builds and compact node deployments.
    </li>
  </ul>
  <p>See the <a class="accent-link" href="https://meshtastic.org/docs/hardware/devices/">current Meshtastic supported hardware list</a>
    before buying or flashing a radio.</p>
</div>

<div class="station-card">
  <h3 class="mesh-title">Popular MeshCore Nodes</h3>
  <ul class="station-list">
    <li>
      <span class="station-label">Station G2:</span>
      A well-known MeshCore platform and a common choice for fixed and repeater-style deployments.
    </li>
    <li>
      <span class="station-label">RAK4631-based devices:</span>
      Supported in MeshCore and popular for compact, efficient LoRa builds.
    </li>
    <li>
      <span class="station-label">Heltec V3:</span>
      Supported and widely available, making it a common crossover board for experimentation.
    </li>
    <li>
      <span class="station-label">Heltec T114:</span>
      Supported and attractive where lower power draw matters.
    </li>
    <li>
      <span class="station-label">Seeed SenseCAP T1000-E:</span>
      A compact tracker-style device supported by MeshCore.
    </li>
  </ul>
  <p>For the latest board and firmware support, see the
    <a class="accent-link" href="https://flasher.meshcore.io/">MeshCore firmware flasher</a>.</p>
</div>

<div class="station-card">
  <h3 class="mesh-title">Popular Antennas</h3>
  <ul class="station-list">
    <li>
      <span class="station-label">Small stock / internal antennas:</span>
      Fine for handheld or bench testing, but usually the first weak point in range.
    </li>
    <li>
      <span class="station-label">RAK 2 dBi Sub-G antenna:</span>
      A common compact antenna option for WisBlock-style builds.
    </li>
    <li>
      <span class="station-label">RAK PIFA / PCB antennas:</span>
      Useful for compact enclosures and integrated node builds where space matters.
    </li>
    <li>
      <span class="station-label">Rokland 5.8 dBi 915 MHz outdoor omni:</span>
      A common fixed-node and rooftop option. Higher-gain omnidirectional antennas
      typically have a narrower vertical radiation pattern, so terrain and mounting height matter.
    </li>
    <li>
      <span class="station-label">RAK fiberglass outdoor LoRa antennas:</span>
      Another popular option for base stations and elevated installs.
    </li>
    <li>
      <span class="station-label">Directional 915 MHz Yagi-style antennas:</span>
      Better for specific point-to-point or ridge-to-ridge paths than for general neighborhood coverage.
    </li>
  </ul>
</div>

<div class="station-card">
  <h3 class="mesh-title">Popular Filters</h3>
  <ul class="station-list">
    <li>
      <span class="station-label">Broken Circuit Ranch 915 MHz filters:</span>
      Very popular in the mesh and 915 MHz LoRa community for helping reject out-of-band energy
      and cleaning up difficult RF environments.
    </li>
    <li>
      <span class="station-label">When filters help most:</span>
      High-noise locations, co-located RF gear, rooftop installs, nearby cellular/ISM clutter,
      or sensitive fixed nodes and repeaters.
    </li>
    <li>
      <span class="station-label">Real-world advice:</span>
      Antenna placement, a suitable antenna, and low-loss feedline are important.
      Choose a filter that passes your operating frequency; it can reduce out-of-band interference
      but cannot remove signals occupying the same channel and can introduce insertion loss.
    </li>
  </ul>
</div>

<section class="station-card" id="aredn">
  <h3 class="mesh-title">AREDN — Amateur Radio Emergency Data Network</h3>

  <p>AREDN is an amateur radio IP networking platform designed to provide regional data communications using radio links and compatible network hardware.</p>

  <p>Unlike MeshCore and Meshtastic, which primarily exchange small LoRa packets, AREDN supports conventional IP-based network applications and can carry substantially more data.</p>

  <ul class="station-list">
    <li><strong>Radio links:</strong> Compatible equipment operating on supported amateur radio bands.</li>
    <li><strong>Services:</strong> Messaging, file sharing, web applications, VoIP, telemetry and video, subject to available bandwidth.</li>
    <li><strong>Device-to-device:</strong> Multiple AREDN nodes can be interconnected locally over a wired network.</li>
    <li><strong>Tunnels:</strong> Authorized Internet tunnels can connect separated mesh networks when a direct RF path is unavailable.</li>
    <li><strong>Independent networking:</strong> AREDN can operate without general Internet access.</li>
  </ul>

  <h4>WOØF AREDN Equipment</h4>

  <ul class="station-list">
    <li>H7608 900 MHz HaLow node.</li>
    <li>TP-Link CPE210 2.4 GHz node.</li>
    <li>Local device-to-device networking between the two nodes.</li>
    <li>Connection to a regional AREDN network through an authorized tunnel.</li>
  </ul>

  <p>A tunnel connection is not the same as a direct RF connection. The station does not provide general Internet access to the AREDN network.</p>

  <h4>Choosing Between 900 MHz and 2.4 GHz</h4>

  <p>Lower-frequency 900 MHz links can be useful for difficult propagation paths, while 2.4 GHz commonly provides greater available bandwidth. Antenna gain, terrain, interference, supported channel width and line of sight all influence the practical result.</p>
</section>

<section class="station-card" id="hamwan">
  <h3 class="mesh-title">HamWAN — Puget Sound Data Ring</h3>

  <p>HamWAN is a high-speed, IP-based amateur radio networking organization. Its Puget Sound Data Ring provides microwave network connectivity across parts of Western Washington.</p>

  <p>The regional network uses elevated infrastructure sites, directional client antennas and microwave links around 5 GHz, including amateur allocations near 5.9 GHz. Its interconnected backbone uses routed network infrastructure rather than LoRa-style message flooding.</p>

  <h4>What HamWAN Supports</h4>

  <ul class="station-list">
    <li>Multi-megabit amateur radio data connections.</li>
    <li>Repeater linking and APRS infrastructure.</li>
    <li>Remote radio and station monitoring.</li>
    <li>Amateur radio web services, telemetry and video.</li>
    <li>Redundant telecommunications for authorized emergency communications applications.</li>
  </ul>

  <h4>Connecting to HamWAN</h4>

  <p>A typical client installation uses compatible microwave equipment and a directional antenna aimed toward an available HamWAN sector. Clear line of sight and adequate signal quality are important for reliable operation.</p>

  <p>HamWAN uses network-specific configuration standards, including compatible TDMA radio operation. It is not a conventional household Wi-Fi network, and ordinary home Internet usage is not automatically permitted over amateur radio frequencies.</p>

  <h4>AREDN vs HamWAN</h4>

  <div style="overflow-x:auto;">
    <table style="width:100%;border-collapse:collapse;">
      <thead>
        <tr>
          <th style="padding:10px;">Feature</th>
          <th style="padding:10px;">AREDN</th>
          <th style="padding:10px;">HamWAN</th>
        </tr>
      </thead>
      <tbody>
        <tr><td>Network design</td><td>Distributed amateur IP mesh</td><td>Managed, routed microwave infrastructure</td></tr>
        <tr><td>Radio systems</td><td>Multiple supported bands and platforms</td><td>Primarily 5 GHz microwave links in Puget Sound</td></tr>
        <tr><td>Typical connection</td><td>Local RF mesh, DtD or authorized tunnel</td><td>Directional client connection to a network sector</td></tr>
        <tr><td>Applications</td><td>Local and regional network services</td><td>High-speed regional amateur network access</td></tr>
        <tr><td>Internet connection</td><td>Not required for local mesh operation</td><td>Network includes Internet peering and routing</td></tr>
      </tbody>
    </table>
  </div>

  <p>Both systems complement LoRa messaging, but they are separate networking technologies. Connections and traffic must comply with the applicable amateur radio rules.</p>
</section>

<section class="station-card" id="woof-observers">
  <h3 class="mesh-title">WOØF MeshCore Observers and Infrastructure</h3>

  <p>The WOØF MeshCore monitoring platform combines distributed radio observers with centralized MQTT collection, packet decoding, storage, geographic mapping and historical analysis.</p>

  <ul class="station-list">
    <li>Ridgecrest, Greenwood, Lynnwood and Bremerton observer installations.</li>
    <li>Additional community observer contributions.</li>
    <li>RF reception metadata, including RSSI and SNR.</li>
    <li>Duplicate reception grouping so multiple observers hearing one packet do not automatically represent separate transmissions.</li>
    <li>Packet-path analysis, advertisements and public-channel decoding.</li>
    <li>Live mapping and longer-term Mesh Intelligence statistics.</li>
  </ul>

  <h4>Contributing MQTT Observer Data</h4>

  <p>Community operators can contribute compatible MeshCore observer data through the WOØF authenticated MQTT service. A contributing observer receives mesh traffic over RF and publishes supported packet information to the collection service.</p>

  <p>Access is arranged individually. Community connections use authenticated, encrypted MQTT transport. Contact WOØF to discuss compatibility, configuration and participation.</p>

  <p>Observer coverage determines which traffic is visible. The Analyzer is an observation platform, not a complete inventory of every transmission or physical node.</p>

  <div class="woof-related-links">
    <a href="https://analyzer.wo0f.com/">MeshCore Analyzer</a>
    <a href="https://live.wo0f.com/">MeshCore Map</a>
    <a href="https://analyzer.wo0f.com/intelligence">Mesh Intelligence</a>
    <a href="/contact/">Contact</a>
  </div>
</section>

<div class="station-card">
  <h3 class="mesh-title">MeshCore Hashtag Channels</h3>
  <p>
    The following directory lists 194 channel entries, including the built-in Public channel,
    in nine categories as configured for the
    <a href="https://analyzer.wo0f.com/channels" class="accent-link">WOØF MeshCore Analyzer</a>
    when this list was compiled. Channel inclusion does not indicate current activity;
    visit the Analyzer to see observed messages.
  </p>
  <p>
    Hashtag channel names are case-sensitive when deriving encryption keys. Use the exact
    capitalization shown below when adding a hashtag channel. The built-in Public channel
    is listed as #public here; select the existing Public channel rather than creating a new
    hashtag channel with that name.
  </p>
  <p>
    <strong>Privacy:</strong> Treat Public and named hashtag channels as public conversations:
    anyone who knows or guesses a hashtag can derive its key, and these messages can be
    displayed by public analyzers. For private communication, use direct messages or a
    private channel with a securely shared secret key. See the
    <a class="accent-link" href="https://docs.meshcore.io/companion_protocol/#channel-management">MeshCore channel documentation</a>.
    Mesh radio is not a substitute
    for emergency services or a guaranteed life-critical communications system.
  </p>

  <p><strong>British Columbia (6)</strong></p>
  <ul class="station-list">
    <li><span class="station-label">#bc</span></li>
    <li><span class="station-label">#salishmesh:</span> Salish Mesh community channel.</li>
    <li><span class="station-label">#southisland</span></li>
    <li><span class="station-label">#vancouver</span></li>
    <li><span class="station-label">#vanisle</span></li>
    <li><span class="station-label">#victoria</span></li>
  </ul>

  <p><strong>Puget Sound (29)</strong></p>
  <ul class="station-list">
    <li><span class="station-label">#beaconhill</span></li>
    <li><span class="station-label">#capitolhill:</span> Capitol Hill area discussion and local context.</li>
    <li><span class="station-label">#columbiacity</span></li>
    <li><span class="station-label">#eastside:</span> Useful for Eastside-area local context and regional coordination.</li>
    <li><span class="station-label">#everett:</span> Everett area discussion.</li>
    <li><span class="station-label">#granitefalls</span></li>
    <li><span class="station-label">#island</span></li>
    <li><span class="station-label">#issaquah</span></li>
    <li><span class="station-label">#kent</span></li>
    <li><span class="station-label">#kitsap:</span> Kitsap area discussion.</li>
    <li><span class="station-label">#lakestevens:</span> Lake Stevens area discussion.</li>
    <li><span class="station-label">#marysville</span></li>
    <li><span class="station-label">#mason</span></li>
    <li><span class="station-label">#mukilteo</span></li>
    <li><span class="station-label">#northbend</span></li>
    <li><span class="station-label">#northend:</span> Useful for north-end local context and regional coordination.</li>
    <li><span class="station-label">#olympia:</span> Useful for Olympia-area discussion and south Sound coordination.</li>
    <li><span class="station-label">#pierce:</span> Useful for Pierce County discussion and local coordination.</li>
    <li><span class="station-label">#queenanne</span></li>
    <li><span class="station-label">#ratcity</span></li>
    <li><span class="station-label">#ravenna:</span> Ravenna neighborhood discussion.</li>
    <li><span class="station-label">#seattle:</span> Useful for city and metro-area discussion.</li>
    <li><span class="station-label">#shoreline:</span> Shoreline area discussion.</li>
    <li><span class="station-label">#skagit</span></li>
    <li><span class="station-label">#snoco:</span> Useful for Snohomish County discussion and north-region coordination.</li>
    <li><span class="station-label">#snohomish:</span> Snohomish area discussion.</li>
    <li><span class="station-label">#tacoma:</span> Tacoma area discussion.</li>
    <li><span class="station-label">#vashon-maury:</span> Vashon and Maury Island discussion.</li>
    <li><span class="station-label">#westseattle:</span> West Seattle area discussion.</li>
  </ul>

  <p><strong>Washington (15)</strong></p>
  <ul class="station-list">
    <li><span class="station-label">#bham:</span> Bellingham area discussion.</li>
    <li><span class="station-label">#camas</span></li>
    <li><span class="station-label">#clallam</span></li>
    <li><span class="station-label">#cowlitz</span></li>
    <li><span class="station-label">#ellensburg:</span> Ellensburg area discussion.</li>
    <li><span class="station-label">#geg-pub</span></li>
    <li><span class="station-label">#geg-weather</span></li>
    <li><span class="station-label">#grantcounty</span></li>
    <li><span class="station-label">#inw</span></li>
    <li><span class="station-label">#jefferson</span></li>
    <li><span class="station-label">#lynden</span></li>
    <li><span class="station-label">#olypen</span></li>
    <li><span class="station-label">#sequim</span></li>
    <li><span class="station-label">#vancouverwa:</span> Vancouver, Washington area discussion.</li>
    <li><span class="station-label">#washington:</span> Washington statewide discussion.</li>
  </ul>

  <p><strong>Oregon (18)</strong></p>
  <ul class="station-list">
    <li><span class="station-label">#beaverton:</span> Beaverton area discussion.</li>
    <li><span class="station-label">#central-oregon</span></li>
    <li><span class="station-label">#corvallis</span></li>
    <li><span class="station-label">#eugene</span></li>
    <li><span class="station-label">#gresham:</span> Gresham area discussion.</li>
    <li><span class="station-label">#hillsboro:</span> Hillsboro area discussion.</li>
    <li><span class="station-label">#linn</span></li>
    <li><span class="station-label">#mckenzie</span></li>
    <li><span class="station-label">#oregon:</span> Oregon statewide discussion.</li>
    <li><span class="station-label">#pdx:</span> Portland metro area discussion.</li>
    <li><span class="station-label">#philomath</span></li>
    <li><span class="station-label">#portland:</span> Portland area discussion.</li>
    <li><span class="station-label">#roguevalley</span></li>
    <li><span class="station-label">#salem:</span> Salem area discussion.</li>
    <li><span class="station-label">#southern-oregon</span></li>
    <li><span class="station-label">#troutdale:</span> Troutdale area discussion.</li>
    <li><span class="station-label">#wvmesh</span></li>
    <li><span class="station-label">#yamco</span></li>
  </ul>

  <p><strong>Idaho (2)</strong></p>
  <ul class="station-list">
    <li><span class="station-label">#idahomesh</span></li>
    <li><span class="station-label">#thepalouse</span></li>
  </ul>

  <p><strong>Northern California (13)</strong></p>
  <ul class="station-list">
    <li><span class="station-label">#909public</span></li>
    <li><span class="station-label">#95033</span></li>
    <li><span class="station-label">#alameda</span></li>
    <li><span class="station-label">#eastbay</span></li>
    <li><span class="station-label">#marin</span></li>
    <li><span class="station-label">#novato</span></li>
    <li><span class="station-label">#sanleandro</span></li>
    <li><span class="station-label">#sf</span></li>
    <li><span class="station-label">#sfsacbridge</span></li>
    <li><span class="station-label">#sonoma</span></li>
    <li><span class="station-label">#sonoma-county</span></li>
    <li><span class="station-label">#south-bay-peninsula</span></li>
    <li><span class="station-label">#thegoodplace</span></li>
  </ul>

  <p><strong>Bots (22)</strong></p>
  <ul class="station-list">
    <li><span class="station-label">#bot:</span> Home to HowlBot, a very helpful bot that replies to a long list of specific commands.</li>
    <li><span class="station-label">#bot-bham</span></li>
    <li><span class="station-label">#bot-eug</span></li>
    <li><span class="station-label">#bot-islands</span></li>
    <li><span class="station-label">#bot-kelso</span></li>
    <li><span class="station-label">#bot-oly</span></li>
    <li><span class="station-label">#bot-palouse</span></li>
    <li><span class="station-label">#bot-pdx</span></li>
    <li><span class="station-label">#bot-sea</span></li>
    <li><span class="station-label">#bot-sle</span></li>
    <li><span class="station-label">#bot-tacoma</span></li>
    <li><span class="station-label">#bot-van</span></li>
    <li><span class="station-label">#geg-bot</span></li>
    <li><span class="station-label">#geg-ping</span></li>
    <li><span class="station-label">#geg-test</span></li>
    <li><span class="station-label">#healthcheck</span></li>
    <li><span class="station-label">#howlbot</span></li>
    <li><span class="station-label">#olybot</span></li>
    <li><span class="station-label">#sartest:</span> Search and rescue testing.</li>
    <li><span class="station-label">#sipesbot</span></li>
    <li><span class="station-label">#test:</span> Testing channel.</li>
    <li><span class="station-label">#testing:</span> Testing channel.</li>
  </ul>

  <p><strong>Sports (16)</strong></p>
  <ul class="station-list">
    <li><span class="station-label">#canucks</span></li>
    <li><span class="station-label">#ducks</span></li>
    <li><span class="station-label">#F1</span></li>
    <li><span class="station-label">#huskies:</span> Washington Huskies discussion.</li>
    <li><span class="station-label">#kraken:</span> Seattle Kraken discussion.</li>
    <li><span class="station-label">#mariners:</span> Seattle Mariners discussion.</li>
    <li><span class="station-label">#orcas</span></li>
    <li><span class="station-label">#reign</span></li>
    <li><span class="station-label">#rugby</span></li>
    <li><span class="station-label">#seahawks:</span> Seattle Seahawks discussion.</li>
    <li><span class="station-label">#sounders:</span> Seattle Sounders discussion.</li>
    <li><span class="station-label">#sports:</span> General sports discussion.</li>
    <li><span class="station-label">#storm</span></li>
    <li><span class="station-label">#timbers</span></li>
    <li><span class="station-label">#torrent:</span> Local Seattle team channel.</li>
    <li><span class="station-label">#whitecaps</span></li>
  </ul>

  <p><strong>General / Topics (73)</strong></p>
  <ul class="station-list">
    <li><span class="station-label">#abdl</span></li>
    <li><span class="station-label">#alert</span></li>
    <li><span class="station-label">#astrophotography</span></li>
    <li><span class="station-label">#atheist</span></li>
    <li><span class="station-label">#birding</span></li>
    <li><span class="station-label">#bitcoin</span></li>
    <li><span class="station-label">#boating</span></li>
    <li><span class="station-label">#books:</span> Book discussion and recommendations.</li>
    <li><span class="station-label">#camping</span></li>
    <li><span class="station-label">#cars:</span> Car and vehicle discussion.</li>
    <li><span class="station-label">#cats</span></li>
    <li><span class="station-label">#cert</span></li>
    <li><span class="station-label">#climbing</span></li>
    <li><span class="station-label">#coffee:</span> Coffee discussion.</li>
    <li><span class="station-label">#cruising</span></li>
    <li><span class="station-label">#dev:</span> Development, testing, and software-related MeshCore discussion.</li>
    <li><span class="station-label">#dma-space</span></li>
    <li><span class="station-label">#dogs</span></li>
    <li><span class="station-label">#drama</span></li>
    <li><span class="station-label">#drones</span></li>
    <li><span class="station-label">#earthquake</span></li>
    <li><span class="station-label">#edm</span></li>
    <li><span class="station-label">#emcomm:</span> Emergency communications and preparedness discussion.</li>
    <li><span class="station-label">#emergency:</span> Emergency-focused coordination and urgent situational traffic.</li>
    <li><span class="station-label">#emergency-cowlitz</span></li>
    <li><span class="station-label">#events:</span> Community events.</li>
    <li><span class="station-label">#fire</span></li>
    <li><span class="station-label">#food</span></li>
    <li><span class="station-label">#furry</span></li>
    <li><span class="station-label">#gaming</span></li>
    <li><span class="station-label">#gardening</span></li>
    <li><span class="station-label">#gmrs:</span> A natural crossover topic for local radio operators.</li>
    <li><span class="station-label">#gmrsradio:</span> GMRS radio discussion.</li>
    <li><span class="station-label">#guns</span></li>
    <li><span class="station-label">#ham:</span> Amateur radio discussion.</li>
    <li><span class="station-label">#hamradio:</span> Good for broader amateur-radio mesh conversation.</li>
    <li><span class="station-label">#hiking</span></li>
    <li><span class="station-label">#icewatch</span></li>
    <li><span class="station-label">#insomnia</span></li>
    <li><span class="station-label">#jokes:</span> Humor and jokes.</li>
    <li><span class="station-label">#law</span></li>
    <li><span class="station-label">#mesh:</span> General mesh networking discussion and coordination.</li>
    <li><span class="station-label">#meshcore</span></li>
    <li><span class="station-label">#meshcore-rs</span></li>
    <li><span class="station-label">#meshpotamia</span></li>
    <li><span class="station-label">#metalmusic</span></li>
    <li><span class="station-label">#motorcycles</span></li>
    <li><span class="station-label">#movies</span></li>
    <li><span class="station-label">#multibyte:</span> Multibyte path-hash discussion and testing.</li>
    <li><span class="station-label">#music:</span> Music discussion.</li>
    <li><span class="station-label">#naked</span></li>
    <li><span class="station-label">#news:</span> News discussion.</li>
    <li><span class="station-label">#offroad:</span> Off-road recreation discussion.</li>
    <li><span class="station-label">#pnw:</span> Pacific Northwest discussion.</li>
    <li><span class="station-label">#pnw-swapmeet:</span> Pacific Northwest swap meet discussion.</li>
    <li><span class="station-label">#pnwd</span></li>
    <li><span class="station-label">#pokemon</span></li>
    <li><span class="station-label">#politics</span></li>
    <li><span class="station-label">#power</span></li>
    <li><span class="station-label">#protest</span></li>
    <li><span class="station-label">#public:</span> Default public MeshCore channel.</li>
    <li><span class="station-label">#queer</span></li>
    <li><span class="station-label">#raves</span></li>
    <li><span class="station-label">#running</span></li>
    <li><span class="station-label">#RV</span></li>
    <li><span class="station-label">#sar:</span> Search and rescue discussion.</li>
    <li><span class="station-label">#sos</span></li>
    <li><span class="station-label">#tech:</span> Technology discussion beyond radio-specific topics.</li>
    <li><span class="station-label">#transit:</span> Transit, commuting, and transportation discussion.</li>
    <li><span class="station-label">#wardriving:</span> Wardriving discussion.</li>
    <li><span class="station-label">#washcoares</span></li>
    <li><span class="station-label">#weather:</span> Weather observations, alerts, and radio-relevant conditions.</li>
    <li><span class="station-label">#zspace</span></li>
  </ul>
</div>

<div class="station-card">
  <h3 class="mesh-title">Choosing Between Them</h3>
  <ul class="station-list">
    <li>
      <span class="station-label">Choose Meshtastic if:</span>
      You want the widest device/app ecosystem, easier onboarding, telemetry, maps, and broad community support.
    </li>
    <li>
      <span class="station-label">Choose MeshCore if:</span>
      You want to explore its secure messaging model, signed adverts, selective repeater behavior,
      dedicated repeaters, and the growing ecosystem of companion apps and network-analysis tools.
    </li>
    <li>
      <span class="station-label">Best answer for many hobbyists:</span>
      Run both. They serve different purposes and are both worth understanding.
    </li>
  </ul>
</div>

<div class="station-card">
  <h3 class="mesh-title">Thank You</h3>
  <p>
    A sincere thank you to the great group of people at
    <a href="https://pugetmesh.org/" target="_blank" rel="noopener" class="accent-link">PugetMesh</a>.
    Groups like that are a huge part of what makes local mesh radio fun, practical, and worth building out.
  </p>
  <p>
    Good people, good experimentation, and a great local resource for anyone interested in Meshtastic,
    MeshCore, and related mesh radio projects in the Puget Sound area.
  </p>
</div>
