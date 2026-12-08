# Prompt: set up Pixel Home for your house with Claude

This prompt lets Claude rebuild the full Pixel Home setup for your own house: the map,
devices, people, pets, vehicles, energy, holiday lights and automations.

## Before you start, gather

1. **The package files**: `index.html`, `house.js`, `README.md` and the `automations` folder.
2. **Your floor plan**: a photo of the real-estate plan or a hand sketch with rough room sizes
   in feet, one per floor (basement, main, upstairs). A satellite screenshot of the lot helps
   for the yard, driveway and roof.
3. **Your entity list**: in Home Assistant go to **Developer tools → Template**, paste the
   template below, and copy the result.

   ```jinja
   {% for s in states | sort(attribute='entity_id') -%}
   {{ s.entity_id }} | {{ s.name }} | {{ area_name(s.entity_id) or '-' }} | {{ s.state }}
   {% endfor %}
   ```

Then start a new chat with Claude, attach those files, and paste everything in the box below.
Fill in the parts in [brackets] or leave them out; Claude will ask about anything missing.

---

```text
I want to set up "Pixel Home", a 16-bit, top-down Home Assistant dashboard, for my own
house. I've attached the package: index.html (the app), house.js (a sample house),
README.md and example automations. I've also attached my floor plan and my Home
Assistant entity list (entity_id | name | area | state).

Please work in this order and check with me before moving to the next step:

1. READ the package. house.js is the only file that describes the house; its comments
   explain the format (12.5 units = 1 foot, map shows x -40..1200, y 30..800,
   rectangles are [left, top, right, bottom]). Don't change index.html unless
   something truly can't be done in house.js, and tell me if you do.

2. INTERVIEW me briefly about anything you can't tell from the plan or entity list:
   who lives here, which rooms they're usually in, pets and their habits, vehicles,
   which devices are outside, and what I want the dashboard to show.

3. REWRITE house.js for my house:
   - floors: every room from my plan to scale, with my room names (use the same names
     as my Home Assistant areas where they exist), floor textures, windows, exterior
     and interior doors, stairs lined up on every floor, and sensible furniture.
     Keep labels from overlapping in small rooms (lab: '' hides a label).
   - yard: lawn, driveway, paths, fire pit, trees, garden beds, roof ridges.
   - devices: place my real entities where they physically are. Group extra readings
     under "ex" (power, energy, temp, hum, bat, mot, occ, doorbell events).
     Lights powered by a smart wall switch go in smartSwitches.
   - After the map is done, help me fill in the electrical panel (breaker numbers, amps,
     types, circuit names) and give each switch, outlet and light its Breaker #.
   - people (person.* entities), pets with habits, vehicle names, solar panel layout
     and inverter sensors, weather entity, Wi-Fi network switches, and demo readings
     so demo mode looks like my house.
   Give me the complete file, then a short list of anything you guessed.

4. HOME ASSISTANT pieces: adapt the example automations to my entities (holiday lights
   schedule, appliance done notifications) and anything else that fits what I have.
   Give me finished YAML plus where to paste it.

5. INSTALL and CONNECT: walk me through copying the folder into /config/www/pixel-home,
   creating a long-lived access token, connecting from Setup, adding it to the sidebar,
   and showing it full-screen on a TV or tablet.

6. RECOMMEND hardware for anything I want to track but can't yet (see my wish list).

About my setup (edit this to match yours):
- Home: [floors, e.g. basement, main floor, upstairs, attic; garage; deck/porch;
  in-law suite or other separate area]
- People: [names, who has the Companion app, usual rooms]
- Pets: [names, dog/cat, which floors they're allowed on, favourite spots, where they sleep]
- Vehicles: [year, colour, model of each; motorcycle?]
- Lighting: [smart switches/dimmers with power metering, smart bulbs on switched
  circuits, multi-zone ceiling lights, outdoor floods, lamp posts]
- Climate: [thermostats with remote motion/occupancy sensors]
- Sensors: [motion/occupancy sensors with temperature and battery, door/window contacts]
- Security: [video doorbell with person/vehicle/pet/visitor detection and privacy mode,
  chime, cameras, locks]
- Garage: [opener brand; e.g. myQ openers → replacing with ratgdo32 disco for local
  control and vehicle-present detection]
- Network: [Wi-Fi system, e.g. UniFi, with SSIDs I want to toggle and access points]
- Energy: [solar inverter system, e.g. Enphase Envoy with microinverters; plugs with
  power monitoring on washer/dryer]
- Media: [Sonos/Echo/other speakers, Music Assistant, Spotify, TVs, game consoles,
  a gaming PC "in game" sensor]
- Electrical: [main panel size and number of spaces, breaker list from the panel door,
  generator transfer switch circuits if any]
- Holidays: [smart plugs for Christmas trees, a 2-channel outdoor controller for a
  tree and an inflatable, colour-bulb holiday presets on a dashboard]
- Display: [where it will run: Fire TV, wall tablet, phone, PC]

My wish list (things I'd like to track that I don't have yet):
- [e.g. which room each pet is in → room-level tracking]
- [e.g. whether each car is home → per-vehicle presence]
- [e.g. garage door state and control without the cloud]

Reference for recommendations (what worked for the original setup):
- Room-level pets and vehicles: Bermuda BLE Trilateration (HACS) + ESP32 Bluetooth
  proxies running ESPHome in each area + small BLE beacon tags on collars and keychains.
  Name Home Assistant areas the same as the map's rooms.
- Garage: ratgdo32 disco (one per opener, includes a parking-spot vehicle sensor) or
  Konnected GDO blaQ. Opener-built-in cameras aren't supported.
- Christmas lights: one template binary sensor "Christmas Lights Schedule" + one
  automation that switches every light plug with it (see automations/christmas-lights.yaml).
  Then in Build → Seasonal, link each tree/decoration to its plug under "Powered by".
- Appliance alerts: a power-monitoring plug per appliance; set threshold watts and
  minimum run time in Energy → Appliance alerts.
```

---

## Tips

- Claude works best one floor at a time. Ask for a screenshot check after each floor:
  open the page, take a screenshot, and send it back with what looks wrong.
- After replacing `house.js`, use **Setup → Import layout → Reset to original** on the
  dashboard so your saved map picks up the new file.
- Fine-tune positions in **Build** mode afterwards; it's faster than editing numbers.
- Never paste your long-lived access token into a chat or into any file.
