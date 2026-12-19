/* ==========================================================================
   Portfolio content. Source of truth: the Career OS Experience Bank (Notion).
   Every claim here must be supported there. Edit this file to add/update
   projects; the page renders from this data.

   RULES: only claim what is documented; nothing flown or configured on the
   quadrotor is claimed; simulation results are labeled as simulation.
   ========================================================================== */

const SITE = {
  name: "Timothy Cho",
  role: "Mechanical Engineering Student",
  school: "University of California, Irvine",
  tagline: "I design, build, and test mechanical systems: from kinematic CAD and FEA to 3D-printed, wired-up prototypes that move.",
  email: "timothycho12345@gmail.com",
  linkedin: "https://www.linkedin.com/in/timothycho7/",
  github: "https://github.com/timothycho777",
  about: `Mechanical engineering student at UC Irvine focused on mechanical design and
    prototyping: SolidWorks CAD and simulation, 3D-printed and team-fabricated hardware, and
    the electrical wiring that gets a design running on a bench. I designed the hand
    end-effector for a robotic arm that placed 1st of 14 teams, took a four-bar leg mechanism
    from kinematic design to a team-built walking robot, and am now working on a senior-capstone
    tiltrotor VTOL drone (fuselage and wing CAD, battery trade study, 3D-printed airframe) alongside
    a quadrotor for GPS-denied indoor navigation, starting with a redesigned prop guard compared by FEA.`,
  // Shown in the hero. Static facts only (see Education & Skills in the Experience Bank).
  stats: [
    { num: "1st of 14", label: "Robot-arm competition" },
    { num: "CSWA", label: "SolidWorks certified" },
    { num: "Jun 2027", label: "Scheduled graduation" },
  ],
};

// Curated skill groups shown in the Skills section. Terms that are only
// defensible in context (ArduPilot, ROS 2, Python, welding, laser cutting)
// stay out of this list and appear, scoped, inside project write-ups.
const SKILL_GROUPS = [
  {
    label: "CAD & Simulation",
    icon: "cube",
    skills: ["SolidWorks", "SolidWorks Simulation (FEA)", "SolidWorks Motion Analysis", "Trade Studies (weighted scoring)", "AutoCAD", "GeoGebra (kinematics)"],
  },
  {
    label: "Prototyping & Fabrication",
    icon: "wrench",
    skills: ["3D Printing (PLA, TPU)", "Bambu A1 / Orca Slicer", "Tolerance Corrections", "Assembly & Test"],
  },
  {
    label: "Electronics",
    icon: "bolt",
    skills: ["Arduino", "Motor & Battery Wiring", "Soldering", "Multimeter / Oscilloscope"],
  },
  {
    label: "Credentials & Tools",
    icon: "award",
    skills: ["SolidWorks CSWA (Aug 2024)", "Microsoft Office"],
  },
];

// Category filter keys must match `category` on each project below.
const CATEGORIES = ["All", "Mechanical Design", "Robotics", "Aerospace"];

