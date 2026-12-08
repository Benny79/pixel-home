/* =====================================================================
   PIXEL HOME — STARTER HOUSE
   ---------------------------------------------------------------------
   This file is the sample house the dashboard opens with. It has no
   real devices behind it: every entity id below is a placeholder.

   Three ways to make it yours (pick one):
     1. Keep this file, open the dashboard, and edit in Build mode:
        move, resize, rename and add rooms, doors, furniture and devices.
        Your edits are saved in Home Assistant, not in this file.
     2. Setup → "Start blank" wipes the map, then build from nothing.
     3. Replace this whole file with your own house (same shape as below).
        Tip: hand this file and a photo of your floor plan to Claude and
        ask it to rewrite the file for your house (see Prompt.md).

   Map units: 12.5 units = 1 foot. The visible map runs from about
   x -40 to 1200 and y 30 to 800. Rectangles are [left, top, right, bottom].
   Lines (windows, doors, roof ridges) are [x1, y1, x2, y2] and must be
   horizontal or vertical, sitting on a room edge.

   Things that are ONLY set here (not in Build mode): people, pets,
   solar panel layout, weather and Wi-Fi entities, and the yard
   (lawn, driveway, paths, fire pit).
   ===================================================================== */
window.HOUSE_CONFIG = {

  /* Shown in the title bar. */
  name: 'Pixel Home',

  /* ---------- FLOORS ----------
     Floor keys: f1 = main floor, f2 = upstairs, b = basement, roof.
     The attic shows the upstairs footprint automatically.
     Room: {n: name, r: rect, t: floor texture, c: carpet colour}
       textures: wood, carpet, tile, concrete, porch, cedar, attic
       Room names are what people, pets and Home Assistant areas match on.
     Furniture: [kind, rect, colour?, extras?]
       kinds: see Build → Furniture (bed, sofa, table, desk, counter,
       fridge, island, washer, tub, toilet, sink, rug, shelf, fireplace,
       tvstand, pool, furnace, heater, car, suv, jeep, moto, gdoors,
       xmas, snowman, ...). extras: {pwr: 'switch.x'} links a decoration
       to a smart plug; {vn: 'Name'} names a vehicle.               */
  floors: {
    f1: {
      rooms: [
        {n: 'Kitchen',      r: [200, 250, 420, 400], t: 'tile'},
        {n: 'Dining Room',  r: [420, 250, 560, 400], t: 'wood'},
        {n: 'Bath',         r: [560, 250, 620, 320], t: 'tile'},
        {n: 'Mudroom',      r: [620, 250, 680, 320], t: 'wood', lab: ''},  // lab: '' hides the name on the map,
        {n: 'Laundry',      r: [560, 320, 680, 400], t: 'tile'},
        {n: 'Living Room',  r: [200, 400, 450, 560], t: 'wood'},
        {n: 'Foyer',        r: [450, 400, 560, 560], t: 'wood'},
        {n: 'Office',       r: [560, 400, 680, 560], t: 'carpet', c: '#3a7ab8'},
        {n: 'Garage',       r: [680, 250, 920, 560], t: 'concrete'},
        {n: 'Deck',         r: [240, 140, 420, 250], t: 'porch'},
      ],
      windows: [[215, 250, 265, 250], [200, 290, 200, 360], [460, 250, 520, 250], [200, 430, 200, 520],
                [230, 560, 280, 560], [380, 560, 430, 560], [595, 560, 650, 560], [730, 250, 790, 250]],
      doors: [[490, 560, 525, 560],   // front door
              [345, 250, 380, 250],   // to the deck
              [680, 345, 680, 380],   // garage to laundry
              [420, 300, 420, 340], [450, 470, 450, 510], [515, 400, 550, 400],
              [560, 470, 560, 505], [560, 340, 560, 375], [585, 320, 615, 320], [300, 400, 340, 400]],
      stairs: [[470, 410, 517, 505]],
      furniture: [
        ['counter', [210, 256, 340, 274]], ['fridge', [345, 256, 370, 286]], ['island', [250, 320, 335, 340]],
        ['table', [445, 280, 530, 375]],
        ['toilet', [570, 290, 588, 312]], ['sink', [576, 256, 610, 272]],
        ['bench', [626, 302, 676, 314]],
        ['washer', [568, 330, 600, 362]], ['washer', [606, 330, 638, 362]],
        ['sofa', [230, 412, 350, 432], '#8a3a4a'], ['rug', [240, 450, 380, 505], '#b0703a'],
        ['fireplace', [290, 524, 348, 558]], ['chair', [400, 470, 416, 484], '#2a6a8a'],
        ['xmas', [395, 408, 435, 454], null, {pwr: 'switch.christmas_tree'}],
        ['desk', [570, 520, 660, 536]], ['ochair', [600, 492, 622, 514]], ['shelf', [565, 406, 675, 420]],
        ['suv', [695, 285, 907, 369], '#1d1f24', {vn: 'Family SUV'}],
        ['car', [700, 445, 902, 517], '#b9bec6', {vn: 'Commuter'}],
        ['gdoors', [913, 270, 927, 540]],
        ['ptable', [310, 175, 350, 215]], ['chair', [290, 188, 304, 202], '#2a6a8a'], ['chair', [356, 188, 370, 202], '#2a6a8a'],
        ['bush', [300, 578]], ['bush', [420, 578]], ['bush', [640, 578]],
      ],
    },
    f2: {
      rooms: [
        {n: 'Primary Bedroom', r: [200, 250, 420, 420], t: 'carpet', c: '#a85e6a'},
        {n: 'Primary Bath',    r: [420, 250, 540, 330], t: 'tile'},
        {n: 'Closet',          r: [540, 250, 680, 330], t: 'cedar'},
        {n: 'Hall',            r: [420, 330, 560, 560], t: 'wood'},
        {n: 'Bedroom 2',       r: [560, 330, 680, 560], t: 'carpet', c: '#4f8ea8'},
        {n: 'Bedroom 3',       r: [200, 420, 420, 560], t: 'carpet', c: '#7a5ea8'},
      ],
      windows: [[250, 250, 330, 250], [200, 300, 200, 380], [220, 560, 300, 560], [330, 560, 400, 560],
                [600, 560, 650, 560], [680, 380, 680, 450], [455, 250, 495, 250]],
      doors: [[420, 370, 420, 405], [420, 480, 420, 515], [560, 440, 560, 475], [450, 330, 485, 330], [520, 330, 540, 330]],
      stairs: [[470, 410, 517, 505]],
      furniture: [
        ['bed', [260, 270, 325, 355], '#b8404f'], ['nightstand', [236, 272, 256, 290]], ['nightstand', [330, 272, 350, 290]],
        ['dresser', [290, 396, 350, 416]], ['rug', [240, 362, 345, 388], '#c8a050'],
        ['tub', [500, 255, 532, 325]], ['toilet', [430, 300, 448, 322]], ['sink', [430, 256, 464, 272]],
        ['shelf', [550, 258, 670, 272]], ['shelf', [550, 312, 670, 326]],
        ['bed', [585, 350, 650, 435], '#2f7fa0'], ['desk', [575, 535, 665, 551]], ['chair', [612, 515, 628, 529], '#2a6a8a'],
        ['bed', [215, 440, 280, 525], '#7a3fb0'], ['desk', [320, 535, 410, 551]], ['chair', [356, 515, 372, 529], '#2a6a8a'],
        ['rug', [300, 450, 395, 490], '#c8a050'],
      ],
    },
    b: {
      rooms: [
        {n: 'Rec Room', r: [200, 250, 560, 560], t: 'carpet', c: '#6a5a4a'},
        {n: 'Utility',  r: [560, 250, 680, 400], t: 'concrete'},
        {n: 'Storage',  r: [560, 400, 680, 560], t: 'concrete'},
      ],
      windows: [[300, 250, 340, 250], [600, 250, 640, 250]],
      doors: [[560, 300, 560, 335], [560, 450, 560, 485]],
      stairs: [[470, 410, 517, 505]],
      furniture: [
        ['pool', [260, 300, 370, 360]], ['sofa', [260, 480, 380, 500], '#5a4a8a'], ['tvstand', [282, 535, 357, 555]],
        ['shelf', [210, 258, 320, 272]],
        ['furnace', [570, 260, 620, 312]], ['heater', [630, 260, 664, 294]],
        ['box', [575, 420, 610, 450]], ['box', [620, 470, 655, 500]], ['shelf', [565, 540, 675, 554]],
      ],
    },
    roof: {
      furniture: [['chimney', [285, 487, 353, 524]]],
    },
  },

  /* The upstairs room left visible on the Attic floor (the rest is open attic). */
  atticRoom: 'Hall',
  /* Where people appear when they arrive home. */
  entryRoom: 'Foyer',

  /* ---------- YARD ----------
     Ground is checked in this order: paths, driveway, fire pit, lawns.
     Anything left over is drawn as woods. Path surfaces: gravel, brick,
     stone, asphalt, concrete.                                           */
  yard: {
    paths: [
      [[920, 250, 1040, 580], 'gravel'],   // apron in front of the garage doors
      [[495, 560, 525, 620], 'brick'],     // front walk
      [[495, 600, 960, 620], 'brick'],
    ],
    drive: [[980, 580], [975, 640], [950, 700], [900, 760], [860, 800]],
    driveWidth: 40,
    driveSurface: 'gravel',
    firepit: [110, 200],                     // set to null for none
    lawns: [[40, 90, 1080, 760]],
    ridges: [[200, 405, 680, 405], [800, 250, 800, 560]],  // roof peaks, drawn on the Roof view
    furniture: [
      ['chair', [102, 163, 118, 175]], ['chair', [68, 193, 82, 207]], ['chair', [138, 193, 152, 207]], ['chair', [102, 225, 118, 237]],
      ['gbed', [80, 430, 112, 480]], ['gbed', [80, 500, 112, 550]],
      ['tree', [150, 640, 200, 690]], ['tree', [700, 670, 750, 720]],
      ['snowman', [600, 640, 622, 680]],
    ],
  },

  /* ---------- DEVICES ----------
     id: the Home Assistant entity the sprite shows and controls.
     ty: light, lamp, sconce, flood, post, plug, iswitch, climate, motion,
         contact, sensor, speaker, tv, camera, bell, lock, chime, ap, game
     f:  floor, p: [x, y] position, out: 1 for outdoor devices,
     ex: extra readings shown in its menu (power, energy, temp, hum,
         bat, mot, occ; doorbells also motion, person, visitor, vehicle, pet).
     Devices can also be added, moved and re-linked in Build mode.     */
  devices: [
    // main floor
    {id: 'climate.main_floor', n: 'Main floor thermostat', ty: 'climate', f: 'f1', p: [455, 420], ex: {hum: 'sensor.main_floor_humidity'}},
    {id: 'binary_sensor.living_room_motion', n: 'Living Room sensor', ty: 'motion', f: 'f1', p: [440, 548], ex: {occ: 'binary_sensor.living_room_occupancy', temp: 'sensor.living_room_temperature', bat: 'sensor.living_room_sensor_battery'}},
    {id: 'light.living_room', n: 'Living Room light', ty: 'light', f: 'f1', p: [320, 478]},
    {id: 'light.kitchen', n: 'Kitchen light', ty: 'light', f: 'f1', p: [300, 300]},
    {id: 'light.dining_room', n: 'Dining Room light', ty: 'light', f: 'f1', p: [488, 328]},
    {id: 'light.office', n: 'Office light', ty: 'light', f: 'f1', p: [620, 470]},
    {id: 'light.garage', n: 'Garage light', ty: 'light', f: 'f1', p: [800, 405]},
    {id: 'media_player.living_room_speaker', n: 'Living Room speaker', ty: 'speaker', f: 'f1', p: [212, 445]},
    {id: 'media_player.living_room_tv', n: 'Living Room TV', ty: 'tv', f: 'f1', p: [212, 500]},
    {id: 'lock.front_door', n: 'Front door lock', ty: 'lock', f: 'f1', p: [535, 552]},
    {id: 'switch.washer_plug', n: 'Washer plug', ty: 'plug', f: 'f1', p: [650, 340], ex: {power: 'sensor.washer_power'}},
    // outside
    {id: 'camera.front_door', n: 'Front door doorbell', ty: 'bell', f: 'f1', p: [478, 574], out: 1, ex: {motion: 'binary_sensor.front_door_motion', person: 'binary_sensor.front_door_person', visitor: 'binary_sensor.front_door_visitor'}},
    {id: 'switch.porch_light', n: 'Porch light', ty: 'sconce', f: 'f1', p: [545, 574], out: 1, ex: {power: 'sensor.porch_light_power'}},
    {id: 'switch.garage_flood', n: 'Garage flood lights', ty: 'flood', f: 'f1', p: [934, 300], pts: [[934, 510]], out: 1},
    {id: 'switch.driveway_lamp', n: 'Driveway lamp post', ty: 'post', f: 'f1', p: [1010, 620], out: 1},
    {id: 'switch.deck_light', n: 'Deck light', ty: 'sconce', f: 'f1', p: [300, 146], out: 1},
    // upstairs
    {id: 'climate.upstairs', n: 'Upstairs thermostat', ty: 'climate', f: 'f2', p: [490, 345], ex: {hum: 'sensor.upstairs_humidity'}},
    {id: 'binary_sensor.hall_motion', n: 'Hall sensor', ty: 'motion', f: 'f2', p: [540, 545], ex: {occ: 'binary_sensor.hall_occupancy'}},
    {id: 'light.primary_bedroom', n: 'Primary Bedroom light', ty: 'light', f: 'f2', p: [300, 330]},
    {id: 'light.bedroom_2', n: 'Bedroom 2 light', ty: 'light', f: 'f2', p: [620, 460]},
    {id: 'light.bedroom_3', n: 'Bedroom 3 light', ty: 'light', f: 'f2', p: [300, 470]},
    {id: 'binary_sensor.gaming_pc', n: 'Gaming PC', ty: 'game', f: 'f2', p: [365, 545], ex: {ingame: 'binary_sensor.gaming_pc_in_game'}},
    // basement
    {id: 'light.rec_room', n: 'Rec Room light', ty: 'light', f: 'b', p: [380, 405]},
    {id: 'switch.dehumidifier', n: 'Dehumidifier', ty: 'plug', f: 'b', p: [640, 520], ex: {power: 'sensor.dehumidifier_power'}},
  ],

  /* The utility pole shows internet and power outages.
     id: any entity that goes off when the internet drops
     (binary_sensor.remote_ui comes with Home Assistant Cloud; a ping
     sensor works too). Power outage = most of "mains" go unavailable,
     or set ex: {power: 'sensor.ups_status'} for a UPS.               */
  utilityPole: {id: 'binary_sensor.remote_ui', n: 'Utility pole', ty: 'pole', f: 'f1', p: [1080, 720], out: 1, drop: [920, 555]},
  mains: ['switch.porch_light', 'switch.garage_flood', 'switch.driveway_lamp', 'switch.deck_light'],

  /* Smart wall switches that power separate fixtures (e.g. an Inovelli
     switch feeding two flood lights). Optional; Build mode can link
     switches to lights too.
     {sw: 'switch.x', n: 'Switch name', f: 'f1', p: [x, y],
      fix: [{n: 'Fixture name', bulb: 'light.smart_bulb_if_any'}]}     */
  smartSwitches: [],

  /* ---------- PEOPLE ----------
     id: the person entity. hf/hr: home floor and room they usually sit in.
     Looks: shirt, hair, longHair, bald, beard, plaid. bats: battery sensors
     for their phone/tablet shown in their menu.                          */
  people: [
    {id: 'person.alex', n: 'Alex', shirt: '#d83a3a', hair: '#3a2418', beard: '#1a1414', hf: 'f1', hr: 'Office', bats: []},
    {id: 'person.jordan', n: 'Jordan', shirt: '#9a5ad0', hair: '#6a3a1a', longHair: 1, hf: 'f2', hr: 'Primary Bedroom', bats: []},
    {id: 'person.sam', n: 'Sam', shirt: '#2a8a5a', hair: '#c8a050', hf: 'f2', hr: 'Bedroom 2', bats: []},
  ],

  /* ---------- PETS ----------
     kind: dog or cat. floors: where they're allowed. day/night:
     [room name (use | for alternatives), weight] habits used until a
     tracker is linked (tap the pet → tracker). follow: chance they tag
     along with someone home. bed: sleeps on the bed at night.
     pal: optional sprite colours; dot: colour in the Party list.        */
  pets: [
    {id: 'buddy', n: 'Buddy', kind: 'dog', dot: '#2c2a33', floors: ['f1', 'b'], desc: 'Dog · main floor and basement',
     day: [['Living Room', 35], ['Kitchen', 20], ['Foyer', 10], ['Office', 15], ['Rec Room', 20]], night: [['Living Room', 100]], follow: .5,
     habit: 'Without a tracker, Buddy roams the main floor and basement, often following whoever is home, and sleeps in the living room.'},
    {id: 'whiskers', n: 'Whiskers', kind: 'cat', dot: '#9a6436', floors: ['f2'], desc: 'Cat · upstairs only',
     day: [['Bedroom 2', 60], ['Hall', 20], ['Primary Bedroom', 20]], night: [['Primary Bedroom', 100]], bed: 1,
     habit: 'Without a tracker, Whiskers naps upstairs, mostly in Bedroom 2, and sleeps on the primary bed at night.'},
  ],

  /* Default names for vehicles when there's one of each kind (Build mode can rename). */
  vehicleNames: {},

  /* ---------- SOLAR ----------
     arrays: [rect, columns, rows, [panel numbers to skip]] drawn on the Roof.
     inverters: one sensor per panel, in panel order (Enphase microinverters
     show up as sensor.inverter_<serial>). Delete this block if no solar.   */
  solar: {
    arrays: [[[240, 425, 640, 545], 8, 2]],
    production: 'sensor.envoy_123456_current_power_production',
    lifetime: 'sensor.envoy_123456_lifetime_energy_production',
    consumption: 'sensor.envoy_123456_current_power_consumption',
    today: 'sensor.envoy_123456_energy_production_today',
    inverters: Array.from({length: 16}, (_, i) => 'sensor.inverter_' + (i + 1)),
  },

  /* ---------- WEATHER & WI-FI ---------- */
  weather: {w: 'weather.forecast_home', t: 'sensor.outdoor_temperature', h: 'sensor.outdoor_humidity', rain: 'sensor.rain_intensity', snow: 'sensor.snow_intensity'},
  /* Wi-Fi networks you can toggle from Status: [switch entity, name] (UniFi style). */
  wifi: [['switch.guest_wifi', 'Guest']],

  /* ---------- DEMO ----------
     Readings used before Home Assistant is connected, and names for the
     "Unused" list in Build mode while in demo.                          */
  demo: {
    readings: {
      'sensor.main_floor_humidity': 46, 'sensor.upstairs_humidity': 50, 'sensor.living_room_temperature': 68.4,
      'sensor.living_room_sensor_battery': 92, 'sensor.porch_light_power': 0, 'sensor.dehumidifier_power': 0,
      'switch.dehumidifier': 'off', 'sensor.envoy_123456_lifetime_energy_production': 18.6, 'switch.washer_plug': 'on', 'lock.front_door': 'locked', 'switch.christmas_tree': 'on',
      'binary_sensor.living_room_occupancy': 'on', 'binary_sensor.hall_occupancy': 'off',
    },
    names: {
      'light.porch_string_lights': 'Porch String Lights', 'switch.coffee_maker': 'Coffee Maker',
      'binary_sensor.back_door': 'Back Door', 'lock.garage_entry': 'Garage Entry Lock',
      'media_player.office_speaker': 'Office Speaker', 'switch.christmas_tree': 'Christmas Tree Plug',
      'sensor.basement_humidity': 'Basement Humidity', 'camera.backyard': 'Backyard Camera',
    },
  },
};