/* Each project:
   id           - slug, used for anchors
   name, oneLiner, role, timeframe, category, tags
   status       - Notion "Write-up Status" (shown as a small badge for non-polished ones)
   featured     - bool
   media        - { type: 'photos'|'diagram', items: [...] } or null
   sections     - the 6-part body write-up, any can be omitted
   subProjects  - ids of other project entries that are components of this one;
                  each is shown as its own area on the parent's project page
   isSubProject - true if this should NOT get its own card/page (it only appears
                  as an area on its parent's page)
   media.videos - optional list of { src: "videos/x.mp4", poster?: "images/x.jpg", caption } shown
                  in a Videos section on the project page (works with any media type)
   hidePageDiagram - true to skip the diagram on the project page (card still shows it)
   thumb        - optional { src, alt, focus? }: image used ONLY as the home-page card
                  thumbnail, overriding media (the project page is unaffected)
   focus        - optional on a photo item: CSS object-position for cropped views
                  (cards and gallery tiles), e.g. "50% 0%" keeps the top of the photo
   photoNeeds   - NOT rendered; a checklist of pictures still wanted for this project.
                  Add images to media.items as they arrive (images/<name>.png|jpg).
   Each project's page is project.html?id=<id>.
   Order in this array = order on the home page and in the prev/next pager.
   Keep top-level projects MOST RECENT FIRST (by start date; current work on top).
*/
const PROJECTS = [
  {
    id: "stms-emissivity-study",
    result: { num: "≤ 0.3 °C", label: "Thermal Desktop vs. hand energy balance, all six emissivities" },
    name: "STMS Emissivity Study (Preliminary)",
    course: "UCI Spacecraft Thermal Management Systems (STMS), Space Theory Subteam",
    oneLiner: "Built a simplified Thermal Desktop model of a CubeSat and swept the radiating face's emissivity from 0.3 to 0.8 in a simulated 500 km orbit. Results match an independent hand energy balance to within 0.3 °C.",
    role: "Thermal Engineer, Space Theory Subteam: built and ran the Thermal Desktop model, the emissivity sweep, and the hand-calculation check.",
    timeframe: "Oct 2026 – Present",
    category: "Aerospace",
    tags: ["Thermal Desktop", "RadCAD", "SINDA", "AutoCAD", "SolidWorks"],
    status: "In Progress",
    featured: true,
    thumb: { src: "images/thumbs/stms.jpg", alt: "Thermal Desktop view of the CubeSat model inside the 500 km orbit setup, with Earth shown as a sphere" },
    media: {
      type: "photos",
      items: [
        { src: "images/stms-antsat-model.png", alt: "Simplified CAD model of the AntSat 01 CubeSat with four deployed solar panels, with the top face highlighted in red", caption: "Simplified model of AntSat 01, the CubeSat I ran the thermal analysis on. The analysis covers the variable-emissivity device (VED), shown in red." },
        { src: "images/stms-orbit-model.png", alt: "Thermal Desktop view of the CubeSat model inside the 500 km orbit setup, with Earth shown as a sphere", caption: "Thermal Desktop: CubeSat model and the 500 km, &beta; = 0&deg; orbit setup (Earth as a sphere)" },
        { src: "images/stms-td-vs-handcalc.png", alt: "Average temperature versus emissivity from Thermal Desktop and from the hand calculation, overlapping closely", caption: "Simulation: Thermal Desktop average temperature against the hand energy balance" },
        { src: "images/stms-temperature-vs-time.png", alt: "Node temperature versus time over the last two orbits for each emissivity", caption: "Simulation: node temperature over the last two orbits, one trace per emissivity" },
      ],
    },
    sections: {
      problem: `The team's variable-emissivity device (VED) is a radiator face whose emissivity can
        change. Before sizing anything, the subteam needed a first answer to a basic question: how
        much does the satellite's temperature move as emissivity moves? This study is preliminary
        and gives the team a working baseline model and a first set of numbers to react to.`,
      contribution: `I built the Thermal Desktop model, set up the orbit and case set, ran the six
        emissivity cases, and checked each against a hand energy balance. I started from the
        team's simplified SolidWorks CubeSat model and measured the VED face in AutoCAD.`,
      approach: `<ul>
          <li><strong>Geometry:</strong> VED face area of 0.00828 m², measured in AutoCAD.</li>
          <li><strong>Thermal model:</strong> the CubeSat is one isothermal node with a 1800 J/K
            thermal mass and 3 W of internal heat. Only the VED face radiates to space.</li>
          <li><strong>Optical properties:</strong> emissivity and solar absorptance are Thermal
            Desktop symbols, so one case set sweeps all six values. Absorptance tracks
            emissivity: &alpha;<sub>s</sub> = 0.28 + 0.16(&epsilon; &minus; 0.3)/0.5.</li>
          <li><strong>Orbit:</strong> 500 km circular orbit (5,677 s period), &beta; = 0&deg;, with
            eclipse and the VED facing the Sun when lit. Solar flux 1322 W/m².</li>
          <li><strong>Run:</strong> 30-orbit transient from 430 K in RadCAD and SINDA; results
            read from the last orbit.</li>
          <li><strong>Check:</strong> each case compared with a hand energy balance on the same
            inputs.</li>
        </ul>`,
      challenges: `<ul>
          <li><strong>Orbit setup:</strong> Thermal Desktop rejects a zero Earth-IR value, so I
            used a near-zero placeholder to run a solar-only case.</li>
          <li><strong>Solver setup:</strong> the SINDA run failed on a COM registration error
            until I re-registered the SINDA runner.</li>
          <li><strong>Boundary node:</strong> the 2.73 K space node in the output had to be
            filtered out before plotting the temperature histories.</li>
        </ul>`,
      results: `<strong>Simulation results</strong> (last of 30 orbits, 500 km, &beta; = 0&deg;,
        sun-facing when lit). Average temperature, Thermal Desktop vs. hand calculation:
        <ul>
          <li>&epsilon; 0.3: 158.9 &deg;C vs. 158.9 &deg;C</li>
          <li>&epsilon; 0.4: 133.5 &deg;C vs. 133.3 &deg;C</li>
          <li>&epsilon; 0.5: 115.5 &deg;C vs. 115.2 &deg;C</li>
          <li>&epsilon; 0.6: 101.9 &deg;C vs. 101.7 &deg;C</li>
          <li>&epsilon; 0.7: 91.2 &deg;C vs. 91.0 &deg;C</li>
          <li>&epsilon; 0.8: 82.4 &deg;C vs. 82.3 &deg;C</li>
        </ul>
        Raising emissivity from 0.3 to 0.8 lowers the average temperature by about 76 &deg;C, and
        the curve flattens at high emissivity.`,
      takeaways: `<strong>Limits.</strong> Thermal mass, internal heat, solar absorptance and
        attitude are placeholders until the team confirms them. The sun-facing case is a hot
        bound, not a prediction of flight temperature. Albedo and Earth infrared are not in these
        runs; a separate estimate puts them at roughly +4 to +8 &deg;C. <strong>Next:</strong>
        hot and cold attitude cases, a 400 km orbit, Earth infrared and albedo, and
        team-confirmed inputs.`,
    },
  },
  {
    id: "attritable-drone-capstone",
    result: { num: "Hover not yet stable", label: "Proof-of-concept test result; the design is being revised" },
    name: "One-Way Attritable Drone: Tiltrotor VTOL (Senior Capstone)",
    course: "MAE 151A/151B, Senior Capstone",
    oneLiner: "Five-person UC Irvine capstone team designing a low-cost, autonomous tiltrotor tricopter VTOL aircraft for a Dassault Systèmes request for proposal. I model the fuselage and wing in SolidWorks, ran the battery trade study, and 3D-print the fuselage. The first proof-of-concept did not hover stably, and that result is driving the next design.",
    role: "Team Member (5 students). My work: fuselage and wing CAD in SolidWorks, the battery component analysis and trade study, and 3D printing the fuselage.",
    timeframe: "Fall 2026 – Present",
    category: "Aerospace",
    tags: ["SolidWorks", "Trade Studies", "3D Printing", "Systems Engineering", "UAS"],
    status: "In Progress",
    featured: true,
    thumb: { src: "images/thumbs/capstone.jpg", alt: "SolidWorks render of the tiltrotor tricopter: two front tilt motors on the wing, a rear lift motor on the tail boom, a fuselage pod and a tail fin" },
    media: {
      type: "photos",
      items: [
        { src: "images/capstone-preliminary-design.png", alt: "Labeled SolidWorks render of the tiltrotor tricopter: two front tilt motors on the wing, a rear lift motor on the tail boom, a fuselage pod and a tail fin", caption: "Preliminary design (SolidWorks): two front tilt motors, one rear lift motor, a roughly 1.2 m wing, fuselage pod, tail boom and fin. Part labels are my reading of the CAD." },
        { src: "images/capstone-fuselage-cad.png", alt: "Two SolidWorks views of the fuselage pod: an open top view showing the payload window and shelves, and a side view showing the lattice ribs along the lower shell", caption: "Fuselage CAD: 2 mm shell in three sections, belly payload window, nose camera port, lattice ribs along the lower shell" },
        { src: "images/capstone-proof-of-concept-bench.jpg", alt: "Team members working on the printed proof-of-concept fuselage on a bench, with wiring and electronics on top of it, propellers beside it, and a laptop running ground-station software", caption: "Proof-of-concept fuselage with electronics during the team bench test. This is the first prototype fuselage; a second is in progress. The wings and tail rods were not printed, because their CAD models were not finished in time to print, so I made preliminary holders that screw into the fuselage from the inside." },
      ],
    },
    sections: {
      problem: `Dassault Systèmes issued a request for proposal to university capstone teams for a
        small, low-cost unmanned aircraft: cheap enough to lose, carried and launched by one person,
        and flown with no pilot in the loop. It has to navigate waypoints autonomously, release a
        small payload near a ground target, and end the flight by striking a target. At UC Irvine
        the program runs through MAE 151A/151B with a faculty sponsor, and the year ends with a
        multi-school flyoff planned for June 2027.<br><br>
        <strong>Key requirements:</strong> unit cost under $750, takeoff weight at most 5 lb (2.27 kg)
        including a 0.5 lb (227 g) payload, at least 3 km of range, no manual piloting, a
        programmable geofence, a telemetry-loss failsafe, and a deliberate human action to arm.`,
      contribution: `Team Member on a five-person team. My own work:
        <ul>
          <li><strong>Fuselage CAD:</strong> a 530 mm pod with a 2 mm shell split into nose, mid and
            tail sections, a belly payload window, a nose camera port, mounting shelves and lattice
            ribs.</li>
          <li><strong>Wing CAD:</strong> SD7037 tapered half wings, about 1.2 m span, 3&deg; dihedral
            per side, built around a carbon-fiber spar tube.</li>
          <li><strong>Battery component analysis and trade study:</strong> an eight-pack comparison
            with weighted scoring, plus the hover-power and mission-energy estimates behind it.</li>
          <li><strong>3D printing:</strong> printed the fuselage in PLA and prepared the proof-of-concept
            test fuselage.</li>
        </ul>
        The airframe and payload trade studies, the requirements and the preliminary design
        review were team efforts, described below as the team's work.`,
      approach: `<strong>Concept selection (team trade studies, weighted scoring):</strong>
        <table class="trade-table">
          <caption>Airframe: unit cost 20%, weight 15%, endurance 20%, accuracy 20%, complexity 15%, style 10%</caption>
          <thead><tr><th>Option</th><th>Score</th></tr></thead>
          <tbody>
            <tr><td>Fixed-wing VTOL (selected)</td><td>3.80</td></tr>
            <tr><td>Quadcopter</td><td>3.70</td></tr>
            <tr><td>Conventional fixed wing</td><td>3.50</td></tr>
          </tbody>
        </table>
        The scores are close, so the choice rests on the mission: time does not matter, only accuracy,
        and the fixed-wing VTOL keeps VTOL accuracy while gaining range and flight time.
        <table class="trade-table">
          <caption>Payload release: cost 30%, weight 30%, complexity 20%, reliability 20%</caption>
          <thead><tr><th>Option</th><th>Score</th></tr></thead>
          <tbody>
            <tr><td>Servo latch arm (selected)</td><td>4.8</td></tr>
            <tr><td>Trapdoor</td><td>4.5</td></tr>
            <tr><td>Electromagnet</td><td>2.8</td></tr>
          </tbody>
        </table>
        <strong>Battery trade study (my analysis):</strong> I compared eight packs on energy, mass,
        current rating and price. The selected Turnigy 4S 4000 mAh 40C pack stores 59.2 Wh at
        337 g and scored 4.70 in weighted scoring, against 3.35 for the Tattu option and 2.80 for
        CNHL. It gives about 2&times; the energy the mission needs. The lighter Tattu 2300 mAh pack
        has only 1.2&times; the needed energy, too thin for a VTOL that cannot glide in. The best
        energy per pound belongs to a Li-ion pack, but its 25&ndash;45 A rating sits close to the
        estimated 28 A peak and its voltage sags at low charge, which is risky for landing.
        <br><br>
        <strong>Hover and energy estimates:</strong> 17.1 N thrust, 0.152 m&sup2; of propeller
        disk area, about 277 W electrical and about 19 A in hover, with a 28 A peak at a
        thrust-to-weight ratio of 1.3. Conservative mission energy is 27.5 Wh against 29 Wh for the
        baseline, with 47.4 Wh usable from the pack. The low-battery plan warns at 60% consumed and
        lands at 65%.<br><br>
        <strong>Other team trade studies:</strong> camera (Pi Camera Module 3 Wide, a 102&deg; view that
        sees about 247 m of ground at 100 m altitude) and power distribution (separate rails so a
        servo stall cannot reset the computer or flight controller).
        <br><br>
        <strong>Wing:</strong> SD7037 at root and tip, 360 mm root chord tapering to 255 mm,
        about 0.37 m&sup2; area and aspect ratio of about 3.9, with a 3&deg; dihedral per side
        (checked against both the CAD and an XFLR5 model of the plane). The target static margin
        is 10&ndash;15% of mean chord.`,
      challenges: `Building and testing the proof-of-concept fuselage showed what does not work:
        <ul>
          <li><strong>Print size:</strong> the 530 mm pod is longer than the print bed, so I split it
            at ring bulkheads with alignment tabs and epoxy.</li>
          <li><strong>Floating regions:</strong> the front of the fuselage printed with unsupported
            regions; the geometry needs reworking for printing.</li>
          <li><strong>Printed motor arms sag:</strong> flat printed arms are too weak, so the next
            version uses a 10 &times; 8 mm carbon-fiber tail rod as the boom.</li>
          <li><strong>Glue-only joints:</strong> glue alone does not hold well on a 2 mm shell, so
            parts will be bolted to a ring bulkhead.</li>
          <li><strong>Weight:</strong> the fuselage came out at 334 g in standard PLA, so I plan to
            reprint in lightweight PLA and reinforce only the motor mounts and ring bulkhead.</li>
        </ul>`,
      results: `<strong>Proof-of-concept (team test, 9 Dec 2026):</strong> the motors spun the
        propellers, larger propellers gave more thrust at lower RPM, and the fuselage housed every
        component with room to spare. The proof-of-concept weighed about 2 lb.
        <strong>Stable hover was not achieved</strong>, so hover height was not verified. The
        limitation was narrowed to unbalanced forces and moments. The test also gave hover
        throttle data (max 28,560 RPM): 2.27 lb needed about 40% (11,424 RPM), 4 lb about 55%
        (15,708 RPM) and 5 lb about 60% (17,136 RPM).<br><br>
        <strong>Not yet verified:</strong> the 4 lb-class hover requirement and the full range
        requirement, which need a wing and a flight.<br><br>
        <strong>Estimate, not a measurement:</strong> lightweight PLA should bring the fuselage to
        about 185 g (a range of 165&ndash;215 g), roughly a 45% reduction. I have not printed it yet.`,
      takeaways: `<strong>Next:</strong> rebalance the forces and moments that kept the proof-of-concept
        from hovering, switch to a carbon-fiber boom with a bolted ring bulkhead, reprint the
        fuselage in lightweight PLA, print and fit the wings, and fly. The design reviews run
        through critical design and the flight readiness review ahead of the June 2027 flyoff.`,
    },
  },
  {
    id: "quadrotor",
    thumb: { src: "images/thumbs/quadrotor.jpg", alt: "Top-down view of the carbon-fiber quadrotor frame with four motors soldered to the 4-in-1 ESC" },
    result: { num: "−81%", label: "Prop-guard mass, v1 to v4 (slicer estimate)" },
    name: "GPS-Denied Indoor Quadrotor (Build in Progress)",
    course: "Independent Project",
    oneLiner: "Building a 250 mm quadrotor intended for GPS-denied indoor navigation: custom CAD parts, a 3D-printed prop guard iterated through four versions, a soldered power system, and ArduPilot flashed to the flight controller. Bench bring-up is largely done (motor outputs, radio link, failsafe tests, a first LiPo connection, and a hand-held arm test with propellers fitted), the real quadrotor has made its first short manual flight (video below, no flight data analysed yet), and a software-in-the-loop simulation flies scripted lidar-mapping runs.",
    role: "Independent Project Lead: component selection, full-assembly CAD, custom parts, prop-guard redesign and FEA, hardware build, soldering, and flight-controller bring-up.",
    timeframe: "Sep 2026 – Present",
    category: "Robotics",
    tags: ["CAD", "SolidWorks", "FEA", "3D Printing", "Soldering", "ArduPilot SITL", "ROS 2", "Gazebo"],
    status: "In Progress",
    featured: true,
    media: {
      type: "photos",
      items: [
        { src: "images/quadrotor-assembly-v4-guards-cad.jpg", alt: "SolidWorks isometric view of the quadrotor frame with motors, three-blade propellers, standoffs and four open-arc v4 prop guards", caption: "CAD view with the v4 prop guards, showing how they sit around the props. Not a complete assembly: some components are left out." },
        { src: "images/quadrotor-on-landing-legs-2026-12-18.jpg", alt: "Side view of the quadrotor standing on four black printed landing legs on a soldering mat, with the red 1500 mAh LiPo pack hanging under the frame between the legs and the guarded propellers above", caption: "The quadrotor on its four printed landing legs (PLA), with the 1500 mAh battery under the frame and the prop guards and propellers fitted. Mass of the legs, 13.8 g, is a slicer estimate, not weighed." },
        { src: "images/quadrotor-landing-leg-cad.jpg", alt: "SolidWorks view of one landing leg: a flat mounting plate with four screw holes and a center cutout at the top, and a long straight leg leaning 15 degrees from vertical down to a small flat foot", caption: "CAD of one of four landing legs (design only, Dec 2026): 47 mm tall and leaned 15 degrees from vertical so the battery can hang under the frame with clearance to the floor. First prints in PLA, since that is what I have on hand." },
        { src: "images/quadrotor-build-top.jpg", alt: "Top-down view of the carbon-fiber X frame on a soldering mat, with four brushless motors on the arms and each motor's three leads routed to a 4-in-1 ESC at the center", caption: "Top view, Dec 2026: 250 mm carbon-fiber frame with all four motors soldered to the Holybro Tekko32 4-in-1 ESC" },
        { src: "images/quadrotor-esc-power.jpg", alt: "Close-up of the 4-in-1 ESC with motor phase wires soldered to its pads, a black electrolytic capacitor, and the red and black XT60 battery leads soldered to the power pads", caption: "Power wiring: a 35 V 1000 µF capacitor soldered across the ESC's + and - battery pads, with the XT60 lead on the same pads and the motor phase leads on the outputs. Continuity, short, and polarity checks passed; no battery connected yet." },
        { src: "images/quadrotor-sim-map-vs-walls.png", alt: "Plot of the Cartographer occupancy map drawn over the true maze walls in red, with the planned flight route in blue", caption: "Simulation: lidar map (black = occupied, white = free, grey = unknown) over the true maze walls (red) and the planned route (blue). Mapped cells sit a median 9 cm from a true wall, but only about a quarter of the true wall length was mapped." },
        { src: "images/quadrotor-sim-map.png", alt: "Pixelated occupancy grid saved from Cartographer: black wall fragments, white free space, grey unknown", caption: "Simulation: the saved occupancy map (435 x 298 cells at 0.05 m per cell), enlarged 4x" },
      ],
      videos: [
        { src: "videos/quadrotor-sim-maze-tour.mp4", poster: "videos/quadrotor-sim-maze-tour.jpg", caption: "Simulation only (not the real quadrotor): a scripted ArduPilot SITL flight through a 20 m maze in Gazebo, with the live 2D lidar scan and map building in RViz. The simulated drone still uses simulated GPS. First third of the recording trimmed." },
        { hero: true, src: "videos/quadrotor-first-flight-2026-12-19.mp4", poster: "videos/quadrotor-first-flight-2026-12-19.jpg", caption: "Real quadrotor, first short manual flight, 2026-12-19 (sound removed, filmed low and handheld): flown from the transmitter in a room. It rose off the floor and crossed the room before I landed it early. Not a hover test, and no altitude or position hold was used." },
        { src: "videos/quadrotor-arm-test-2026-12-17.mp4", poster: "videos/quadrotor-arm-test-2026-12-17.jpg", caption: "Real quadrotor, 2026-12-17 (sound removed): armed from the transmitter's SA switch on a LiPo with propellers fitted and guards on, held in my hand with the motors spinning. This is not a flight. Later props-on tests will be restrained or tethered." },
      ],
    },
    subProjects: ["quadrotor-prop-guard"],
    photoNeeds: [
      "SolidWorks render of the full 250mm airframe assembly",
      "Photos of the printed TPU 4-spoke prop guards and the vibration-isolated FC mount",
      "Photo of the re-pinned ESC-to-FC cable and the mounted flight controller",
      "Bench-supply setup photo and the ESC telemetry RPM screenshots, and the first LiPo connection (flight-controller voltage next to the multimeter reading)",
      "A weighed (not CAD) mass of the printed v2 guard",
    ],
    sections: {
      problem: `GPS-based navigation fails in exactly the environments where autonomous systems
        are needed most — collapsed buildings, underground facilities, and dense indoor spaces
        relevant to search-and-rescue. This project is a 250 mm quadrotor intended to hold position
        and navigate indoors using only onboard sensors, no GPS.`,
      contribution: `Independent Project Lead on a solo build: component selection, full-assembly
        CAD in SolidWorks, a vibration-isolated flight-controller mount and 4-spoke TPU prop guards
        modeled from scratch, the prop-guard redesign and its FEA comparison, building and
        soldering the hardware, bringing up the flight controller, design calculations, and a simulation with scripted
        mapping flights.`,
      approach: `<strong>Where it stands (Dec 2026):</strong> the airframe is designed and built,
        all four motors and the XT60 battery lead are soldered to the 4-in-1 ESC, the receiver is
        soldered to the flight controller, and ArduPilot Copter is flashed and configured. On
        2026-12-15 I powered it for the first time from a current-limited bench supply with the
        propellers off and worked through bring-up. On 2026-12-17 I connected a LiPo battery
        for the first time (propellers off, voltage reading checked against a multimeter), then
        armed the quadrotor from the transmitter with propellers fitted while holding it in my
        hand. On 2026-12-19 it flew for the first time: a few seconds in my room, flown by hand
        from the transmitter, with the battery under the frame on the new landing legs. It rose
        off the floor, travelled a few metres across the room and I landed it early because I did
        not know where it would go. The video was shot low and handheld, so it cannot show height,
        drift or vibration; I have not yet analysed the flight log. This is a first brief
        flight, not a hover test, and no position or altitude hold has been attempted.<br><br>
        <strong>Landing legs (Dec 2026).</strong> To hang the battery under the frame
        instead of on top, I designed four landing legs in SolidWorks and printed them in PLA. The pack measures about
        27 mm tall and I wanted at least 15 to 20 mm of clearance between it and the floor, so
        each leg is 47 mm tall (27 mm plus 20 mm), leaned 15 degrees from vertical for a slightly
        wider footprint. The four legs together come to 13.8 g (slicer estimate, not weighed),
        within the 10 to 20 g placeholder I had put in the weight budget. They are
        fitted now and the quadrotor stands on them with the pack hanging underneath (photo below),
        printed in PLA because that is the filament I have on hand. The strap and any foam pad
        under the pack take a few millimetres of the clearance, and I have not yet measured the
        printed clearance or weighed the legs.<br><br>
        <strong>Power system:</strong> the four motors' phase leads, then a 35 V 1000 &micro;F
        capacitor and the XT60 lead, are soldered to the ESC's power pads. Before any
        battery goes near it, I checked every joint with a multimeter: each motor's pads connect
        only through its own windings, with no shorts between motors or to the battery pads, and
        the battery-lead polarity is correct.<br><br>
        <strong>Flight controller:</strong> ArduPilot Copter is flashed over USB in DFU mode, and
        Mission Planner connects and reads the IMU. No battery was needed for this step, so it
        came before the first power-up.<br><br>
        <strong>Bench bring-up (props off, Dec 15 2026):</strong> I powered the drone from a bench
        supply at 14.8 V with a 1 A limit; there was no smoke or heat and idle draw was 0.08 A.
        Then, in order: fixed a configuration fault that left all four motors beeping (the frame
        class was unset, so no motor signal was sent), remapped the motor order in software after
        working out ArduPilot's test order, completed accelerometer and level calibrations,
        soldered and bound the ELRS receiver and calibrated the radio, and set arm and
        emergency-stop switches. All four motors first spun the same way; a software reversal had
        no effect, so I swapped two phase wires on two motors and confirmed the directions match
        a Quad X layout. I tested radio-loss failsafe (disarmed and armed) and the emergency
        stop, and read the ESC telemetry: with no propellers, the four motors' RPM agreed within
        about 2% at every valid throttle level from 5% to 75%. The log, parameter file and RPM
        data are in the <a href="https://github.com/timothycho777/timothycho777.github.io/tree/main/bring-up" target="_blank" rel="noopener">bring-up folder</a>
        of the portfolio repository.
        <table class="rpm-table">
          <caption>Unloaded ESC telemetry RPM, props off (readings where the bench supply hit its current limit are excluded)</caption>
          <thead><tr><th>Throttle</th><th>Mean RPM</th><th>Spread, slowest to fastest</th></tr></thead>
          <tbody>
            <tr><td>5%</td><td>2,229</td><td>1.1%</td></tr>
            <tr><td>10%</td><td>3,988</td><td>1.8%</td></tr>
            <tr><td>25%</td><td>9,153</td><td>1.3%</td></tr>
            <tr><td>50%</td><td>17,316</td><td>1.7%</td></tr>
            <tr><td>75%</td><td>26,263</td><td>2.1%</td></tr>
          </tbody>
        </table>
        <br><br><strong>Planned:</strong> ArduPilot fusing IMU, optical-flow, and barometer
        readings for indoor position hold, with a ROS 2 companion computer for mission planning.
        Neither is set up on the real quadrotor.<br><br>
        <strong>Design calculations (predictions, not measurements):</strong> a weight, center-of-gravity,
        thrust and flight-time model built from datasheet masses and an assumed thrust coefficient
        predicts about 498 g all-up weight and a thrust-to-weight ratio near 8.8 for the bare build,
        and about 656 g and 6.7 with the planned Raspberry Pi and lidar payload. Hover flight time is
        predicted at about 10.8 min and 6.8 min. Several component masses are estimates until I weigh
        them, and I will compare the predictions to measured values after the first flights.<br><br>
        <strong>Simulation (software only):</strong> to develop the mapping side before the hardware
        flies, I built an ArduPilot software-in-the-loop simulation with ROS 2 Humble and Gazebo
        Harmonic in an Ubuntu 22.04 container, with a simulated 2D lidar and Cartographer SLAM. I
        wrote pymavlink scripts that fly planned routes through a 20 m maze, with the route legs
        planned in code to stay at least 0.75 m from the walls. Three scripted flights ran as
        planned. The simulated drone still navigates with simulated GPS, so this is a mapping
        demonstration, not yet GPS-denied flight. The next step is feeding the SLAM pose to the
        EKF with GPS off.<br><br><strong>Mechanical work:</strong> custom parts modeled from
        scratch rather than sourced, and a prop guard redesigned, printed in TPU, and compared by
        FEA (see the component write-up below).`,
      challenges: `<strong>A cable that would have shorted the board.</strong> The ESC ships with
        an 8-pin cable to the flight controller, but the two boards order their pins differently.
        Reading the socket labels off a close-up photo and beeping out the cable with a
        multimeter showed the battery-voltage wire sits at an end pin, so plugged in straight it
        would land on the flight controller's ground or current-sense pin. I re-pinned the
        cable by signal name (ground, battery voltage, the four motor signals, telemetry, current)
        and verified every wire by continuity before the board saw power.<br><br>
        <strong>Simulator setup.</strong> The simulated drone crashed on launch because a model path
        used a package:// URI that the robot-state publisher could not resolve, and its meshes were
        missing from Gazebo's search path. I patched the launch file and set the resource path (the
        patch is in the repo). A manual flight then drove the drone into a wall, which is why the
        flights are now scripted and the routes are checked for wall clearance.<br><br>
        <strong>Bench-supply readings that were not real.</strong> While comparing motor speeds, the
        RPM at 50% and 75% throttle came out lower than at the step below, and the ESCs reported
        5.4 V and 8.3 V instead of about 14 V. The bench supply had hit its current limit and let
        its voltage collapse, so those readings were wrong. I discarded them, raised the limit,
        and repeated the readings, which came out clean. Propellers will draw far more current
        than the bare motors, so this supply cannot be used for props-on tests; those need a
        LiPo.<br><br>
        <strong>No barometer on the flight controller.</strong> After flashing, Mission Planner
        reported zero absolute pressure, which matches ArduPilot's notes for this board: it has
        no working barometer. Altitude hold needs one, so on 2026-12-17 I wired an external
        MS5611 barometer module to the board's SDA/SCL pads. After checking continuity, voltages
        and several parameter settings, ArduPilot still never detected it, so I removed it. Height
        and position sensing will come from a combined optical-flow and rangefinder module before
        any indoor-hover work; the first flights will be Stabilize mode only.<br><br>
        <strong>A leftover debug setting hid the battery reading.</strong> After the barometer
        debugging, Mission Planner showed 0 V from the battery and no ESC telemetry, even though a
        multimeter showed 15.25 V at the ESC and the wiring checked out. A barometer probe setting
        I had changed while debugging was still set; after I reset it the voltage read 15.29 V
        against 15.25 V on the multimeter. The lesson: revert debug settings when a debugging
        attempt ends.<br><br>
        <strong>Prop-guard weight.</strong> The printed v2 guard fits the frame after iterative
        tolerance corrections, but it was heavier than I wanted. I designed two lighter versions
        (v3 and v4), so far compared only by slicer estimate; neither has been printed or
        analyzed yet (see the component write-up below).`,
      results: `In progress. <strong>Done:</strong> airframe CAD and built hardware; motors,
        capacitor, and battery lead soldered to the ESC with continuity, short, and polarity
        checks passed; ArduPilot flashed, configured and calibrated, with the IMU reading in Mission Planner;
        a first LiPo connection with propellers off (the flight controller's voltage reading within 0.04 V of a multimeter); a hand-held arm test with propellers fitted (video below); a props-off bench bring-up (motor outputs and directions, radio link, arming, radio
        failsafe and emergency-stop tests, and four-motor RPM within about 2%); and a prop guard
        iterated from v1 to v4 (sliced mass down 81%, 55.7 g to 10.3 g per guard; v1 and v2 also
        compared by FEA); four landing legs designed, printed in PLA and fitted so the battery hangs under the frame; and a first short manual flight in a room (video below). <strong>Simulation:</strong> three scripted flights through the maze
        ran as planned, and the saved lidar map is accurately placed (median 9 cm from the true
        walls, 94% of mapped wall cells within 20 cm) but sparse, covering about 25% of the true
        wall length. <strong>Not done:</strong> charging the pack with my charger (it would not
        detect the balance lead), a working height
        sensor, battery current calibration, review of the flight log (vibration, drift), any
        hover or position-hold test, and any measured check of the design calculations.
        <strong>Next:</strong> review the flight log, charge the pack, weigh the build, repeat
        short low flights, and add an optical-flow and rangefinder
        module before any indoor hover; in simulation,
        SLAM-based position with GPS off.`,
    },
  },
  {
    id: "quadrotor-prop-guard",
    name: "Prop Guard Redesign (v1 to v4)",
    course: "Quadrotor component",
    isSubProject: true,
    parent: "quadrotor",
    oneLiner: "Iterated a 3D-printed prop guard through four CAD versions, cutting sliced mass 81% (55.7 g to 10.3 g per guard). v1 and v2 are also compared with large-displacement FEA.",
    role: "Solo: CAD, simulation setup, and analysis",
    timeframe: "Oct – Dec 2026",
    tags: ["CAD", "SolidWorks", "FEA", "3D Printing"],
    status: "In Progress",
    media: {
      type: "photos",
      items: [
        { src: "images/quadrotor-guard-v1-cad.jpg", alt: "SolidWorks isometric view of prop guard v1: a tall straight-sided duct wall with four spokes and a diamond-shaped motor mount", caption: "Prop guard v1: tall straight wall, 4 spokes, diamond motor mount (77.09 g)" },
        { src: "images/quadrotor-guard-v2-cad.jpg", alt: "SolidWorks isometric view of prop guard v2: a shorter duct wall with a lipped rim, four spokes, and a round motor mount", caption: "Prop guard v2: shorter wall with a lipped rim, 4 spokes, round motor mount (49.65 g)" },
        { src: "images/quadrotor-guard-v3-cad.jpg", alt: "SolidWorks isometric view of prop guard v3: a shallow, thin full ring with four spokes and a round motor mount with slotted holes", caption: "Prop guard v3: shallower, thinner full ring, 4 spokes (13.02 g sliced)" },
        { src: "images/quadrotor-guard-v4-cad.jpg", alt: "SolidWorks isometric view of prop guard v4: an open arc on three spokes with a slotted motor mount", caption: "Prop guard v4: open outer arc on 3 spokes (10.31 g sliced). CAD only, not yet printed." },
        { src: "images/quadrotor-guard-v1-fea-disp-0p5N.jpg", alt: "SolidWorks Simulation displacement plot of prop guard v1 under a 0.5 N inward load on the rim between two spokes", caption: "v1 displacement under a 0.5 N inward load between two spokes (max 7.41 mm; deformation drawn at 2.4x)" },
        { src: "images/quadrotor-guard-v1-fea-stress-0p5N.jpg", alt: "SolidWorks Simulation von Mises stress plot of prop guard v1 under a 0.5 N load, with peak stress at the spoke roots near the hub", caption: "v1 von Mises stress, same load (peak about 0.37 MPa vs. 18 MPa yield)" },
        { src: "images/quadrotor-guard-v2-fea-disp-0p5N.jpg", alt: "SolidWorks Simulation displacement plot of prop guard v2 under a 0.5 N inward load on the rim between two spokes", caption: "v2 displacement under the same 0.5 N load (max 9.06 mm; true scale)" },
        { src: "images/quadrotor-guard-v2-fea-stress-0p5N.jpg", alt: "SolidWorks Simulation von Mises stress plot of prop guard v2 under a 0.5 N load, with peak stress at the spoke roots near the hub", caption: "v2 von Mises stress, same load (peak about 0.56 MPa). Legend scales differ between plots." },
      ],
    },
    sections: {
      problem: `A prop guard has to protect the propellers without adding weight the quadrotor
        has to carry. My first version (v1) worked but was heavy, so I redesigned it to cut mass,
        then needed a defensible way to see what the weight savings cost in stiffness.`,
      approach: `<strong>Design changes, v1 to v2:</strong> a much shorter duct wall, a lipped rim
        profile, filleted spoke-to-rim junctions, and a round motor-mount hub in place of the
        diamond one with slotted holes. Both versions keep four spokes.<br><br>
        <strong>v2 to v3:</strong> reduced size and weight again.<br><br>
        <strong>v3 to v4:</strong> I questioned whether guarding the inboard side was necessary,
        and kept only the outer part of the ring, on three spokes, to save mass. Arm thickness also went from
        1.5 mm to 2 mm, because 1.5 mm looked likely to be too flexible in TPU.<br><br>
        <strong>Print tolerance:</strong> on v4, the motor-mount slots are sized at 3.2 mm to give
        M3 screws 0.2 mm diametral clearance, allowing for FDM print variation. The fit has not
        been checked on a printed v4 yet.<br><br>
        <strong>FEA setup:</strong> SolidWorks Simulation static studies with large displacement
        on, TPU 95A as a linear-elastic material (E = 26 MPa, yield 18 MPa), the hub bolt holes
        and center bore fixed, and an inward force on a 10 x 10 mm patch of the rim halfway
        between two spokes, the least-supported spot and so the conservative case. The fixture,
        patch size, and loads are identical on both versions.`,
      challenges: `My first plan was a 40 N impact load, but the TPU guard is so compliant that the
        study gave unrealistically large displacements, and runs above 2 N hit solver convergence
        limits. I switched to small loads (0.5 to 2 N), turned on large-displacement analysis, and
        treat the 2 N runs as the edge of the reliable range. Peak stress also sits at the spoke
        roots next to the fixed hub holes, where fixtures create artificial hot spots, so I read
        stress along the spokes and have not yet run a mesh-convergence check.`,
      results: `<strong>Sliced mass per guard, v1 to v4</strong> (Bambu Studio estimate in PLA with identical
        settings: 3 wall loops, 15% gyroid infill; not weighed):
        <table class="rpm-table">
          <thead><tr><th>Version</th><th>Per guard</th><th>Four guards</th></tr></thead>
          <tbody>
            <tr><td>v1</td><td>55.74 g</td><td>223 g</td></tr>
            <tr><td>v2</td><td>37.08 g</td><td>148 g</td></tr>
            <tr><td>v3</td><td>13.02 g</td><td>52 g</td></tr>
            <tr><td>v4</td><td>10.31 g</td><td>41 g</td></tr>
          </tbody>
        </table>
        <br><br><strong>v1 to v2 CAD mass</strong> (SolidWorks mass properties, so it differs from
        the sliced figures): 77.09 g to 49.65 g
        (-35.6%). Volume -35.6%, surface area -29.3%.<br><br>
        <strong>FEA, max displacement / peak stress at the same load:</strong><br>
        0.5 N: v1 7.41 mm / 0.37 MPa &middot; v2 9.06 mm / 0.56 MPa<br>
        1 N: v1 17.90 mm / 0.90 MPa &middot; v2 23.15 mm / 1.33 MPa<br>
        2 N: v1 41.96 mm / 2.27 MPa &middot; v2 51.89 mm / 2.85 MPa<br><br>
        v2 is roughly 19 to 23% less stiff than v1 but 35.6% lighter, so stiffness per gram is
        about 20 to 27% better. Both guards soften as the load rises, and peak stress stays far
        below the 18 MPa yield strength at every load I ran.`,
      takeaways: `A linear-elastic model of a hyperelastic printed material is good for comparing
        two designs, not for predicting failure, so I am presenting these as design-to-design
        comparisons. The FEA covers v1 and v2 only. The open arc in v4 gives up
        inboard protection and leaves two free ends, so it still needs a printed fit check, a
        blade-clearance check and a stiffness test. A physical check is also planned: hang known weights on the rim of the
        printed guard and compare the measured deflection with the 7.4 mm (v1) and 9.1 mm (v2)
        predicted at 0.5 N.`,
    },
  },
  {
    id: "legged-walking-robot",
    result: { num: "8 legs", label: "Team-built walking robot" },
    name: "Legged Walking Robot — Mechanism Design to Team Build",
    course: "MAE 183, Computer-Aided Mechanical Design",
    oneLiner: "Carried a four-bar leg mechanism from kinematic design and simulated CAD through a physically built, team-fabricated 8-leg walking robot.",
    role: "Individual: leg-mechanism kinematics & CAD (sole designer). Team build: Team Member, wiring the electronics and assembling one leg mechanism.",
    timeframe: "Spring – Jun 2026",
    category: "Robotics",
    tags: ["CAD", "SolidWorks", "Simulation", "Arduino", "Manufacturing"],
    status: "Draft Written",
    featured: true,
    hidePageDiagram: true, // the diagram is the home-page card image only; the project page skips it
    media: { type: "diagram", key: "fourbar" },
    thumb: { src: "images/thumbs/walker.jpg", alt: "CAD assembly of the Bear Walker's laser-cut leg mechanism and body panels" },
    sections: {
      problem: `MAE 183 (computer-aided mechanical design) ran as a two-stage arc: first an
        individual sequence synthesizing and validating a four-bar leg linkage in GeoGebra and
        SolidWorks, then a ~6-person team project that took that same rectilinear-linkage concept
        and built it into a physically fabricated walking robot. Together they cover the path from
        planar kinematics to a driven physical prototype.`,
      contribution: `<strong>Individual coursework:</strong> sole designer — kinematic linkage
        synthesis in GeoGebra (comparing rectilinear, skew-pantograph, and pantograph foot-path
        variants off a Klann-type mechanism), then full CAD modeling and SolidWorks Motion
        Analysis of a quadruped walker built on the selected rectilinear linkage.<br><br>
        <strong>Team build ("Bear Walker"):</strong> Team Member. I wired the motor, battery, and
        Arduino/Bluetooth controller electronics and assembled one of the team's eight leg
        mechanisms; the team assembled the full robot together. The Arduino code was provided by
        the course professor.`,
      approach: `Started from planar four-bar linkage theory: modeled a Klann-type leg mechanism
        in GeoGebra as paired static/dynamic systems, compared three foot-path-generating
        variants, then selected and iterated the rectilinear linkage through a full redesign pass.
        Modeled the mechanism and a complete quadruped assembly in SolidWorks — gearmotor, spur
        gear reduction, links, bearings, and hardware — and validated the design in simulation
        with a Motion Analysis of forward, backward, and turning gait. The team then carried that
        linkage into a physical build: laser-cut wood legs and body panels, an Arduino-based
        controller (professor-provided code) with motor driver and Bluetooth module, and full
        electrical wiring. Subsystems were tested incrementally (one half of the assembly over
        Bluetooth) before full integration.`,
      challenges: `The first-pass leg linkage didn't produce the foot-path shape needed for a
        clean gait, so it was re-derived in GeoGebra and rebuilt in SolidWorks as a second
        iteration. On the team build, coordinating eight leg mechanisms on one shared drivetrain
        meant validating subsystems before full integration, and going from a CAD model to a
        physical robot meant wiring the motor, battery, and controller together — the part of a
        build that simulation doesn't exercise.`,
      results: `Delivered a path from validated planar kinematics through a simulated CAD assembly
        (individual) to a team-fabricated, physically built 8-leg walking robot with Bluetooth
        control (team), plus a SolidWorks Motion Analysis showing the quadruped's gait in
        simulation.`,
    },
    subProjects: ["quadruped-individual", "bear-walker-team"],
    photoNeeds: [
      "Optional overview shot: both robots side by side (Snorlax CAD + physical Bear Walker) for the top of the page",
    ],
  },
  /* --- Component write-ups (reachable from the consolidated Legged Walking
     Robot entry above; not shown in the main filterable grid). --- */
  {
    id: "quadruped-individual",
    name: "Quadruped Walking Robot — Leg Mechanism Design",
    course: "MAE 183, individual coursework",
    isSubProject: true,
    parent: "legged-walking-robot",
    oneLiner: "Designed and iterated a four-bar leg mechanism in GeoGebra, then modeled and motion-simulated a full quadruped walking robot in SolidWorks.",
    role: "Individual assignment — sole designer",
    timeframe: "Jun 2026",
    tags: ["CAD", "SolidWorks", "Simulation"],
    status: "Draft Written",
    media: {
      type: "photos",
      items: [
        { src: "images/quadruped-snorlax-hero.jpg", alt: "Isometric SolidWorks render of the finished Snorlax-themed quadruped walking robot with purple rectilinear-linkage legs", caption: "Finished quadruped walker: isometric SolidWorks render" },
        { src: "images/quadruped-snorlax-cad.png", alt: "SolidWorks CAD assembly of the Snorlax-themed quadruped walking robot, showing two leg-linkage variants", caption: "SolidWorks CAD assembly of the Snorlax-themed quadruped walker" },
        { src: "images/quadruped-snorlax-bom.jpg", alt: "Complete parts list (bill of materials) for the quadruped leg mechanism", caption: "Complete parts list (BOM) for the leg mechanism" },
      ],
      videos: [
        { src: "videos/quadruped-v6-motion.mp4", poster: "videos/quadruped-v6-motion.jpg", caption: "SolidWorks Motion Analysis of the full quadruped gait cycle: forward, backward and turning" },
        { src: "videos/quadruped-v1-kinematic.mp4", poster: "videos/quadruped-v1-kinematic.jpg", caption: "Leg-linkage kinematic diagram: static vs. dynamic four-bar model in GeoGebra" },
        { src: "videos/quadruped-v2-redesigned.mp4", poster: "videos/quadruped-v2-redesigned.jpg", caption: "Redesigned linkage: the second GeoGebra iteration after the first foot path fell short" },
        { src: "videos/quadruped-v3-rectilinear.mp4", poster: "videos/quadruped-v3-rectilinear.jpg", caption: "Foot-path variant 1: rectilinear pantograph (the one I selected)" },
        { src: "videos/quadruped-v4-skew.mp4", poster: "videos/quadruped-v4-skew.jpg", caption: "Foot-path variant 2: skew pantograph" },
        { src: "videos/quadruped-v5-pantograph.mp4", poster: "videos/quadruped-v5-pantograph.jpg", caption: "Foot-path variant 3: pantograph linkage" },
      ],
    },
    photoNeeds: [
      "Closer shots of the gearmotor, spur gear reduction, and link details",
    ],
    sections: {
      problem: `A 4-part homework sequence (HW1–HW4) synthesizing a four-bar leg linkage for a
        walking robot, iterating from planar kinematics to a fully simulated CAD assembly.`,
      approach: `Compared rectilinear, skew-pantograph, and pantograph foot-path variants off a
        Klann-type mechanism in GeoGebra, selected and redesigned the rectilinear linkage, then
        modeled a complete quadruped walker in SolidWorks and validated forward/backward/turning
        gait with a Motion Analysis simulation.`,
    },
  },
  {
    id: "bear-walker-team",
    name: "Bear Walker — Team Legged Robot",
    course: "MAE 183, team final project",
    isSubProject: true,
    parent: "legged-walking-robot",
    oneLiner: "6-person MAE 183 team built a physical 8-leg rectilinear-linkage walking robot; I wired the electronics and assembled one leg mechanism.",
    role: "Team Member — wired the motor, battery, and Arduino/Bluetooth controller electronics; assembled one leg mechanism",
    timeframe: "Spring 2026",
    tags: ["Arduino", "Wiring", "Manufacturing"],
    status: "Draft Written",
    media: {
      type: "photos",
      items: [
        { src: "images/bear-walker-cad.png", alt: "CAD render of the Bear Walker's laser-cut leg mechanism and body panels", caption: "CAD assembly of the Bear Walker's leg mechanism" },
        { src: "images/bear-walker-manufactured.png", alt: "The fully fabricated, laser-cut wood Bear Walker robot held up for a photo", caption: "The fully fabricated Bear Walker, laser-cut and assembled" },
        { src: "images/bear-walker-team-photo.png", alt: "The MAE 183 team during final assembly, with robot parts on the table", caption: "The team during final assembly" },
      ],
    },
    photoNeeds: [
      "Electronics close-ups: Arduino, motor driver, Bluetooth module, battery, and wiring",
      "The half-assembly Bluetooth test",
      "The finished robot walking (photo or short clip/GIF), once the walking demonstration is confirmed",
      "The single leg mechanism you assembled",
    ],
    sections: {
      problem: `A ~6-person team took the rectilinear four-bar leg linkage concept and built it
        into a physically fabricated walking robot — laser-cut wood construction with
        Arduino + Bluetooth control. The Arduino code was provided by the course professor.`,
      contribution: `I wired the motor, battery, and Arduino/Bluetooth controller electronics and
        assembled one of the eight leg mechanisms. The team assembled the full robot together.`,
      results: `A team-fabricated, physically built 8-leg walking robot with Bluetooth control,
        with subsystems tested incrementally (one half of the assembly over Bluetooth) before
        full integration.`,
    },
  },
  {
    id: "zotbotics-arm",
    thumb: { src: "images/thumbs/zotbotics.jpg", alt: "The ZotBotics team standing with the assembled robotic arm on its demo stand" },
    result: { num: "1st of 14", label: "Team result, rock-paper-scissors robot-arm competition" },
    name: "ZOTBotics — Robot Arm",
    course: "UCI ZOTBotics Makerspace (ZIMS)",
    oneLiner: "Designed the hand/finger end-effector for a 3D-printed robotic arm that placed 1st of 14 teams in a live Rock-Paper-Scissors competition.",
    role: "Mechanical Designer: designed the hand/finger end-effector (solo). Arm built by the 6-person team.",
    timeframe: "Jan 2025 – May 2025",
    category: "Mechanical Design",
    tags: ["SolidWorks", "CAD", "3D Printing", "Tolerance Corrections"],
    status: "Draft Written",
    featured: true,
    media: {
      type: "photos",
      items: [
        { src: "images/zotbotics-arm.jpg", focus: "50% 0%", alt: "Assembled BCN3D Moveo robotic arm with 3D-printed hand end-effector, mounted on a demo stand", caption: "Assembled arm with the 3D-printed hand end-effector" },
        { src: "images/zotbotics-team.jpg", alt: "Six-person ZOTBotics team posing with the finished robotic arm after placing 1st", caption: "The team after placing 1st of 14 in the Rock-Paper-Scissors competition" },
        { src: "images/zotbotics-cad-1.jpg", alt: "SolidWorks CAD model of the robotic hand assembly, left dimetric view", caption: "CAD model of the hand assembly: left dimetric view" },
        { src: "images/zotbotics-cad-2.jpg", alt: "SolidWorks CAD model of the robotic hand assembly, right dimetric view", caption: "CAD model of the hand assembly: right dimetric view" },
        { src: "images/zotbotics-cad-3.jpg", alt: "CAD model of a fully assembled finger in the closed position, isometric view", caption: "Fully assembled finger, closed position (isometric)" },
        { src: "images/zotbotics-cad-4.jpg", alt: "CAD model of a fully assembled finger in the open position, isometric view", caption: "Fully assembled finger, open position (isometric)" },
      ],
    },
    photoNeeds: [
      "Original spool-and-thread design vs. the redesigned servo-horn design (CAD or photo)",
      "Close-up of the fingers actuating (rock / paper / scissors gestures)",
      "Action shot from the competition / final tournament",
      "Optional: the servo-horn slip fix, or the 20% to 15% infill comparison",
    ],
    sections: {
      problem: `As part of ZOTBotics' Introductory Makerspace (ZIMS) program at UC Irvine, I
        worked with a team of six over five months (January–May 2025) to design, 3D print, and
        assemble a BCN3D Moveo robotic arm with a hand/finger end-effector that could form rock,
        paper, and scissors gestures on a button press — which randomly generated the arm's move
        — and compete head-to-head against other teams.`,
      contribution: `I was the Mechanical Designer for the robotic hand: I designed the
        hand/finger end-effector on my own in SolidWorks and worked with the team to manufacture
        the rest of the arm. Through iterative CAD changes and assembly tolerance corrections I
        improved joint stability by an estimated ~25% (an estimate, not a measurement).`,
      approach: `I modeled the hand and finger assemblies in SOLIDWORKS and fabricated the
        components via 3D printing on Bambu A1 printers. The initial finger-actuation design used
        spools mounted on each servo to wind thread that opened and closed the fingers — one spool
        on the palm pulling the top two fingers down, a second spool behind the fingers pulling
        them back up, with the thread guided through small loops at the fingertips; the thumb used
        the same two-spool concept. That approach failed in practice: the servos only rotate 180°
        (not 360°), which wasn't enough range to wind and unwind the thread as designed. I
        scrapped the spool mechanism and redesigned around cross-shaped and straight servo horns,
        which successfully actuated the fingers within the servos' available range of motion.
        The team 3D printed and assembled the full arm, wired the stepper motors to their drivers,
        and ran an Arduino controller to execute the rock-paper-scissors gestures on a button
        press.`,
      challenges: `<ul>
          <li><strong>Spool-and-thread actuation didn't work</strong> — the servos' 180° range
            couldn't wind/unwind the thread as designed, so I redesigned the mechanism around
            cross-shaped and straight servo horns instead.</li>
          <li><strong>Servo horns slipped under load</strong> — the plastic horns didn't have
            teeth strong enough to grip the servo shaft. Fixed last-minute by securing the horns
            with super glue, which held through the competition; a metal horn with a clamping
            mechanism would be the more durable long-term fix.</li>
          <li><strong>Joint stability</strong> was improved by an estimated ~25% through iterative
            CAD modifications and assembly tolerance corrections. This is my estimate; I did not
            measure it.</li>
          <li><strong>Weight</strong> — reduced infill density from 20% to 15% to lighten the
            hand, though the overall design remained bulkier than ideal.</li>
        </ul>`,
      results: `Delivered a complete, working robotic arm with a hand/finger end-effector that
        formed rock, paper, and scissors gestures on a button press that randomly generated the
        arm's move. Competing against 13 other teams in the final tournament, the team
        <strong>placed 1st</strong>.`,
      takeaways: `In a future iteration, I'd focus on slimming down the hand's overall weight and
        bulkiness without compromising function — the infill reduction helped, but the design was
        still bulkier than I'd like. I'd also switch from plastic to metal servo horns with a
        clamping mechanism, which would grip the servo shaft securely and eliminate the slipping
        issue that forced a super-glue fix.`,
    },
  },
];
